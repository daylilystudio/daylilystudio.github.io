// 共用的小元件：進場動畫、頁碼、裝置外框、作品封面
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";
import { useLang } from "../lib/i18n";
import { useSlideIndex, goToSlide } from "../lib/usePresenter";
import type { Shot, Work } from "../content/works";

/** 捲到畫面裡時往上淡入 */
export function Reveal({ children, delay = 0, className = "", y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** 區塊標題：英文小標＋中文大標 */
export function SectionTitle({ kicker, title, lead, light = false }: { kicker: string; title: string; lead?: string; light?: boolean }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className={`font-display text-sm font-bold uppercase tracking-[0.3em] ${light ? "text-teal-light" : "text-teal"}`}>{kicker}</p>
      <h2 className={`mt-2 text-3xl font-bold leading-tight md:text-5xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {lead && <p className={`mt-3 max-w-2xl text-base md:text-lg ${light ? "text-white/70" : "text-muted"}`}>{lead}</p>}
    </Reveal>
  );
}

/** 右下角頁碼＋上下頁按鈕（鍵盤換區塊的輔助，不特別對外說明） */
export function SlideCounter({ deps = [] }: { deps?: unknown[] }) {
  const { i, n } = useSlideIndex(deps);
  if (n < 2) return null;
  return (
    <div className="fixed bottom-4 right-4 z-40 hidden items-center gap-1 rounded-full bg-ink/80 p-1 text-white shadow-lg backdrop-blur md:flex">
      <button onClick={() => goToSlide(-1)} className="grid size-8 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30" disabled={i === 0} aria-label="Previous slide">
        <Icon name="arrowLeft" className="size-4 rotate-90" />
      </button>
      <span className="min-w-14 text-center font-display text-sm tabular-nums">{i + 1} / {n}</span>
      <button onClick={() => goToSlide(1)} className="grid size-8 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30" disabled={i === n - 1} aria-label="Next slide">
        <Icon name="arrowRight" className="size-4 rotate-90" />
      </button>
    </div>
  );
}

/** 瀏覽器或手機外框裡的截圖 */
export function DeviceShot({ shot, className = "" }: { shot: Shot; className?: string }) {
  const { t } = useLang();
  if (shot.device === "mobile") {
    return (
      <figure className={`mx-auto w-full max-w-[240px] ${className}`}>
        <div className="overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink shadow-2xl">
          <img src={shot.src} alt={t(shot.alt)} loading="lazy" decoding="async" className="block aspect-[390/844] w-full object-cover object-top" />
        </div>
        {shot.caption && <figcaption className="mt-2 text-center text-sm text-muted">{t(shot.caption)}</figcaption>}
      </figure>
    );
  }
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-ink/10">
        <div className="flex items-center gap-1.5 bg-ink-2 px-3 py-2" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-orange" /><span className="size-2.5 rounded-full bg-cream" /><span className="size-2.5 rounded-full bg-teal-light" />
        </div>
        <img src={shot.src} alt={t(shot.alt)} loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
      </div>
      {shot.caption && <figcaption className="mt-2 text-center text-sm text-muted">{t(shot.caption)}</figcaption>}
    </figure>
  );
}

/** 作品封面：有截圖用截圖，沒有就用大圖示＋漸層 */
export function WorkCover({ work, className = "" }: { work: Work; className?: string }) {
  const { t } = useLang();
  if (work.cover) return <img src={work.cover} alt={t(work.title)} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} style={{ objectPosition: work.coverPosition }} />;
  return (
    <div className={`relative grid h-full w-full place-items-center overflow-hidden bg-ink ${className}`} aria-hidden="true">
      <div className="absolute -left-1/4 -top-1/3 size-[90%] rounded-full opacity-60 blur-3xl" style={{ background: work.accent }} />
      <div className="absolute -bottom-1/3 -right-1/4 size-[70%] rounded-full bg-teal opacity-40 blur-3xl" />
      <div className="relative grid size-24 place-items-center rounded-3xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur">
        <Icon name={work.coverIcon ?? "code"} className="size-12" strokeWidth={1.6} />
      </div>
    </div>
  );
}

/** 圓形圖示＋標題＋說明 */
export function IconItem({ icon, title, text, dark = false }: { icon: IconName; title: string; text: string; dark?: boolean }) {
  return (
    <div className="flex gap-4">
      <span className={`grid size-12 shrink-0 place-items-center rounded-full ${dark ? "bg-teal/25 text-teal-light" : "bg-teal text-white"}`}>
        <Icon name={icon} className="size-6" />
      </span>
      <div>
        <h3 className={`text-lg font-bold ${dark ? "text-white" : "text-ink"}`}>{title}</h3>
        <p className={`mt-1 leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{text}</p>
      </div>
    </div>
  );
}
