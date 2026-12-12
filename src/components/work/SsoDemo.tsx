// mooInk SSO 流程動畫：四條泳道，一步一步亮起（第一代架構的示意圖）
import { useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useLang, type L } from "../../lib/i18n";
import Icon, { type IconName } from "../Icon";

const LANES: { icon: IconName; name: L }[] = [
  { icon: "device", name: { zh: "閱讀器", en: "E-reader" } },
  { icon: "globe", name: { zh: "網頁登入頁", en: "Web login page" } },
  { icon: "server", name: { zh: "Next.js API", en: "Next.js API" } },
  { icon: "lock", name: { zh: "Cognito", en: "Cognito" } },
];

/** from → to：泳道編號；server：在伺服器端發生（用橘色標示） */
const STEPS: { from: number; to: number; text: L; server?: boolean }[] = [
  { from: 0, to: 3, text: { zh: "閱讀器開始登入（帶 state 與 PKCE）", en: "The e-reader starts sign-in (with state and PKCE)" } },
  { from: 3, to: 1, text: { zh: "導到統一的網頁登入頁", en: "Redirect to the shared web login page" } },
  { from: 1, to: 2, text: { zh: "使用者用密碼、驗證碼或 QR Code 登入", en: "User signs in with password, code or QR" } },
  { from: 2, to: 3, text: { zh: "伺服器端驗證，附上 IP 與裝置資訊做風險評估", en: "Server-side check, with IP and device info for risk scoring" }, server: true },
  { from: 2, to: 1, text: { zh: "只回傳一次性 code，token 留在伺服器", en: "Return a one-time code; tokens stay on the server" }, server: true },
  { from: 1, to: 3, text: { zh: "導回伺服器設定好的 callback", en: "Redirect to the server-configured callback" } },
  { from: 3, to: 2, text: { zh: "伺服器對伺服器換 token；code 只能用一次", en: "Server-to-server token exchange; the code works once" }, server: true },
  { from: 3, to: 0, text: { zh: "閱讀器用 PKCE 換到自己的 token，登入完成", en: "The e-reader redeems its code with PKCE and is signed in" } },
];

export default function SsoDemo() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [cur, setCur] = useState(-1);
  const [playing, setPlaying] = useState(false);

  // 第一次看到時自動播放
  useEffect(() => { if (inView && cur === -1) setPlaying(true); }, [inView, cur]);
  useEffect(() => {
    if (!playing) return;
    if (cur >= STEPS.length - 1) { setPlaying(false); return; }
    const id = setTimeout(() => setCur((c) => c + 1), cur === -1 ? 300 : 1500);
    return () => clearTimeout(id);
  }, [playing, cur]);

  const go = (d: number) => { setPlaying(false); setCur((c) => Math.max(-1, Math.min(STEPS.length - 1, c + d))); };

  return (
    <div ref={ref} className="rounded-[2rem] bg-white/5 p-4 ring-1 ring-white/10 md:p-8">
      {/* 泳道標題 */}
      <div className="grid grid-cols-4 gap-2 text-center">
        {LANES.map((l, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <span className="grid size-10 place-items-center rounded-full bg-teal/25 text-teal-light md:size-12"><Icon name={l.icon} className="size-5 md:size-6" /></span>
            <span className="text-xs font-bold text-white md:text-base">{t(l.name)}</span>
          </div>
        ))}
      </div>
      {/* 步驟 */}
      <ol className="relative mt-3">
        <div className="pointer-events-none absolute inset-0 grid grid-cols-4" aria-hidden="true">
          {LANES.map((_, i) => <div key={i} className="mx-auto w-px bg-white/15" />)}
        </div>
        {STEPS.map((s, i) => {
          const left = Math.min(s.from, s.to), right = Math.max(s.from, s.to);
          const active = i <= cur;
          const color = s.server ? "var(--color-orange)" : "var(--color-teal-light)";
          return (
            <li key={i} className={`relative py-1 transition-opacity duration-500 md:py-1.5 ${active ? "opacity-100" : "opacity-20"}`}>
              <p className="relative z-10 mx-auto mb-1 w-fit max-w-full rounded-full bg-ink px-3 text-center text-xs leading-relaxed text-white md:text-sm">
                <span className="mr-1.5 font-display font-bold" style={{ color }}>{i + 1}</span>{t(s.text)}
              </p>
              <div className="relative h-3">
                <motion.div
                  className="absolute top-1/2 h-0.5 -translate-y-1/2"
                  style={{ left: `${((left + 0.5) / 4) * 100}%`, width: `${((right - left) / 4) * 100}%`, background: color, transformOrigin: s.to > s.from ? "left" : "right" }}
                  initial={false}
                  animate={{ scaleX: active ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                <motion.span
                  className="absolute top-1/2 size-0 -translate-y-1/2 border-y-[6px] border-y-transparent"
                  style={{
                    left: `${((s.to + 0.5) / 4) * 100}%`,
                    marginLeft: s.to > s.from ? -9 : 0,
                    borderLeft: s.to > s.from ? `9px solid ${color}` : undefined,
                    borderRight: s.to < s.from ? `9px solid ${color}` : undefined,
                  }}
                  initial={false}
                  animate={{ opacity: active ? 1 : 0 }}
                  transition={{ delay: active ? 0.45 : 0 }}
                />
              </div>
            </li>
          );
        })}
      </ol>
      {/* 控制列 */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button onClick={() => go(-1)} className="rounded-full px-4 py-2 text-sm font-bold text-white ring-1 ring-white/25 hover:bg-white/10">{t({ zh: "上一步", en: "Back" })}</button>
        <button onClick={() => { if (cur >= STEPS.length - 1) setCur(-1); setPlaying(true); }} className="flex items-center gap-2 rounded-full bg-orange px-5 py-2 text-sm font-bold text-white hover:brightness-110">
          <Icon name={cur >= STEPS.length - 1 ? "reset" : "play"} className="size-4" />{t(cur >= STEPS.length - 1 ? { zh: "重播", en: "Replay" } : { zh: "播放", en: "Play" })}
        </button>
        <button onClick={() => go(1)} className="rounded-full px-4 py-2 text-sm font-bold text-white ring-1 ring-white/25 hover:bg-white/10">{t({ zh: "下一步", en: "Next" })}</button>
        <span className="ml-2 flex items-center gap-2 text-xs text-white/60"><span className="size-2.5 rounded-full bg-orange" />{t({ zh: "在伺服器端", en: "Server side" })}</span>
      </div>
    </div>
  );
}
