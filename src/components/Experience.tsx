"use client";

import { useState } from "react";
import { portfolioData } from "../data/portfolio";

const INITIAL_VISIBLE = 3;

export default function Experience() {
  const [expanded, setExpanded] = useState<{ [key: number]: boolean }>({});
  const [showAll, setShowAll] = useState<boolean>(false);

  const experiences = portfolioData.experiences || [];
  const visibleExperiences = showAll
    ? experiences
    : experiences.slice(0, INITIAL_VISIBLE);
  const hiddenCount = Math.max(0, experiences.length - INITIAL_VISIBLE);

  const toggleExpand = (idx: number) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="experience" className="experience content">
      <div className="section-header">
        <h2 className="section-badge">
          <i className="bi bi-briefcase"></i> Career &amp; Experience
        </h2>
        <p className="section-subtitle">
          My professional journey, key roles, companies I&apos;ve worked with,
          and ongoing positions.
        </p>
        <div className="section-divider"></div>
      </div>

      <div className="experience-timeline">
        {visibleExperiences.map((exp, idx) => {
          const isExpanded = !!expanded[idx];
          const hasDetails =
            Boolean(exp.description) ||
            (exp.achievements && exp.achievements.length > 0);

          return (
            <div className="experience-card" key={idx}>
              <div className="experience-content-box">
                {/* Header: Role, Company, Period */}
                <div className="experience-card-header">
                  <div className="experience-header-main">
                    {"logo" in exp && exp.logo && (
                      <div className="experience-company-logo-box">
                        <img
                          src={exp.logo as string}
                          alt={`${exp.company} logo`}
                          className="experience-company-logo"
                        />
                      </div>
                    )}
                    <div>
                      <div className="experience-role-row">
                        <h3 className="experience-role">{exp.role}</h3>
                        {"isCurrent" in exp && exp.isCurrent && (
                          <span className="experience-current-badge">
                            <span className="experience-current-dot"></span>
                            Current
                          </span>
                        )}
                      </div>
                      <div className="experience-company-meta">
                        <span className="experience-company">
                          <i className="bi bi-building"></i>
                          {exp.company}
                        </span>
                        <span className="experience-meta-sep">•</span>
                        <span className="experience-location">
                          <i className="bi bi-geo-alt"></i>
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="experience-period-badge">
                    <i className="bi bi-calendar3"></i>
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Collapsible Description & Achievements */}
                {isExpanded && hasDetails && (
                  <div className="education-details-wrap">
                    {exp.description && (
                      <p className="experience-desc">{exp.description}</p>
                    )}

                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="experience-achievements">
                        {exp.achievements.map((ach, aIdx) => (
                          <li key={aIdx}>
                            <i className="bi bi-arrow-right-short"></i>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Tech Stack Pills */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="experience-tech-row">
                    {exp.technologies.map((tech, tIdx) => (
                      <span className="experience-tech-tag" key={tIdx}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {hasDetails && (
                  <div className="education-toggle-container">
                    <button
                      type="button"
                      onClick={() => toggleExpand(idx)}
                      className="education-toggle-btn"
                    >
                      {isExpanded ? "Hide Details" : "Show Details"}
                      <i
                        className={`bi bi-chevron-${isExpanded ? "up" : "down"}`}
                      ></i>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {hiddenCount > 0 && (
        <div className="section-show-more-wrap">
          <button
            type="button"
            className="section-show-more-btn"
            onClick={() => setShowAll((prev) => !prev)}
          >
            <span>
              {showAll
                ? "Show Less Experience"
                : `Show ${hiddenCount} More Experience`}
            </span>
            <i className={`bi bi-chevron-${showAll ? "up" : "down"}`}></i>
          </button>
        </div>
      )}
    </section>
  );
}
