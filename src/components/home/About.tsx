// 關於：自我介紹＋照片；照片和裝飾圓圈有視差
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLang } from "../../lib/i18n";
import { about } from "../../content/home";
import { Reveal } from "../ui";

export default function About() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
  const blobY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-120, 120]);

  return (
    <section ref={ref} id="about" data-slide className="slide slide-full overflow-hidden bg-red px-6 text-white py-24 md:px-10">
      <motion.div aria-hidden="true" style={{ y: blobY }} className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-red-light/30 blur-3xl" />
      <motion.div aria-hidden="true" style={{ y: photoY }} className="pointer-events-none absolute -left-24 bottom-0 size-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div className="relative z-10">
          <Reveal><p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-gold">About</p></Reveal>
          <Reveal delay={0.05}><p className="mt-4 text-xl md:text-2xl text-white/70">{t(about.hello)}</p></Reveal>
          <Reveal delay={0.1}><h2 className="mt-2 text-4xl font-medium leading-tight text-white md:text-6xl">{t(about.headline)}</h2></Reveal>
          <Reveal delay={0.15}><p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">{t(about.body)}</p></Reveal>
          <Reveal delay={0.2} className="mt-8">
            {/* 下班的我：插畫圖示，名稱給螢幕閱讀器和滑過時的提示 */}
            <h3 className="mb-3 text-sm font-bold tracking-[0.2em] text-gold">{t(about.habitsTitle)}</h3>
            <ul className="flex flex-wrap gap-3" aria-label={t(about.habitsTitle)}>
              {about.habits.map((h) => (
                <li key={h.img} title={t(h.title)} aria-label={t(h.title)}
                  className="grid size-16 place-items-center rounded-full bg-gold shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                  <img src={h.img} alt="" className="size-14" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        {/* 去背照片直接站在背景上，底下只有一圈很淡的光暈；手機版變成淡淡的背景，疊在文字後面 */}
        <motion.div style={{ y: photoY }} className="pointer-events-none absolute -right-[12%] top-0 w-[85%] max-w-sm opacity-20 md:pointer-events-auto md:relative md:right-auto md:top-auto md:mx-auto md:w-full md:opacity-100">
          <div className="absolute inset-x-[10%] bottom-[6%] top-[20%] -z-0 rounded-full bg-red-light/40 blur-3xl" aria-hidden="true" />
          <img src="/img/portrait.png" alt="Lily" className="relative w-full drop-shadow-[0_24px_30px_rgb(0_0_0/0.35)]" />
        </motion.div>
      </div>
    </section>
  );
}
