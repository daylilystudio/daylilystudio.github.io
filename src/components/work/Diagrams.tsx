// 架構示意圖（HTML＋CSS，手機版改成上下排）。只畫概念，不含內部網址與設定
import type { ReactNode } from "react";
import { useLang, type L } from "../../lib/i18n";
import Icon, { type IconName } from "../Icon";
import { Reveal } from "../ui";

/** 流動的連接線：電腦版橫向、手機版直向 */
function Connector({ label, tone = "teal", vertical = false, className = "" }: { label?: string; tone?: "teal" | "orange" | "muted"; vertical?: boolean; className?: string }) {
  const color = tone === "orange" ? "var(--color-orange)" : tone === "muted" ? "rgb(255 255 255 / .35)" : "var(--color-teal-light)";
  return (
    <div className={`relative flex items-center justify-center ${vertical ? "h-14 flex-col" : "h-14 flex-col lg:h-auto lg:min-w-12 lg:flex-1 lg:flex-row"} ${className}`} aria-hidden={!label}>
      <svg className={`absolute ${vertical ? "inset-y-0 left-1/2 h-full w-1 -translate-x-1/2" : "inset-y-0 left-1/2 h-full w-1 -translate-x-1/2 lg:inset-x-0 lg:top-1/2 lg:left-0 lg:h-1 lg:w-full lg:-translate-y-1/2 lg:translate-x-0"}`} preserveAspectRatio="none" viewBox="0 0 100 100">
        <line x1={vertical ? 50 : 50} y1="0" x2="50" y2="100" stroke={color} strokeWidth="6" className={`flow-line ${vertical ? "" : "lg:hidden"}`} vectorEffect="non-scaling-stroke" />
        {!vertical && <line x1="0" y1="50" x2="100" y2="50" stroke={color} strokeWidth="6" className="flow-line hidden lg:block" vectorEffect="non-scaling-stroke" />}
      </svg>
      {label && <span className="relative rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: "var(--color-ink)", color, boxShadow: `0 0 0 1px ${color}` }}>{label}</span>}
    </div>
  );
}

function Box({ icon, title, sub, meta, tone = "default", children, className = "" }: { icon: IconName; title: string; sub?: string; meta?: string; tone?: "default" | "main" | "old" | "accent"; children?: ReactNode; className?: string }) {
  const styles = {
    default: "bg-white/5 ring-1 ring-white/15",
    main: "bg-white text-ink shadow-2xl",
    old: "bg-transparent ring-1 ring-dashed ring-white/30 text-white/70 border border-dashed border-white/30",
    accent: "bg-teal text-white shadow-xl",
  }[tone];
  return (
    <div className={`rounded-3xl p-5 ${styles} ${className}`}>
      <div className="flex items-center gap-3">
        <Icon name={icon} className={`size-6 shrink-0 ${tone === "main" ? "text-teal" : ""}`} />
        <p className="text-lg font-bold leading-tight">{title}</p>
      </div>
      {sub && <p className={`mt-1.5 text-sm ${tone === "main" ? "text-muted" : "opacity-75"}`}>{sub}</p>}
      {meta && <p className={`mt-2 text-xs font-bold ${tone === "main" ? "text-red" : "text-cream"}`}>{meta}</p>}
      {children}
    </div>
  );
}

export function MigrationDiagram() {
  const { t } = useLang();
  const targets: { label: string; tone: "teal" | "orange" | "muted"; icon: IconName; title: L; sub: L; meta?: string; box: "accent" | "default" | "old" }[] = [
    { label: "rewrites", tone: "orange", icon: "sparkle", title: { zh: "活動專案", en: "Campaign project" }, sub: { zh: "獨立的 Next.js 專案，共用登入狀態", en: "Separate Next.js app sharing the session" }, meta: "Vercel · PPR", box: "accent" },
    { label: "rewrites", tone: "teal", icon: "device", title: { zh: "mooInk 登入頁、網頁閱讀器", en: "mooInk login, web reader" }, sub: { zh: "同網域代理，避免跨網域問題", en: "Proxied same-origin to avoid cross-site issues" }, box: "default" },
    { label: "fallback", tone: "muted", icon: "layers", title: { zh: "readmoo.com 舊站", en: "Legacy readmoo.com" }, sub: { zh: "PHP＋React，還沒遷移的頁面", en: "PHP + React, pages not yet migrated" }, meta: t({ zh: "逐步淘汰", en: "Being retired" }), box: "old" },
  ];
  return (
    <Reveal>
      <div className="flex flex-col items-stretch lg:flex-row lg:items-center">
        <Box icon="users" title={t({ zh: "使用者", en: "Readers" })} sub={t({ zh: "只看到同一個網站", en: "See one website" })} className="lg:w-44" />
        <Connector className="lg:max-w-32" />
        <Box icon="code" tone="main" title={t({ zh: "Next.js 主專案", en: "Next.js main app" })} sub={t({ zh: "App Router、多語系路由、伺服器渲染", en: "App Router, localized routes, server rendering" })} meta="AWS Amplify · ISR" className="lg:w-64" />
        <div className="flex flex-col lg:flex-1">
          {targets.map((x, i) => (
            <div key={i} className="flex flex-col lg:flex-row lg:items-center">
              <Connector label={x.label} tone={x.tone} />
              <Box icon={x.icon} tone={x.box} title={t(x.title)} sub={t(x.sub)} meta={x.meta} className="lg:my-2 lg:w-72 lg:shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function EventsDiagram() {
  const { t } = useLang();
  const gates: L[] = [
    { zh: "確認請求來自主站", en: "Request came through the main site" },
    { zh: "活動開放／結束時間", en: "Campaign open / close time" },
    { zh: "公司網路可提前預覽", en: "Early preview on the office network" },
    { zh: "合作夥伴預覽連結", en: "Preview links for partners" },
  ];
  const light = "bg-white text-ink shadow-sm ring-1 ring-ink/5";
  return (
    <Reveal>
      <div className="rounded-[2rem] bg-ink p-5 text-white md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center">
          <Box icon="users" title={t({ zh: "使用者", en: "Reader" })} sub="/activities/…" className="lg:w-36 lg:shrink-0 xl:w-40" />
          <Connector className="lg:max-w-12 lg:min-w-8" />
          <Box icon="route" tone="main" title={t({ zh: "主站轉發", en: "Main site rewrite" })} sub={t({ zh: "加上驗證標頭，轉給活動專案", en: "Adds a verification header and forwards" })} className="lg:w-44 lg:shrink-0 xl:w-52" />
          <Connector tone="orange" className="lg:max-w-12 lg:min-w-8" />
          <Box icon="shield" tone="accent" title={t({ zh: "活動專案的關卡", en: "Campaign gatekeeper" })} className="lg:min-w-52 lg:flex-1">
            <ul className="mt-3 space-y-1.5 text-sm">
              {gates.map((g, i) => <li key={i} className="flex items-center gap-2"><Icon name="check" className="size-4 shrink-0" strokeWidth={3} />{t(g)}</li>)}
            </ul>
          </Box>
          <Connector tone="orange" className="lg:max-w-12 lg:min-w-8" />
          <Box icon="gauge" tone="main" title={t({ zh: "活動頁面", en: "Campaign page" })} sub={t({ zh: "PPR：靜態外殼先出現，再補上會員資料", en: "PPR: static shell first, member data streams in" })} meta={t({ zh: "共用主站登入", en: "Shares main-site login" })} className="lg:w-44 lg:shrink-0 xl:w-52" />
        </div>
        <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 md:grid-cols-3">
          {[
            { icon: "sheet" as IconName, title: { zh: "行銷編輯 Google Sheets", en: "Marketing edits Google Sheets" } },
            { icon: "cloud" as IconName, title: { zh: "發佈內容快照", en: "Publish a content snapshot" } },
            { icon: "sparkle" as IconName, title: { zh: "依標籤重新產生頁面", en: "Revalidate pages by tag" } },
          ].map((x, i) => (
            <div key={i} className={`flex items-center gap-3 rounded-2xl p-4 ${light}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-orange text-white font-display font-bold">{i + 1}</span>
              <Icon name={x.icon} className="size-5 text-teal" />
              <span className="font-bold">{t(x.title)}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
