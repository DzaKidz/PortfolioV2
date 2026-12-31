"use client";

import Image from "next/image";
import Link from "next/link";
import { PROJECTS, isVideoThumb, type Project } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n";
import styles from "./ProjectStory.module.css";

const processNotes: Record<string, [string, string]> = {
  graphic: ["Hierarki tulisan, kontras warna, dan susunan elemen menjadi fokus di karya ini. Pratinjau di bawah menampilkan komposisi aslinya.", "Type hierarchy, colour contrast and composition are the focus of this work. The preview below shows the original composition."],
  motion: ["Gerakan disusun bersama elemen visual dan waktu munculnya teks. Video bisa diputar dengan suara untuk melihat hubungan gambar dan audionya.", "Motion, visual elements and the timing of the text work together here. Play the video with sound to see how the picture and audio relate."],
  video: ["Warna dan urutan potongan membentuk ritme video. Keterangan proyek di halaman ini mengikuti catatan karya yang tersedia.", "Colour and the sequence of cuts set the rhythm. The description on this page follows the available project notes."],
  frontend: ["Karya ini mengeksplorasi susunan antarmuka dan interaksi di browser. Rincian peran dan perangkat tercantum di bawah.", "This work explores interface composition and browser interaction. The role and tools are listed below."],
};

export default function ProjectStory({ project }: { project: Project }) {
  const { lang } = useLanguage();
  const en = lang === "en";
  const next = PROJECTS[(PROJECTS.findIndex(item => item.id === project.id) + 1) % PROJECTS.length];
  const video = project.thumb && isVideoThumb(project.thumb);
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/portfolio">← {en ? "All projects" : "Semua karya"}</Link>
      <header className={styles.heading}>
        <p>{en ? project.categoryLabelEn : project.categoryLabel} · {project.year}</p>
        <h1>{project.title}</h1>
        <p className={styles.lead}>{en ? project.descEn : project.desc}</p>
      </header>
      <dl className={styles.facts}>
        <div><dt>{en ? "Role" : "Peran"}</dt><dd>{project.role}</dd></div>
        <div><dt>{en ? "Tools" : "Perangkat"}</dt><dd>{project.tags.join(" · ")}</dd></div>
        <div><dt>{en ? "Year" : "Tahun"}</dt><dd>{project.year}</dd></div>
      </dl>
      {project.thumb && (
        <figure className={styles.visual}>
          {video ? <video src={project.thumb} controls playsInline preload="metadata" poster={project.id === 2 ? "/images/bumper-still.jpg" : undefined} />
            : <Image src={project.thumb} alt={project.title} width={960} height={1200} sizes="(max-width:760px) 94vw, 960px" />}
        </figure>
      )}
      <section className={styles.section}>
        <h2>{en ? "About this work" : "Tentang karya ini"}</h2>
        <p>{en ? project.longDescEn : project.longDesc}</p>
      </section>
      <section className={styles.section}>
        <h2>Overview</h2>
        <p>{processNotes[project.category][en ? 1 : 0]}</p>
      </section>
      {project.gallery && project.gallery.length > 0 && (
        <section className={styles.images}>{project.gallery.map(src=><Image key={src} src={src} alt={project.title} width={1280} height={960} sizes="90vw" />)}</section>
      )}
      <nav className={styles.next} aria-label={en ? "More projects" : "Karya lainnya"}>
        <Link href="/portfolio">{en ? "Back to gallery" : "Kembali ke galeri"} ↗</Link>
        <Link href={`/portfolio/${next.id}`}>{en ? "Next project" : "Karya berikutnya"}<strong>{next.title} →</strong></Link>
      </nav>
      <Link className={styles.contact} href="/contact">{en ? "Have something in mind? Let’s talk." : "Ada proyek yang mau dibahas? Yuk, ngobrol."} ↗</Link>
    </main>
  );
}
