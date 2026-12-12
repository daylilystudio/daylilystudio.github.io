// 作品列表：每張卡片連到作品的簡報頁；滑鼠移動時卡片會微微傾斜
import { Link } from "react-router";
import { useLang } from "../../lib/i18n";
import { ui } from "../../content/home";
import { works, type Work } from "../../content/works";
import Icon from "../Icon";
import { Reveal, SectionTitle, WorkCover } from "../ui";

function Card({ w }: { w: Work }) {
  const { t } = useLang();
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-4px)`;
  };
  const reset = (e: React.PointerEvent<HTMLAnchorElement>) => { e.currentTarget.style.transform = ""; };
  return (
    <Link
      to={`/works/${w.slug}`}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition-[transform,box-shadow] duration-300 ease-out hover:shadow-2xl motion-reduce:transform-none"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="h-full w-full transition duration-700 group-hover:scale-105"><WorkCover work={w} /></div>
        {/* 整張卡片就是連結；右上角的圓形箭頭是「可以點進去」的提示，hover 時變橘色並轉成 → */}
        <span aria-hidden="true" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur transition duration-300 group-hover:bg-orange group-hover:text-white group-focus-visible:bg-orange group-focus-visible:text-white">
          <Icon name="arrowRight" className="size-5 -rotate-45 transition duration-300 group-hover:rotate-0 group-focus-visible:rotate-0" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 xl:p-4">
        {/* 公司／個人 + 期間放同一行，封面圖保持乾淨 */}
        <p className="flex items-center gap-1.5 text-sm text-muted xl:text-xs">
          <span className={`size-2 shrink-0 rounded-full ${w.kind === "company" ? "bg-red" : "bg-teal"}`} aria-hidden="true" />
          <span className={`font-bold ${w.kind === "company" ? "text-red" : "text-teal"}`}>{t(w.kind === "company" ? ui.company : ui.personal)}</span>
          <span aria-hidden="true">·</span>
          <span className="font-display">{w.period}</span>
        </p>
        <h3 className="mt-1 text-xl font-bold leading-snug md:text-2xl xl:text-lg">{t(w.title)}</h3>
        <p className="mt-2 line-clamp-2 leading-relaxed text-muted xl:line-clamp-3 xl:text-sm">{t(w.subtitle)}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4 xl:pt-3">
          {w.tags.slice(0, 3).map((x) => <li key={x} className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-medium text-ink-2">{x}</li>)}
        </ul>
        <span className="sr-only">{t(ui.view)}</span>
      </div>
    </Link>
  );
}

export default function WorksGrid() {
  const { t } = useLang();
  return (
    <section id="works" data-slide className="slide watermark bg-paper px-6 py-24 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle kicker="Works" title={t({ zh: "作品", en: "Selected works" })} />
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {works.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 4) * 0.06}><li className="h-full"><Card w={w} /></li></Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
