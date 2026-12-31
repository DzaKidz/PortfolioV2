"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS, isVideoThumb, type Project } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n";
import styles from "./WorkGallery.module.css";

export function WorkGallery({
  projects,
  showWebsite,
}: {
  projects: Project[];
  showWebsite: boolean;
}) {
  const { lang } = useLanguage();
  const english = lang === "en";
  const visual = projects.filter((project) => project.thumb);
  const other = projects.filter((project) => !project.thumb);

  function projectLink(project: Project) {
    const { title, thumb } = project;
    const video = thumb && isVideoThumb(thumb);
    const content = (
      <>
        {thumb && (
          video ? (
            <video
              className={styles.motion}
              src={thumb}
              poster="/images/bumper-still.jpg"
              preload="metadata"
              muted
              playsInline
              aria-hidden="true"
              onMouseEnter={(event) => { void event.currentTarget.play().catch(() => {}); }}
              onMouseLeave={(event) => event.currentTarget.pause()}
            />
          ) : (
            <Image src={thumb} width={960} height={1200} className={styles.poster}
              sizes="(max-width: 700px) 90vw, 440px" alt="" />
          )
        )}
        <span className={styles.caption}>
          <span>
            <small>{english ? project.categoryLabelEn : project.categoryLabel} · {project.year}</small>
            <strong>{title}</strong>
          </span>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </span>
      </>
    );
    return (
      <Link className={styles.entry} href={`/portfolio/${project.id}`}>
        {content}
      </Link>
    );
  }

  return (
    <div className={styles.gallery} id="portfolio-grid">
      {showWebsite && (
        <Link href="/portfolio/mazseh" className={styles.website}>
          <div className={styles.description}>
            <small>{english ? "Frontend · Team project" : "Frontend · Proyek tim"}</small>
            <strong>Mazseh</strong>
            <p>{english
              ? "I worked with the team on the car rental website, from the vehicle catalogue to the booking screen."
              : "Bersama tim Mazseh, saya mengerjakan tampilan website rental mobil, dari katalog kendaraan sampai halaman pemesanan."}</p>
            <span>{english ? "About this project" : "Tentang karya ini"} ↗</span>
          </div>
          <div className={styles.webPreview}>
          <Image src="/images/mazseh-live.webp" alt="" width={1440} height={900}
            sizes="(max-width: 700px) 94vw, 1100px" />
          <Image className={styles.phone} src="/images/mazseh-mobile.jpg" width={390} height={844} alt={english ? "Mobile preview" : "Pratinjau HP"} sizes="(max-width: 700px) 95px, 180px" />
          </div>
        </Link>
      )}
      {visual.length > 0 && (
        <div className={styles.visuals}>
          {visual.map((project) => (
            <article key={project.id} data-category={project.category}>
              {projectLink(project)}
            </article>
          ))}
        </div>
      )}
      {other.length > 0 && (
        <section className={styles.index}>
          <h2>{english ? "Project notes" : "Catatan proyek"}</h2>
          {other.map((project) => (
            <article key={project.id} data-category={project.category}>
              {projectLink(project)}
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
