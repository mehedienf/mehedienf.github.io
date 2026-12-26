import { portfolioData } from "../data/portfolio";
import SectionHead from "./SectionHead";

export default function Activities() {
  return (
    <section id="activities" className="sec">
      <div className="wrap">
        <SectionHead
          title="Beyond the classroom"
          intro="Competitive programming, tech community involvement, and collaborative initiatives."
        />
        <div className="activities-grid">
          {portfolioData.activities.map((a) => (
            <article key={a.title}>
              <i className={`bi ${a.icon}`} aria-hidden="true"></i>
              <h3>{a.title}</h3>
              <p className="meta">
                {a.role}, {a.period}
              </p>
              <p className="meta">{a.organization}</p>
              <p>{a.description}</p>
              <ul className="ticks">
                {a.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
