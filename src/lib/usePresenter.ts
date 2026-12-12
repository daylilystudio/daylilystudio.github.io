// 簡報模式：用鍵盤在 [data-slide] 區塊之間切換（↓ → PageDown 空白鍵：下一頁；↑ ← PageUp：上一頁）
import { useEffect, useState } from "react";

const slides = () => [...document.querySelectorAll<HTMLElement>("[data-slide]")];

/** 目前在第幾頁：視窗上方 1/3 落在哪個區塊 */
function currentIndex(list: HTMLElement[]) {
  const line = innerHeight / 3;
  let idx = 0;
  list.forEach((el, i) => { if (el.getBoundingClientRect().top <= line) idx = i; });
  return idx;
}

export function goToSlide(delta: number) {
  const list = slides();
  if (!list.length) return;
  const i = Math.min(list.length - 1, Math.max(0, currentIndex(list) + delta));
  list[i].scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

export function usePresenter(onEscape?: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable=true], [data-keys]") || e.metaKey || e.ctrlKey || e.altKey) return;
      // 按鈕或連結上按空白鍵是「點擊」，不要換頁
      if (e.key === " " && el.closest("button, a")) return;
      if (["ArrowDown", "ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey)) { e.preventDefault(); goToSlide(1); }
      else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey)) { e.preventDefault(); goToSlide(-1); }
      else if (e.key === "Home") { e.preventDefault(); slides()[0]?.scrollIntoView({ behavior: "smooth" }); }
      else if (e.key === "End") { e.preventDefault(); slides()[slides().length - 1]?.scrollIntoView({ behavior: "smooth" }); }
      else if (e.key === "Escape" && onEscape) onEscape();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onEscape]);
}

/** 頁碼：第幾頁 / 共幾頁（捲動時更新） */
export function useSlideIndex(deps: unknown[] = []) {
  const [state, setState] = useState({ i: 0, n: 0 });
  useEffect(() => {
    let raf = 0;
    const update = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const list = slides(); setState({ i: currentIndex(list), n: list.length }); }); };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
