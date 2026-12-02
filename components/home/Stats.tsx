import { CountUp } from "@/components/ui/CountUp";
import { site } from "@/lib/site";

export function Stats() {
  return (
    <section className="stats" aria-labelledby="stats-title">
      <div className="container stats__inner">
        <div className="stats__intro" data-reveal>
          <p className="eyebrow">Experience you can rely on</p>
          <h2 id="stats-title" className="stats__title">
            Protecting businesses and families across North India since {site.foundingYear}.
          </h2>
        </div>
        <dl className="stats__list">
          {site.stats.map((s, i) => (
            <div className="stat" key={s.label} data-reveal style={{ "--reveal-delay": 120 * i } as React.CSSProperties}>
              <dt className="stat__label">{s.label}</dt>
              <dd className="stat__value">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="stat__note">{s.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
