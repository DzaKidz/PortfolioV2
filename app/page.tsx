"use client";

import { GlassButton } from "@/components/liquid-glass/glass-button";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS, isVideoThumb } from "@/lib/projects";
import { useLanguage } from "@/lib/i18n";

import { useTheme } from "@/hooks/useTheme";
import styles from "./home.module.css";

const FEATURED = [PROJECTS[0], PROJECTS[1]];

export default function Home() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";

  const { toggleTheme } = useTheme();

  return (
    <main className={styles.home}>
      <section className={styles.introduction} aria-labelledby="intro-name">
        <div className={styles.spread}>
          <div className={styles.copy}>
            <p className={styles.greeting}>{isEn ? "Hi, I’m" : "Halo, saya"}</p>
            <h1 id="intro-name">Ahmad <em>Dzaky.</em></h1>
            <p className={styles.summary}>
              {isEn
                ? "I’m a frontend developer based in Central Java. I also design posters and edit videos."
                : "Saya frontend developer dari Jawa Tengah. Selain bikin website, saya juga mendesain poster dan mengedit video."}
            </p>
            <div className={styles.actions}>
              <GlassButton asChild material="tinted" pull={false}>
                <Link className={styles.primaryAction} href="/portfolio" prefetch>
                  {isEn ? "View my work" : "Lihat karya"} ↗
                </Link>
              </GlassButton>
              <Link href="/contact" prefetch>{isEn ? "Get in touch" : "Hubungi saya"}</Link>
              <Link href="/about" prefetch>{t.home.bioCta}</Link>
            </div>
          </div>
          <div className={styles.portrait}>
            <Image
              src="/images/avatar-640.jpg"
              alt={isEn ? "Ahmad Dzaky working on his laptop" : "Ahmad Dzaky sedang menggunakan laptop"}
              width={640}
              height={640}
              priority
            />
          </div>
        </div>
        <div className={styles.signature}>
          <span>{t.home.deckOpen}</span>
          <button type="button" onClick={toggleTheme} className={styles.theme}>
            {isEn ? "Switch theme" : "Ganti tema"}
          </button>
        </div>
      </section>

      <section className={styles.works} id="selected-work" aria-labelledby="work-heading">
        <div className="container">
          <div className={styles.headRow}>
            <h2 id="work-heading">{t.home.workA} <em>{t.home.workB}.</em></h2>
            <Link href="/portfolio">{isEn ? "All projects" : "Semua karya"} ↗</Link>
          </div>
          <section className={styles.feature} aria-label="Mazseh">
            <div>
              <h3>Mazseh</h3>
              <p>{isEn
                ? "I built the rental site’s interface with the team. Visitors can go from the car on the homepage straight to the catalogue and check rental dates."
                : "Saya ikut mengerjakan tampilan situs rental mobil ini. Dari foto mobil di beranda, pengunjung bisa langsung membuka katalog dan mengecek tanggal sewa."}</p>
              <Link href="/portfolio/mazseh">{isEn ? "Read the case study" : "Baca cerita proyek"} ↗</Link>
            </div>
            <Link className={styles.preview} href="/portfolio/mazseh">

                  <Image src="/images/mazseh.png" width={1280} height={710} loading="lazy" alt={isEn ? "Car rental website" : "Website rental mobil"} />
                </Link>
          </section>

          <div className={styles.workGrid}>
            {FEATURED.map((p) => (
              <article
                key={p.id}
                className={styles.workCard}
              >
                <div className={styles.thumb}>
                  {p.thumb === null ? (
                    <div className={styles.thumbEmpty}>
                      <span>{isEn ? p.categoryLabelEn : p.categoryLabel}</span>
                      <strong>{p.title}</strong>
                      <em>{isEn ? "Image coming soon" : "Gambar menyusul"}</em>
                    </div>
                  ) : isVideoThumb(p.thumb) ? (
                    <video
                      src={p.thumb}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      aria-label={p.title}
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.thumb} alt={p.title} loading="lazy" />
                  )}
                </div>
                <div className={styles.workBody}>
                  <div className={styles.workMeta}>
                    <span>{isEn ? p.categoryLabelEn : p.categoryLabel}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className={styles.workTitle}>{p.title}</h3>
                  <p className={styles.workDesc}>
                    {isEn ? p.descEn : p.desc}
                  </p>
                  <Link href={`/portfolio#project-${p.id}`} className={styles.workLink}>
                    {t.home.openCase}
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      <section className={styles.practice} aria-labelledby="practice-heading">
        <div className="container">
          <div>
            <h2 id="practice-heading">{t.home.practiceA} <em>{t.home.practiceB}.</em></h2>
            <Link href="/about" className={styles.workLink}>{t.home.bioCta} ↗</Link>
          </div>
          <div>
            {t.home.tri.map((card) => (
              <details key={card.title} name="practice">
                <summary>{card.title}</summary>
                <p>{card.desc}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.band} aria-labelledby="about-teaser">
        <div className="container">
          <div className={styles.bandGrid}>
            <div>
              <h2 className={styles.bandTitle} id="about-teaser">
                {t.home.bandTitle}
              </h2>
              <p className={styles.bandText}>
                {t.home.bandText}
              </p>

            </div>
            <div className={styles.origin}>
              <p>{t.home.bioP2a}<strong>{t.home.bioLead2}</strong>{t.home.bioP2b}</p>
              <Link href="/about">{t.home.bandCta} ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.notes} aria-labelledby="playground-heading">
        <div className="container">
          <h2 id="playground-heading">{isEn ? "Things I try out" : "Yang saya coba di waktu luang"}</h2>
          <dl>
            {t.home.play.map((experiment) => (
              <div key={experiment.title}>
                <dt>{experiment.title}</dt>
                <dd>{experiment.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.block} aria-labelledby="cta-heading">
        <div className="container">
          <div className={styles.ctaPanel}>
            <h2 className={styles.ctaTitle} id="cta-heading">
              {t.home.ctaA} <em>{t.home.ctaB}</em>
            </h2>
            <p className={styles.ctaText}>
              {t.home.ctaText}
            </p>
            <div className={styles.ctaRow}>
              <GlassButton asChild material="tinted" pull={false}>
                <Link href="/contact" className="btn btn-primary">
                  {t.home.ctaPrimary}
                </Link>
              </GlassButton>
              <Link href="/portfolio" className={styles.ctaGhost}>
                {t.home.ctaGhost}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
