"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import styles from "./SelectedWork.module.css";

const destinations = ["https://mazseh.web.id/", "/portfolio/1", "/portfolio/2"];

export default function SelectedWork() {
  const { t, lang } = useLanguage();
  const english = lang === "en";
  const [selected, setSelected] = useState(0);
  const project = PROJECTS[selected - 1];
  const titles = ["Mazseh", PROJECTS[0].title, PROJECTS[1].title.split(" - ").at(-1)];
  const href = destinations[selected];

  return (
    <section className={`${styles.works} pixel-boundary`} id="selected-work" aria-labelledby="work-heading">
      <div className="container">
        <div className={styles.heading}>
          <h2 id="work-heading">{t.home.workA} <em>{t.home.workB}.</em></h2>
          <p>{english
            ? "Three projects I worked on. Choose a title to preview it, then open the project for a closer look."
            : "Pilih judul untuk melihat pratinjau. Klik gambarnya untuk membuka website, melihat poster, atau menonton video."}</p>
        </div>
        <div className={styles.track}>
        <div className={styles.spread}>
          <div className={styles.menu}>
            <div role="group" aria-labelledby="work-heading">
              {titles.map((title, index) => (
                <button key={title} type="button" aria-pressed={selected === index}
                  aria-controls="work-preview" onClick={() => setSelected(index)}
                  onMouseEnter={() => setSelected(index)}>{title}</button>
              ))}
            </div>
            <Link href="/portfolio" prefetch>{english ? "All projects" : "Semua karya"} ↗</Link>
          </div>
          <div key={selected} id="work-preview" className={styles.panel}>
            <Link className={styles.stage} data-web={selected === 0 ? "" : undefined} href={href} aria-label={titles[selected]}>
              {selected === 0 && (
                <>
                <Image src="/images/mazseh-live.webp" width={1440} height={900} sizes="(max-width: 760px) 94vw, 710px" alt="" />
                  <Image className={styles.phone} src="/images/mazseh-mobile.jpg" width={390} height={844} sizes="(max-width: 760px) 100px, 140px" alt={english ? "Mazseh mobile preview" : "Pratinjau Mazseh di HP"} />
                </>
              )}
              {selected === 1 && project.thumb && (
                <Image className={styles.print} src={project.thumb} width={960} height={1200}
                  sizes="(max-width: 760px) 78vw, 380px" alt="" />
              )}
              {selected === 2 && project.thumb && (
                <video src={project.thumb} poster="/images/bumper-still.jpg" muted playsInline autoPlay loop aria-hidden="true" />
              )}
            </Link>
            <div className={styles.meta}>
              <small>{project ? (english ? project.categoryLabelEn : project.categoryLabel) : (english ? "Frontend Web · Team project" : "Frontend Web · Proyek tim")}</small>
              <small>0{selected + 1} / 03</small>
            </div>
            <h3>{titles[selected]}</h3>
            <p>{project ? (english ? project.descEn : project.desc) : (english
              ? "A car rental website where visitors can browse cars and check available rental dates."
              : "Website rental mobil untuk melihat pilihan kendaraan dan mengecek ketersediaan sesuai tanggal sewa.")}</p>
            <Link href={href}>{selected === 0
              ? (english ? "Visit website" : "Buka website")
              : (english ? "View project" : "Lihat detail karya")} ↗</Link>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
