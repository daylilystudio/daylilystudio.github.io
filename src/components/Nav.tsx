// 上方導覽列：首屏時透明，往下捲後變成霧面底；手機版收成選單
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useLang } from "../lib/i18n";
import { ui } from "../content/home";

const SECTIONS = ["about", "experience", "skills", "works", "contact"] as const;

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || !home || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "bg-gold-deep/95 shadow-lg backdrop-blur-md" : "bg-transparent"}`}>
      <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:h-16 md:px-8">
        <Link to="/" aria-label="MingHsuan Portfolio" className={`logo-mask logo-mask-solid block h-7 transition-colors md:h-8 ${solid ? "bg-ink" : "bg-cream"}`} />
        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {SECTIONS.map((s) => (
              <li key={s}>
                <Link to={`/#${s}`} className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${solid ? "text-ink/80 hover:bg-ink/10 hover:text-ink" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>{t(ui.nav[s])}</Link>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className={`rounded-full border px-3 py-1 font-display text-sm font-bold transition ${solid ? "border-ink/30 text-ink hover:bg-ink hover:text-gold" : "border-white/30 text-white hover:bg-white hover:text-ink"}`}
            aria-label={lang === "zh" ? "Switch to English" : "切換成中文"}
          >
            {lang === "zh" ? "EN" : "中文"}
          </button>
          <button onClick={() => setOpen(!open)} className={`grid size-9 place-items-center rounded-full md:hidden ${solid ? "text-ink" : "text-white"}`} aria-expanded={open} aria-label="Menu">
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-ink/10 px-5 pb-4 md:hidden">
          {SECTIONS.map((s) => (
            <li key={s}><Link to={`/#${s}`} onClick={() => setOpen(false)} className="block py-3 text-center text-lg font-semibold text-ink">{t(ui.nav[s])}</Link></li>
          ))}
        </ul>
      )}
    </header>
  );
}
