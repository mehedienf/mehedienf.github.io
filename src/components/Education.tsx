import { portfolioData } from "../data/portfolio";
import SectionHead from "./SectionHead";

export default function Education() {
  return (
    <section id="education" className="sec sec-white">
      <div className="wrap">
        <SectionHead
          title="Education and training"
          intro="My academic background, degrees, and specialized courses."
        />
        <div className="rows">
          {portfolioData.education.map((e) => (
            <article className="row" key={e.degree}>
              <div className="row-side">
                <div>
                  <strong>{e.period}</strong>
                  <span>{e.grade}</span>
                </div>
              </div>
              <div className="row-main">
                <h3>{e.degree}</h3>
                <p className="meta">
                  {e.institution}, {e.location}
                </p>
                <p>{e.description}</p>
                {e.highlights.length > 0 && (
                  <ul className="ticks">
                    {e.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
