"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { WorkGallery } from "@/components/WorkGallery";
import { PROJECTS, type ProjectCategory } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n";

type Filter = "all" | ProjectCategory;
const FILTER_IDS: Filter[] = ["all", "graphic", "motion", "video", "frontend"];

export default function PortfolioPage() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const shortLabels = { all: isEn ? "All" : "Semua", graphic: isEn ? "Design" : "Desain", motion: "Motion", video: "Video", frontend: "Web" };
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter(project => project.category === filter);

  useEffect(() => {
    // Keep previously shared project links working.
    const match = window.location.hash.match(/^#project-(\d+)$/);
    if (match && PROJECTS.some(project => String(project.id) === match[1])) {
      router.replace(`/portfolio/${match[1]}`);
    }
  }, [router]);

  return (
    <main>
      <section className="container gallery-page" aria-labelledby="portfolio-page-title">
        <h1 id="portfolio-page-title">{t.portfolio.titleA} <em>{t.portfolio.titleB}.</em></h1>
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
          <WorkGallery
            projects={filtered}
            showWebsite={filter === "all" || filter === "frontend"}
          />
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


    </main>
  );
}
