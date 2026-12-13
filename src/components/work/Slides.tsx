// 作品簡報頁的各種版型：每一頁都是一個 [data-slide] 區塊，電腦版佔滿視窗高度
import type { ReactNode } from "react";
import { useLang } from "../../lib/i18n";
import type { Slide, Work } from "../../content/works";
import Icon from "../Icon";
import { DeviceShot, IconItem, Reveal } from "../ui";
import LoginDemo from "./LoginDemo";
import SsoDemo from "./SsoDemo";
import { EventsDiagram, MigrationDiagram } from "./Diagrams";

/** 一張簡報頁的外框：頁碼、標題、說明 */
function Frame({ no, total, title, lead, dark, children }: { no: number; total: number; title: string; lead?: string; dark?: boolean; children: ReactNode }) {
  return (
    <section data-slide className={`slide slide-full px-6 py-20 md:px-10 ${dark ? "bg-ink text-white" : no % 2 ? "bg-paper" : "bg-mint"}`}>
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="mb-8 md:mb-12">
          <p className={`font-display text-sm font-bold tabular-nums ${dark ? "text-teal-light" : "text-teal"}`}>{String(no).padStart(2, "0")} <span className="opacity-50">/ {String(total).padStart(2, "0")}</span></p>
          <h2 className="mt-2 text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
          {lead && <p className={`mt-3 max-w-3xl text-base md:text-xl ${dark ? "text-white/70" : "text-muted"}`}>{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function SlideView({ slide, no, total, work }: { slide: Slide; no: number; total: number; work: Work }) {
  const { t } = useLang();
  const frame = { no, total, title: t(slide.title), lead: "lead" in slide && slide.lead ? t(slide.lead) : undefined };

  switch (slide.type) {
    case "points":
      return (
        <Frame {...frame}>
          <div className={`grid items-center gap-10 ${slide.shot ? "lg:grid-cols-[1fr_1.15fr]" : ""}`}>
            <ul className={`grid gap-7 ${!slide.shot && slide.items.length > 3 ? "md:grid-cols-2" : ""} ${!slide.shot && slide.items.length === 3 ? "md:grid-cols-3 md:gap-8" : ""}`}>
              {slide.items.map((it, i) => (
                <Reveal key={i} delay={i * 0.08}><li><IconItem icon={it.icon} title={t(it.title)} text={t(it.text)} /></li></Reveal>
              ))}
            </ul>
            {slide.shot && <Reveal delay={0.15}><DeviceShot shot={slide.shot} /></Reveal>}
          </div>
        </Frame>
      );

    case "gallery": {
      const mobile = slide.shots.filter((s) => s.device === "mobile");
      const desktop = slide.shots.filter((s) => s.device !== "mobile");
      return (
        <Frame {...frame}>
          <div className={`grid items-center gap-8 ${mobile.length && desktop.length ? "md:grid-cols-[1fr_auto]" : desktop.length > 1 ? "md:grid-cols-2" : mobile.length > 1 ? "grid-cols-2 items-start gap-6 md:flex md:justify-center md:gap-10" : ""}`}>
            {desktop.map((s, i) => <Reveal key={s.src} delay={i * 0.1}><DeviceShot shot={s} /></Reveal>)}
            {mobile.map((s, i) => <Reveal key={s.src} delay={0.15 + i * 0.1}><DeviceShot shot={s} className="md:w-[220px]" /></Reveal>)}
          </div>
        </Frame>
      );
    }

    case "flow":
      return (
        <Frame {...frame}>
          <ol className="grid gap-4 md:grid-cols-4">
            {slide.steps.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <li className={`h-full rounded-3xl p-6 ${i === slide.steps.length - 1 ? "bg-ink text-white" : "bg-white"}`}>
                  <Icon name={s.icon} className="size-8 text-teal" />
                  <h3 className="mt-3 text-lg font-bold">{t(s.title)}</h3>
                  <p className="mt-1 text-sm opacity-75">{t(s.text)}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Frame>
      );

    case "challenges":
      return (
        <Frame {...frame}>
          <ul className={`grid gap-4 ${slide.items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {slide.items.map((c, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <li className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
                  <h3 className="text-xl font-bold">{t(c.title)}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t(c.problem)}</p>
                  <p className="mt-auto pt-5 leading-relaxed"><span className="mr-2 font-bold text-red">{t({ zh: "做法", en: "Fix" })}</span>{t(c.solution)}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          {slide.takeaway && <Reveal delay={0.3}><p className="mt-8 text-lg font-bold text-teal md:text-xl">{t(slide.takeaway)}</p></Reveal>}
        </Frame>
      );

    case "stats":
      return (
        <Frame {...frame} dark>
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {slide.items.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <li className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                  <p className="font-display text-5xl font-bold md:text-7xl" style={{ color: i % 2 ? "var(--color-teal-light)" : `color-mix(in oklab, ${work.accent} 55%, white)` }}>{s.value}</p>
                  <p className="mt-2 text-white/70">{t(s.label)}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Frame>
      );

    case "credit":
      return (
        <Frame {...frame}>
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <ul className="space-y-3">
              {slide.mine.map((m, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <li className="flex gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange text-white"><Icon name="check" className="size-4" strokeWidth={3} /></span>
                    <span className="leading-relaxed">{t(m)}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            {slide.team && (
              <Reveal delay={0.2}>
                <div className="rounded-3xl bg-ink p-6 text-white">
                  <Icon name="users" className="size-8 text-teal-light" />
                  <p className="mt-3 text-sm font-bold uppercase tracking-widest text-teal-light">{t({ zh: "團隊合作", en: "Teamwork" })}</p>
                  <p className="mt-2 leading-relaxed text-white/80">{t(slide.team)}</p>
                </div>
              </Reveal>
            )}
          </div>
        </Frame>
      );

    case "demo":
      return (
        <Frame {...frame} dark={slide.demo === "sso" || slide.demo === "migration"}>
          {slide.demo === "login" && <LoginDemo />}
          {slide.demo === "sso" && <SsoDemo />}
          {slide.demo === "migration" && <MigrationDiagram />}
          {slide.demo === "events" && <EventsDiagram />}
          {slide.notes && (
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {slide.notes.map((n, i) => <Reveal key={i} delay={i * 0.08}><li><IconItem icon={n.icon} title={t(n.title)} text={t(n.text)} dark /></li></Reveal>)}
            </ul>
          )}
        </Frame>
      );
  }
}
