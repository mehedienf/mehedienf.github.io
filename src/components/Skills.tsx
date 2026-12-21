"use client";

import { useState } from "react";
import { portfolioData } from "../data/portfolio";

export default function Skills() {
  const categories = portfolioData.about.skillsCategories;
  const [activeTab, setActiveTab] = useState<string>(
    categories[0]?.title || "All",
  );

  const visibleCategories =
    activeTab === "All"
      ? categories
      : categories.filter((cat) => cat.title === activeTab);

  return (
    <section id="skills" className="skills content">
      <div className="section-header">
        <h2 className="section-badge">
          <i className="bi bi-cpu"></i> Skills &amp; Stack
        </h2>
        <p className="section-subtitle">
          A comprehensive breakdown of the core technologies, frameworks, and
          modern tools I specialize in.
        </p>
        <div className="section-divider"></div>
      </div>

      <div
        className="section-filter-tabs"
        role="tablist"
        aria-label="Skill categories"
      >
        {categories.map((category) => (
          <button
            key={category.title}
            type="button"
            role="tab"
            aria-selected={activeTab === category.title}
            className={`section-filter-tab ${activeTab === category.title ? "active" : ""}`}
            onClick={() => setActiveTab(category.title)}
          >
            <i className={`bi ${category.icon}`}></i>
            <span>{category.title}</span>
            <span className="tab-count">{category.skills.length}</span>
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "All"}
          className={`section-filter-tab ${activeTab === "All" ? "active" : ""}`}
          onClick={() => setActiveTab("All")}
        >
          <span>All</span>
          <span className="tab-count">
            {categories.reduce((sum, c) => sum + c.skills.length, 0)}
          </span>
        </button>
      </div>

      <div
        className={`skills-categories-grid ${activeTab !== "All" ? "skills-single-view" : ""}`}
      >
        {visibleCategories.map((category, idx) => (
          <div className="skill-category-card" key={`${category.title}-${idx}`}>
            <div className="skill-category-header">
              <div className="skill-category-icon">
                <i className={`bi ${category.icon}`}></i>
              </div>
              <div>
                <h4 className="skill-category-title">{category.title}</h4>
              </div>
            </div>
            <p className="skill-category-desc">{category.description}</p>
            <div className="skill-badges">
              {category.skills.map((skill, sIdx) => (
                <div className="skill-badge-item" key={sIdx}>
                  <div className="skill-badge-info">
                    <i className={`bi ${skill.icon}`}></i>
                    <span>{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
