"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import styles from "./SelectedWork.module.css";

type WorkVisual = "mazseh" | "poster" | "bumper";

interface WorkItem {
  key: string;
  title: string;
  href: string;
  visual: WorkVisual;
  kind: { id: string; en: string };
  desc: { id: string; en: string };
  cta: { id: string; en: string };
}

const ITEMS: WorkItem[] = [
  {
    key: "mazseh",
    title: "Mazseh",
    href: "/portfolio/mazseh",
    visual: "mazseh",
    kind: { id: "Frontend web · Proyek tim", en: "Frontend web · Team project" },
    desc: {
      id: "Aplikasi rental mobil untuk mencari kendaraan sesuai tanggal sewa dan mencatat pesanan yang masuk lewat kasir.",
      en: "A car rental platform where customers can find a car for their dates and cashiers can manage walk-in bookings.",
    },
    cta: { id: "Baca studi kasus", en: "Read the case study" },
  },
  {
    key: "poster-mental-health",
    title: "Poster Mental Health",
    href: "/portfolio#project-1",
    visual: "poster",
    kind: { id: "Desain grafis · Kampanye", en: "Graphic design · Campaign" },
    desc: {
      id: "Poster kampanye kesehatan mental dengan hierarki tipografi dan komposisi yang terbaca dari jauh.",
      en: "A mental-health campaign poster built on type hierarchy and a composition that reads from a distance.",
    },
    cta: { id: "Lihat karya", en: "View project" },
  },
  {
    key: "bumper-incerfest",
    title: "Bumper Incerfest",
    href: "/portfolio#project-2",
    visual: "bumper",
    kind: { id: "Motion design · Bumper acara", en: "Motion design · Event bumper" },
    desc: {
      id: "Bumper acara Incerfest: animasi 2D dan 3D yang disinkronkan ke audio.",
      en: "An Incerfest event bumper: 2D and 3D animation synced to the soundtrack.",
    },
    cta: { id: "Lihat karya", en: "View project" },
  },
];

function MazsehArt({ en }: { en: boolean }) {
  return (
    <div className={`${styles.artwork} ${styles.mazsehArt}`} aria-hidden="true">
      <div className={styles.browserShot}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/mazseh.png" alt="" />
      </div>
      <div className={styles.phone}>
        <div className={styles.phoneNav}>
          <span className={styles.phoneMark}>M</span>
          <span className={styles.phoneBrand}>MAZSEH</span>
        </div>
        <p className={styles.phoneTitle}>
          {en ? "Your destination." : "Tujuan Anda."}
          <br />
          {en ? "Our cars." : "Mobilnya,"} <em>MAZSEH.</em>
        </p>
        <div className={styles.phoneCar} />
        <span className={styles.phoneBtn}>{en ? "Find a car" : "Temukan mobil"} →</span>
      </div>
    </div>
  );
}

function PosterArt() {
  return (
    <div className={`${styles.artwork} ${styles.posterArt}`} aria-hidden="true">
      <div className={styles.posterPanel}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.posterMain}
          src="/images/Poster Mental Health-960.jpg"
          alt=""
        />
        <div className={styles.posterCopy}>
          <span className={styles.posterKicker}>Kampanye · 2026</span>
          <strong>P.U.L.I.H</strong>
          <p>Pahami, Utamakan, Lalui, Izinkan, Hadir.</p>
        </div>
        <div className={styles.posterDetail}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/Poster Mental Health-960.jpg" alt="" />
        </div>
      </div>
    </div>
  );
}

function BumperArt() {
  return (
    <div className={`${styles.artwork} ${styles.bumperArt}`} aria-hidden="true">
      <video
        className={styles.bumperMain}
        src="/images/Bumper Incerfest-720.webm"
        poster="/images/bumper-still.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className={styles.bumperCard}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/bumper-still.jpg" alt="" />
      </div>
    </div>
  );
}

export default function SelectedWork() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";
  const [active, setActive] = useState(0);
  const total = String(ITEMS.length).padStart(2, "0");

  return (
    <section className={styles.works} id="selected-work" aria-labelledby="work-heading">
      <div className={styles.inner}>
        <div className={styles.top}>
          <h2 id="work-heading" className={styles.heading}>
            {t.home.workA} <em>{t.home.workB}.</em>
          </h2>
          <p className={styles.topNote}>{t.home.workNote}</p>
        </div>

        <div className={styles.rack}>
          <div className={styles.leftCol}>
            <nav className={styles.list} aria-label={isEn ? "Selected projects" : "Karya pilihan"}>
              {ITEMS.map((item, index) => {
                const isActive = index === active;
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`${styles.item} ${isActive ? styles.itemActive : ""}`}
                    aria-current={isActive ? "true" : undefined}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                  >
                    <span className={styles.itemTitle}>{item.title}</span>
                  </Link>
                );
              })}
            </nav>
            <Link href="/portfolio" className={styles.allLink} prefetch>
              {isEn ? "All projects" : "Semua karya"} <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className={styles.stage}>
            {ITEMS.map((item, index) => {
              const isActive = index === active;
              return (
                <article
                  key={item.key}
                  className={`${styles.slide} ${isActive ? styles.slideActive : ""}`}
                >
                  <Link
                    href={item.href}
                    className={styles.previewLink}
                    aria-label={`${item.title} — ${isEn ? item.kind.en : item.kind.id}`}
                  >
                    {item.visual === "mazseh" && <MazsehArt en={isEn} />}
                    {item.visual === "poster" && <PosterArt />}
                    {item.visual === "bumper" && <BumperArt />}
                  </Link>

                  <div className={styles.caption}>
                    <div className={styles.captionTop}>
                      <span className={styles.captionKicker}>
                        {isEn ? item.kind.en : item.kind.id}
                      </span>
                      <span className={styles.captionCount}>
                        {String(index + 1).padStart(2, "0")} / {total}
                      </span>
                    </div>
                    <h3 className={styles.captionTitle}>{item.title}</h3>
                    <p className={styles.captionText}>{isEn ? item.desc.en : item.desc.id}</p>
                    <Link href={item.href} className={styles.captionLink}>
                      {isEn ? item.cta.en : item.cta.id} <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <Link href="/portfolio" className={`${styles.allLink} ${styles.allLinkMobile}`} prefetch>
            {isEn ? "All projects" : "Semua karya"} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
