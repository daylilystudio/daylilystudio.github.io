// 單一作品的簡報頁：封面 → 各張簡報 → 下一個作品；Esc 回作品列表
import { useCallback, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { useLang } from "../lib/i18n";
import { ui } from "../content/home";
import { workBySlug, works } from "../content/works";
import { SlideView } from "../components/work/Slides";
import { SlideCounter, WorkCover } from "../components/ui";
import Icon from "../components/Icon";
import FluidBackground from "../components/FluidBackground";
import { usePresenter } from "../lib/usePresenter";

export default function WorkPage() {
  const { slug } = useParams();
  const work = workBySlug(slug);
  const { t } = useLang();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const toWorks = useCallback(() => navigate("/#works"), [navigate]);
  usePresenter(toWorks);

  useEffect(() => {
    document.title = work ? `${t(work.title)} | MingHsuan Portfolio` : "MingHsuan Portfolio";
    return () => { document.title = "MingHsuan Portfolio"; };
  }, [work, t]);

  if (!work) {
    return (
      <main className="grid min-h-svh place-items-center bg-ink px-6 text-center text-white">
        <div>
          <p className="text-2xl font-bold">{t(ui.notFound)}</p>
          <Link to="/#works" className="mt-6 inline-block rounded-full bg-orange px-6 py-2 font-bold">{t(ui.allWorks)}</Link>
        </div>
      </main>
    );
  }

  const idx = works.indexOf(work);
  const next = works[(idx + 1) % works.length];
  const total = work.slides.length + 1;

  return (
    <main>
      {/* 封面 */}
      <section data-slide className="slide relative flex min-h-svh items-center overflow-hidden bg-ink px-6 pb-16 pt-24 text-white md:px-10 grain">
        <div className="absolute inset-0 opacity-70"><FluidBackground /></div>
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <motion.div initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <Link to="/#works" className="inline-flex items-center gap-1.5 text-sm font-bold text-white/70 hover:text-white"><Icon name="arrowLeft" className="size-4" />{t(ui.backToWorks)}</Link>
            <p className="mt-6 flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.25em]" style={{ color: `color-mix(in oklab, ${work.accent} 55%, white)` }}>
              {t(work.kind === "company" ? ui.company : ui.personal)} · {String(idx + 1).padStart(2, "0")}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight md:text-6xl">{t(work.title)}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">{t(work.subtitle)}</p>
            <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
              <div><dt className="text-white/50">{t(ui.period)}</dt><dd className="mt-0.5 font-display font-bold">{work.period}</dd></div>
              <div><dt className="text-white/50">{t(ui.myRole)}</dt><dd className="mt-0.5 font-bold">{t(work.role)}</dd></div>
            </dl>
            <ul className="mt-6 flex flex-wrap gap-2">
              {work.tags.map((x) => <li key={x} className="rounded-full bg-white/10 px-3 py-1 text-sm ring-1 ring-white/15">{x}</li>)}
            </ul>
            {work.links && (
              <div className="mt-8 flex flex-wrap gap-3">
                {work.links.live && <a href={work.links.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 font-bold text-white hover:brightness-110">{t(ui.live)}<Icon name="external" className="size-4" /></a>}
                {work.links.repo && <a href={work.links.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold ring-1 ring-white/30 hover:bg-white hover:text-ink"><Icon name="github" className="size-4" />{t(ui.repo)}</a>}
              </div>
            )}
            {work.note && <p className="mt-6 max-w-xl rounded-2xl bg-white/5 px-4 py-3 text-sm leading-relaxed text-white/70 ring-1 ring-white/10">{t(work.note)}</p>}
          </motion.div>
          <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/10 ${work.cover ? "" : "hidden lg:block"}`}>
            <WorkCover work={work} />
          </motion.div>
        </div>
      </section>

      {work.slides.map((s, i) => <SlideView key={i} slide={s} no={i + 2} total={total} work={work} />)}

      {/* 下一個作品 */}
      <section data-slide className="slide bg-ink px-6 py-20 text-white md:px-10">
        <Link to={`/works/${next.slug}`} className="group mx-auto flex max-w-6xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-teal-light">{t(ui.nextWork)}</p>
            <p className="mt-2 text-3xl font-bold md:text-5xl">{t(next.title)}</p>
          </div>
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-orange transition group-hover:translate-x-2"><Icon name="arrowRight" className="size-7" /></span>
        </Link>
        <p className="mx-auto mt-10 max-w-6xl"><Link to="/#works" className="text-sm font-bold text-white/60 hover:text-white">← {t(ui.allWorks)}</Link></p>
      </section>
      <SlideCounter deps={[slug]} />
    </main>
  );
}
