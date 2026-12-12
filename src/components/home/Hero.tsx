// 首屏：MingHsuan PORTFOLIO，佔滿視窗高度；背景是流體動畫，往下捲時字會往上飄、淡出（視差）
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import FluidBackground from "../FluidBackground";
import { useLang } from "../../lib/i18n";
import { ui } from "../../content/home";
import { goToSlide } from "../../lib/usePresenter";

export default function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const logoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -160]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);

  return (
    <section ref={ref} id="home" data-slide className="slide relative grid h-svh min-h-[560px] place-items-center overflow-hidden bg-[#2b4058] text-center grain">
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <FluidBackground />
      </motion.div>
      <motion.div className="relative z-10 w-full min-w-0 px-6" style={{ opacity: fade }}>
        <motion.h1 style={{ y: logoY }} initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
          <span className="sr-only">MingHsuan Portfolio</span>
          <span aria-hidden="true" className="logo-mask mx-auto block w-[min(84vw,620px)] bg-cream drop-shadow-xl" />
        </motion.h1>
        <motion.p
          aria-hidden="true"
          style={{ y: wordY }}
          initial={reduce ? false : { opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.28em" }}
          transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-[3vh] pl-[0.28em] font-display text-[10vw] font-bold leading-none text-white/90 sm:text-7xl md:text-8xl"
        >
          PORTFOLIO
        </motion.p>
        <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }} className="mt-6 text-base text-white/75 md:text-lg">
          {t(ui.heroRole)}
        </motion.p>
      </motion.div>
      <button onClick={() => goToSlide(1)} className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70 transition hover:text-white" aria-label={t(ui.scroll)}>
        <span className="block text-xs font-display uppercase tracking-[0.3em]">{t(ui.scroll)}</span>
        <span className="mx-auto mt-2 block h-10 w-px overflow-hidden bg-white/20">
          <span className="block h-1/2 w-full animate-[scrollcue_1.6s_ease-in-out_infinite] bg-white motion-reduce:animate-none" />
        </span>
      </button>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
