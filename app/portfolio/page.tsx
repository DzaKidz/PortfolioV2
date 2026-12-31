"use client";

import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

import Mazseh from "@/components/Mazseh";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  PROJECTS,
  badgeClassFor,
  isVideoThumb,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import { useReveal } from "@/hooks/useReveal";
import { useLanguage } from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import ProjectCarousel from "@/components/ProjectCarousel";

type Filter = "all" | ProjectCategory;

const FILTER_IDS: Filter[] = ["all", "graphic", "motion", "video", "frontend"];

function ThumbMedia({
  project,
  categoryLabel,
  zoomable = false,
  onZoom,
  emptyNote,
}: {
  project: Project;
  categoryLabel: string;
  zoomable?: boolean;
  onZoom?: () => void;
  emptyNote: string;
}) {
  if (project.thumb === null) {
    return (
      <div className="project-thumb-empty">
        <span>{categoryLabel}</span>
        <strong>{project.title}</strong>
        <em>{emptyNote}</em>
      </div>
    );
  }

  if (isVideoThumb(project.thumb)) {
    return (
      <video
        src={project.thumb}
        muted
        loop
        autoPlay
        playsInline
        preload="metadata"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={project.thumb}
      alt={project.title}
      loading="lazy"
      onClick={zoomable ? onZoom : undefined}
      role={zoomable ? "button" : undefined}
      tabIndex={zoomable ? 0 : undefined}
      onKeyDown={zoomable ? (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onZoom?.();
        }
      } : undefined}
      onError={(e) => {
        e.currentTarget.style.background =
          "linear-gradient(135deg,#EEE8D2,#F4CD44)";
      }}
    />
  );
}

export default function PortfolioPage() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";
  const shortLabels = {
    all: isEn ? "All" : "Semua",
    graphic: isEn ? "Design" : "Desain",
    motion: "Motion",
    video: "Video",
    frontend: "Web",
  };
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const [lightbox, setLightbox] = useState<Project | null>(null);
  const [lightboxSlideIndex, setLightboxSlideIndex] = useState(0);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const lightboxOpenerRef = useRef<HTMLElement | null>(null);
  const emptyNote = isEn ? "Image coming soon" : "Gambar menyusul";

  const openProject = useCallback((project: Project) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setActive(project);
  }, []);

  useEffect(() => {
    const showLinkedProject = () => {
      const project = PROJECTS.find((p) => window.location.hash === `#project-${p.id}`);
      if (project) openProject(project);
    };
    showLinkedProject();
    window.addEventListener("hashchange", showLinkedProject);
    return () => window.removeEventListener("hashchange", showLinkedProject);
  }, [openProject]);

  const closeProject = useCallback(() => {
    if (window.location.hash === `#project-${active?.id}`) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setActive(null);
    openerRef.current?.focus();
    openerRef.current = null;
  }, [active]);

  const openLightbox = useCallback(
    (project: Project, slideIndex?: number) => {
      lightboxOpenerRef.current = document.activeElement as HTMLElement | null;
      setLightbox(project);
      if (typeof slideIndex === "number") setLightboxSlideIndex(slideIndex);
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    lightboxOpenerRef.current?.focus();
    lightboxOpenerRef.current = null;
  }, []);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  useReveal([filter]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (lightbox) {
        closeLightbox();
        return;
      }
      if (active) closeProject();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, lightbox, closeProject, closeLightbox]);

  useEffect(() => {
    document.body.style.overflow = active || lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active, lightbox]);

  useEffect(() => {
    if (active) modalCloseRef.current?.focus();
  }, [active]);

  useEffect(() => {
    if (lightbox) lightboxCloseRef.current?.focus();
  }, [lightbox]);

  /* Keep Tab inside whichever dialog is on top */
  useEffect(() => {
    if (!active && !lightbox) return;
    const root = lightbox
      ? lightboxCloseRef.current?.closest(".lightbox-overlay")
      : modalCloseRef.current?.closest(".modal");
    if (!root) return;

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onTab);
    return () => document.removeEventListener("keydown", onTab);
  }, [active, lightbox]);

  return (
    <main>
      <PageHero
        kicker={t.portfolio.kicker}
        labelledBy="portfolio-page-title"
        art="spark"
        title={
          <>
            {t.portfolio.titleA}{" "}
            <span className="gradient-text">{t.portfolio.titleB}</span>
          </>
        }
        desc={t.portfolio.desc}
      />

      <section
        className="section section-flush"
        aria-label={t.portfolio.filterLabel}
      >
        <div className="container">
          <GlassTabs<Filter>
            aria-label={t.portfolio.filterLabel}
            value={filter}
            onValueChange={setFilter}
            size="lg"
            surface="liquid"
            className="filter-bar"
            highlightClassName="selected-glass"
            options={FILTER_IDS.map((id, i) => ({
              value: id,
              "aria-label": t.portfolio.filters[i],
              label: (
                <>
                  <span className="filter-full">{t.portfolio.filters[i]}</span>
                  <span className="filter-short">{shortLabels[id]}</span>
                </>
              ),
            }))}
          />

          <p className="sr-only" role="status">
            {t.portfolio.filters[FILTER_IDS.indexOf(filter)]}
            {" · "}
            {filtered.length + Number(filter === "all" || filter === "frontend")}
            {isEn ? " projects" : " karya"}
          </p>
          {(filter === "all" || filter === "frontend") && <Mazseh english={isEn} />}
          <div
            className="portfolio-grid"
            id="portfolio-grid"
            aria-label={t.portfolio.gridLabel}
          >
            {filtered.map((p) => (
              <div
                key={p.id}
                className="portfolio-item"
                data-category={p.category}
              >
                <article className="project-card">
                  <div className="project-thumb">
                    <ThumbMedia project={p} categoryLabel={isEn ? p.categoryLabelEn : p.categoryLabel} emptyNote={emptyNote} />
                    <div className="project-thumb-overlay">
                      <button
                        className="btn btn-primary btn-sm open-modal"
                        onClick={() => openProject(p)}
                      >
                        <svg
                          width="14"
                          height="14"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {t.portfolio.seeDetail}
                      </button>
                    </div>
                  </div>
                  <div className="project-body">
                    <div className="project-category-badge">
                      <span className={`badge ${badgeClassFor(p.category)}`}>
                        {isEn ? p.categoryLabelEn : p.categoryLabel}
                      </span>
                    </div>
                    <h3 className="project-title">{p.title}</h3>
                    <p className="project-desc">
                      {isEn ? p.descEn : p.desc}
                    </p>
                    <div className="project-tags">
                      {p.tags.slice(0, 3).map((t) => (
                        <span key={t} className="badge badge-muted">
                          {t}
                        </span>
                      ))}
                      {p.tags.length > 3 && (
                        <span className="badge badge-muted">
                          +{p.tags.length - 3}
                        </span>
                      )}
                    </div>
                    <div className="project-actions">
                      <button
                        className="btn btn-ghost btn-sm open-modal"
                        onClick={() => openProject(p)}
                      >
                        {t.portfolio.detail}
                      </button>
                      {p.live && (
                        <a
                          href={p.live}
                          className="btn btn-outline btn-sm"
                          target="_blank"
                          rel="noopener"
                        >
                          {t.portfolio.preview}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-flush"
        aria-labelledby="collab-heading"
      >
        <div className="container">
          <div className="text-center reveal">
            <p className="section-desc mb-4">
              {t.portfolio.collabText}
            </p>
            <h2 className="section-title mb-6" id="collab-heading">
              {t.portfolio.collabA}{" "}
              <span className="gradient-text">{t.portfolio.collabB}</span>!
            </h2>
            <Link
              href="/contact"
              className="btn btn-primary"
              id="cta-kolaborasi"
            >
              {t.portfolio.collabCta}
            </Link>
          </div>
        </div>
      </section>

      {/* MODAL DETAIL */}
      <div
        id="modal-overlay"
        className={`modal-overlay${active ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-hidden={!active}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeProject();
        }}
      >
        <div id="modal" className="modal">
          {active && (
            <div className="modal-wrapper">
              <button
                ref={modalCloseRef}
                className="modal-close"
                aria-label={t.portfolio.close}
                onClick={() => closeProject()}
              >
                ✕
              </button>
              <div className="modal-thumb">
                {active.gallery && active.gallery.length >= 2 ? (
                  <ProjectCarousel
                    images={active.gallery}
                    onImageClick={(index) =>
                      openLightbox(active, index)
                    }
                  />
                ) : (
                  <ThumbMedia
                    project={active}
                    categoryLabel={isEn ? active.categoryLabelEn : active.categoryLabel}
                    zoomable
                    emptyNote={emptyNote}
                    onZoom={() =>
                      active.thumb !== null &&
                      !isVideoThumb(active.thumb) &&
                      openLightbox(active)
                    }
                  />
                )}
                {active.thumb !== null &&
                  !isVideoThumb(active.thumb) &&
                  !(active.gallery && active.gallery.length >= 2) && (
                    <button
                      type="button"
                      className="modal-thumb-expand"
                      onClick={() => openLightbox(active)}
                    >
                      <svg
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4" />
                      </svg>
                      {t.portfolio.expand}
                    </button>
                  )}
              </div>
              <div className="modal-body">
                <div className="modal-meta">
                  <span className={`badge ${badgeClassFor(active.category)}`}>
                    {isEn ? active.categoryLabelEn : active.categoryLabel}
                  </span>
                  <span className="badge badge-muted">{active.year}</span>
                  <span className="badge badge-muted">{active.role}</span>
                </div>
                <h2 className="modal-title" id="modal-title">
                  {active.title}
                </h2>
                <span className="modal-section-label">{t.portfolio.aboutProject}</span>
                <p className="modal-desc">
                  {isEn ? active.longDescEn : active.longDesc}
                </p>
                <span className="modal-section-label">{t.portfolio.tools}</span>
                <div className="modal-tech">
                  {active.tags.map((t) => (
                    <span key={t} className="badge badge-primary">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="modal-actions">
                  {active.live && (
                    <a
                      href={active.live}
                      className="btn btn-primary btn-sm"
                      target="_blank"
                      rel="noopener"
                    >
                      <svg
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {t.portfolio.live}
                    </a>
                  )}
                  {active.repo && (
                    <a
                      href={active.repo}
                      className="btn btn-ghost btn-sm"
                      target="_blank"
                      rel="noopener"
                    >
                      <svg
                        width="14"
                        height="14"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.934.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                      </svg>
                      {t.portfolio.repo}
                    </a>
                  )}
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => closeProject()}
                  >
                    {t.portfolio.close}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* LIGHTBOX - shows the current carousel slide at full size */}
      <div
        id="lightbox-overlay"
        className={`lightbox-overlay${lightbox ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.portfolio.lightboxLabel}
        aria-hidden={!lightbox}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        {lightbox &&
          !isVideoThumb(lightbox.thumb) &&
          (() => {
            const gallery =
              lightbox.gallery && lightbox.gallery.length >= 2
                ? lightbox.gallery
                : [lightbox.thumb];
            const src = gallery[lightboxSlideIndex] ?? gallery[0];
            if (!src) return null;
            return (
              <figure id="lightbox-figure" className="lightbox-figure">
                <button
                  ref={lightboxCloseRef}
                  className="lightbox-close"
                  onClick={() => closeLightbox()}
                  aria-label={t.portfolio.close}
                >
                  ✕
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img id="lightbox-img" src={src} alt={`${lightbox.title}, gambar ${lightboxSlideIndex + 1}`} />
                <figcaption id="lightbox-caption" className="lightbox-caption">
                  {lightbox.title}
                  {gallery.length >= 2 && (
                    <span className="lightbox-counter">
                      {lightboxSlideIndex + 1} / {gallery.length}
                    </span>
                  )}
                </figcaption>
              </figure>
            );
          })()}
      </div>
    </main>
  );
}
