// 結尾：聯絡方式＋留言板（Firebase Realtime Database，沿用原本的資料）
import { useEffect, useState } from "react";
import { onValue, push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import { useLang } from "../../lib/i18n";
import { contact } from "../../content/home";
import Icon from "../Icon";
import BrandIcon from "../BrandIcon";
import FluidBackground from "../FluidBackground";
import { Reveal } from "../ui";

type Message = { name: string; text: string; color: string; date: string };
const COLORS = ["#ab8f36", "#0e3150", "#9b414b"];

/** 留言板標題：仿 MingHsuan logo 的實心手寫字 SVG（public/img/title_guestbook.svg），用 mask 上色；滑到留言板時會晃一下 */
function GuestbookTitle({ label }: { label: string }) {
  return (
    <h3>
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className="gb-title block aspect-[392/84] w-[min(100%,220px)] origin-left bg-cream"
        style={{ mask: "url(/img/title_guestbook.svg) no-repeat center / contain", WebkitMask: "url(/img/title_guestbook.svg) no-repeat center / contain" }}
      />
    </h3>
  );
}

function Guestbook() {
  const { t } = useLang();
  const g = contact.guestbook;
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [error, setError] = useState(false);
  const [list, setList] = useState<Message[]>([]);

  useEffect(() => {
    if (!db) return;
    return onValue(ref(db, "msg"), (snap) => {
      const data: Message[] = [];
      snap.forEach((c) => { data.unshift(c.val()); });
      setList(data);
    });
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    if (!name.trim() || !text.trim()) { setError(true); return; }
    setError(false);
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    set(push(ref(db, "msg")), { name: name.trim(), text: text.trim(), color, date: `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()} ${d.getHours()}:${pad(d.getMinutes())}` });
    setName(""); setText("");
  };

  return (
    <div className="group/gb rounded-3xl bg-white/10 p-5 text-white shadow-2xl ring-1 ring-white/20 backdrop-blur-md md:p-6">
      <GuestbookTitle label={t(g.title)} />
      {!db ? (
        <p className="mt-6 rounded-2xl bg-white/10 p-4 text-sm text-white/70">{t(g.offline)}</p>
      ) : (
        <>
          <form onSubmit={submit} className="mt-6 grid grid-cols-1 gap-3">
            {/* 欄位名稱放在 placeholder，排版比較短；aria-label 讓螢幕閱讀器仍知道是什麼欄位 */}
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={15} placeholder={t(g.name)} aria-label={t(g.name)} className="w-full min-w-0 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-base text-white outline-none placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/25" />
            <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={72} rows={2} placeholder={t(g.message)} aria-label={t(g.message)} className="w-full min-w-0 resize-none rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-base text-white outline-none placeholder:text-white/50 focus:border-gold focus:ring-2 focus:ring-gold/25" />
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-bold text-white/70">{t(g.color)}</span>
              {COLORS.map((c) => (
                <button type="button" key={c} onClick={() => setColor(c)} aria-label={c} aria-pressed={color === c}
                  className={`grid size-7 place-items-center rounded-full text-white transition ${color === c ? "ring-2 ring-white/80 ring-offset-2 ring-offset-transparent" : "ring-1 ring-white/20"}`} style={{ backgroundColor: c }}>
                  {color === c && <Icon name="check" className="size-4" strokeWidth={3} />}
                </button>
              ))}
              <button type="submit" className="ml-auto rounded-full bg-orange px-6 py-2 font-bold text-white transition hover:bg-white hover:text-ink">{t(g.send)}</button>
            </div>
            {error && <p className="text-sm font-bold text-red-light" role="alert">{t(g.required)}</p>}
          </form>
          <p className="mt-6 text-sm text-white/60">{list.length} {t(g.total)}</p>
          <ul className="no-scrollbar -mx-2 mt-2 flex snap-x scroll-px-2 gap-3 overflow-x-auto px-2 pb-2" data-keys>
            {list.map((m, i) => (
              <li key={i} className="w-56 shrink-0 snap-start rounded-2xl p-4 text-white ring-1 ring-white/15" style={{ backgroundColor: m.color }}>
                <p className="truncate font-bold">{m.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/90">{m.text}</p>
                <p className="mt-3 text-right text-xs text-white/70">{m.date}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" data-slide className="slide slide-full relative overflow-hidden bg-ink px-6 py-24 text-white md:px-10 grain">
      <div className="absolute inset-0 opacity-60"><FluidBackground /></div>
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <Reveal><h2 className="marquee-text w-fit font-display text-5xl font-bold uppercase tracking-wide md:text-7xl lg:text-[68px]">{t(contact.title)}</h2></Reveal>
          <ul className="mt-8 space-y-4">
            {contact.points.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <li className="flex items-center gap-4 text-lg md:text-xl"><span className="size-4 shrink-0 rounded-full bg-orange" aria-hidden="true" />{t(p)}</li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-4">
            {contact.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={l.label} title={l.label}
                className="grid size-14 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition duration-500 ease-out hover:rotate-[360deg] hover:bg-white hover:text-ink focus-visible:rotate-[360deg] motion-reduce:hover:rotate-0">
                <BrandIcon name={l.icon} className="size-7" />
              </a>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.2}><Guestbook /></Reveal>
      </div>
    </section>
  );
}
