import { portfolioData } from "../data/portfolio";
import SectionHead from "./SectionHead";

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <SectionHead
          title="Career and experience"
          intro="My professional journey, key roles, and ongoing positions."
        />
        <div className="rows">
          {portfolioData.experiences.map((x) => (
            <article className="row" key={`${x.company}-${x.role}`}>
              <div className="row-side row-company">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.logo} alt="" width={176} height={80} loading="lazy" />
                <div>
                  <strong>{x.company}</strong>
                  <span>{x.period}</span>
                </div>
              </div>
              <div className="row-main">
                <h3>{x.role}</h3>
                <p className="meta">{x.location}</p>
                <p>{x.description}</p>
                <ul className="ticks">
                  {x.achievements.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <p className="stack">{x.technologies.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
