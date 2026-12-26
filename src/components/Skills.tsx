import { portfolioData } from "../data/portfolio";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills" className="sec sec-white">
      <div className="wrap">
        <SectionHead
          title="Skills and stack"
          intro="The core technologies, frameworks, and modern tools I specialize in."
        />
        <div className="skills-grid">
          {portfolioData.about.skillsCategories.map((c) => (
            <div key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <ul>
                {c.skills.map((s) => (
                  <li key={s.name}>
                    <i className={`bi ${s.icon}`} aria-hidden="true"></i>
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
