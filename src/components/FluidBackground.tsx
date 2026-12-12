// 首屏的流體背景：three.js 全螢幕 shader（domain-warped noise），滑鼠移動會帶動流向
// 效能：解析度上限 1.5 倍、離開畫面就暫停、偏好減少動態時只畫一張靜態圖；WebGL 不能用時退回 CSS 漸層
import { useEffect, useRef } from "react";
import { Color, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from "three";

// 兩組配色：c0 最深的底、c1 中間、c2 亮部、c3 金色流光
const PALETTES = {
  blue: { c: ["#243443", "#3e5467", "#7a8fa1", "#b9a56e"] },
  red: { c: ["#5a1f27", "#86343e", "#b65a64", "#d9b75a"] },
} as const;
type Tone = keyof typeof PALETTES;

const vert = /* glsl */ `void main() { gl_Position = vec4(position, 1.0); }`;

const frag = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.0 + 0.3; a *= 0.5; }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0) * 1.8;
  float t = uTime * 0.045;
  vec2 m = (uMouse - 0.5) * 0.8;
  vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + 0.15 * t + m), fbm(p + 3.0 * q + vec2(8.3, 2.8) - 0.126 * t - m * 0.5));
  float f = fbm(p + 3.0 * r);
  vec3 col = mix(c0, c1, clamp(f * 1.7, 0.0, 1.0));
  col = mix(col, c2, clamp(length(q) * 0.7, 0.0, 1.0) * 0.75);
  col = mix(col, c3, smoothstep(0.55, 0.95, r.x) * 0.75);
  col *= 0.88 + 0.4 * f;
  // 邊緣稍暗，讓中間的字更清楚
  float vig = smoothstep(1.25, 0.25, length(uv - 0.5));
  col = mix(c0 * 0.9, col, 0.7 + 0.3 * vig);
  gl_FragColor = vec4(col, 1.0);
}`;

export default function FluidBackground({ className = "", tone = "blue" }: { className?: string; tone?: Tone }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: "low-power" });
    } catch {
      return; // 不支援 WebGL：留下 CSS 漸層
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new Vector2(1, 1) },
      uMouse: { value: new Vector2(0.5, 0.5) },
      c0: { value: new Color(PALETTES[tone].c[0]) },
      c1: { value: new Color(PALETTES[tone].c[1]) },
      c2: { value: new Color(PALETTES[tone].c[2]) },
      c3: { value: new Color(PALETTES[tone].c[3]) },
    };
    const geo = new PlaneGeometry(2, 2);
    const mat = new ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms });
    scene.add(new Mesh(geo, mat));

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const target = new Vector2(0.5, 0.5);
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    };
    addEventListener("pointermove", onMove, { passive: true });

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(host);

    let raf = 0;
    const start = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      uniforms.uTime.value = (performance.now() - start) / 1000 + 20;
      uniforms.uMouse.value.lerp(target, 0.04);
      renderer.render(scene, camera);
    };
    if (reduce) { uniforms.uTime.value = 30; renderer.render(scene, camera); } else frame();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [tone]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${tone === "red" ? "bg-[radial-gradient(circle_at_30%_30%,#b65a64_0%,#86343e_35%,#5a1f27_75%)]" : "bg-[radial-gradient(circle_at_30%_30%,#7a8fa1_0%,#3e5467_35%,#243443_75%)]"} ${className}`}
    />
  );
}
