"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import type { Project } from "./Projects";

export default function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const { images } = project;
  const many = images.length > 1;

  const step = (by: number) =>
    setIndex((i) => (i + by + images.length) % images.length);

  // Native modal dialogs give us focus trapping, Escape and focus return.
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) el.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      el?.close();
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!many) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  const controls = many && (
    <div className="shot-controls">
      <button type="button" onClick={() => step(-1)} aria-label="Previous image">
        <i className="bi bi-chevron-left" aria-hidden="true"></i>
      </button>
      <span aria-live="polite">
        {index + 1} / {images.length}
      </span>
      <button type="button" onClick={() => step(1)} aria-label="Next image">
        <i className="bi bi-chevron-right" aria-hidden="true"></i>
      </button>
    </div>
  );

  return (
    <>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        // Ignore close events fired by React's effect re-run in development.
        onClose={(e) => !e.currentTarget.open && onClose()}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={onKeyDown}
      >
        <div className="dialog-body">
          <div className="dialog-head">
            <div>
              <p>{project.category}</p>
              <h2 id="project-dialog-title">{project.title}</h2>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => dialog.current?.close()}
              aria-label="Close details"
            >
              <i className="bi bi-x-lg" aria-hidden="true"></i>
            </button>
          </div>

          {images.length > 0 && (
            <div className="shots">
              <button
                type="button"
                className="shot"
                onClick={() => zoom.current?.showModal()}
                aria-label="Open image full screen"
              >
                <img
                  src={images[index]}
                  alt={`${project.title}, screenshot ${index + 1}`}
                />
              </button>
              {controls}
            </div>
          )}

          <p className="dialog-lead">{project.description}</p>

          <div className="dialog-cols">
            <div>
              <h3>What I did</h3>
              <ul className="ticks">
                {project.myWork.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Key features</h3>
              <ul className="ticks">
                {project.features.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3>Technologies</h3>
          <p>{project.technologies.join(", ")}</p>

          <div className="actions">
            {project.view && project.view !== "#" && (
              <a
                className="btn btn-solid"
                href={project.view}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live site
                <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
            )}
            {project.github && (
              <a
                className="btn"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
            )}
          </div>
        </div>
      </dialog>

      <dialog
        ref={zoom}
        className="zoom-dialog"
        aria-label={`${project.title} full screen image`}
        onClick={(e) => e.target === e.currentTarget && zoom.current?.close()}
        onKeyDown={onKeyDown}
      >
        <img
          src={images[index]}
          alt={`${project.title}, screenshot ${index + 1}`}
          loading="lazy"
        />
        {controls}
        <button
          type="button"
          className="icon-btn"
          onClick={() => zoom.current?.close()}
          aria-label="Close full screen image"
        >
          <i className="bi bi-x-lg" aria-hidden="true"></i>
        </button>
      </dialog>
    </>
  );
}
