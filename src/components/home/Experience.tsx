// 經歷：四段工作排成一條時間軸。電腦版滑鼠移到某一段時，那段會浮起、點亮，裝飾淡出換成細節，其他段變淡
// （手機、平板等沒有 hover 的裝置直接全部展開）
import { useLang } from "../../lib/i18n";
import { experience } from "../../content/home";
import Icon from "../Icon";
import { Reveal, SectionTitle } from "../ui";

export default function Experience() {
  const { t } = useLang();
  const jobs = [...experience.jobs].reverse();

  return (
    <section id="experience" data-slide className="slide slide-full bg-ink px-6 py-24 text-white md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle kicker="Experience" title={t(experience.title)} lead={t(experience.lead)} light />
        <div className="relative">
          {/* 時間軸線：手機在左邊（直），電腦在上方（橫） */}
          <div className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-gradient-to-b from-teal-light/40 via-teal/40 to-orange/50 lg:inset-x-0 lg:top-[7px] lg:h-0.5 lg:w-auto lg:bg-gradient-to-r" aria-hidden="true" />
          <ol className="exp-list grid items-start gap-10 lg:grid-cols-4 lg:gap-4">
            {jobs.map((job, i) => {
              const dev = job.kind === "dev";
              return (
                <li key={job.period} className="exp-job group relative pl-8 outline-none lg:pl-0 lg:pt-10" tabIndex={0}>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1 size-4 rounded-full ring-4 ring-ink transition duration-300 group-hover:scale-150 group-focus-visible:scale-150 lg:left-3 lg:top-0 ${dev ? "bg-orange group-hover:shadow-[0_0_0_6px_rgb(232_134_58/0.25)]" : "bg-teal-light group-hover:shadow-[0_0_0_6px_rgb(127_196_195/0.25)]"}`}
                  />
                  <Reveal delay={i * 0.1}>
                    <div className="rounded-3xl transition duration-300 lg:-mx-0 lg:p-3 lg:group-hover:-translate-y-1.5 lg:group-hover:bg-white/[0.06] lg:group-focus-visible:bg-white/[0.06]">
                      <p className={`font-display text-sm font-bold ${job.current ? "text-orange" : "text-teal-light"}`}>{job.period}</p>
                      <h3 className="mt-1 text-2xl font-bold">{t(job.company)}</h3>
                      <p className="text-white/60">{t(job.role)}</p>
                      <p className="mt-3 text-white/85">{t(job.summary)}</p>
                      {/* 裝飾和細節疊在同一格：高度永遠是兩者中較高的那個，hover 只換內容、不會跳動 */}
                      <div className="exp-stack mt-3">
                        <div className="exp-deco" aria-hidden="true">
                          <span className="font-display text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.14)]">{job.period.slice(0, 4)}</span>
                          <span className="mt-4 flex items-center gap-2">
                            {job.icons.map((ic) => (
                              <span key={ic} className={`grid size-9 place-items-center rounded-full ring-1 ${dev ? "text-orange/70 ring-orange/25" : "text-teal-light/70 ring-teal-light/25"}`}>
                                <Icon name={ic} className="size-4" />
                              </span>
                            ))}
                            <span className="ml-1 text-xs font-bold text-white/35">{t({ zh: "滑過看細節", en: "Hover for details" })}</span>
                          </span>
                        </div>
                        <ul className="exp-more space-y-1.5 text-sm leading-relaxed text-white/70">
                          {job.highlights.map((h, j) => (
                            <li key={j} className="flex gap-2"><span className={`mt-2 size-1 shrink-0 rounded-full ${dev ? "bg-orange" : "bg-teal-light"}`} aria-hidden="true" />{t(h)}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
