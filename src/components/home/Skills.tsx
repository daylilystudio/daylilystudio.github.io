// 能力：六張能力卡＋技術標籤
import { useLang } from "../../lib/i18n";
import { skills } from "../../content/home";
import Icon from "../Icon";
import { Reveal, SectionTitle } from "../ui";

export default function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" data-slide className="slide slide-full bg-cream px-6 py-24 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle kicker="Skills" title={t(skills.title)} lead={t(skills.lead)} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.abilities.map((a, i) => (
            <Reveal key={a.icon} delay={(i % 3) * 0.08}>
              <li className="group h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="grid size-12 place-items-center rounded-full bg-teal text-white transition duration-300 group-hover:rotate-12 group-hover:bg-orange">
                  <Icon name={a.icon} />
                </span>
                <h3 className="mt-4 text-xl font-bold">{t(a.title)}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t(a.text)}</p>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10 grid gap-6 md:grid-cols-3">
          {skills.stacks.map((s) => (
            <div key={s.title.en}>
              <p className="text-sm font-bold text-muted">{t(s.title)}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {s.items.map((x) => <li key={x} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-ink ring-1 ring-ink/10">{x}</li>)}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
