"use client";

import { GlassButton } from "@/components/liquid-glass/glass-button";
import SelectedWork from "@/components/SelectedWork";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

import { useTheme } from "@/hooks/useTheme";
import styles from "./home.module.css";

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

      <SelectedWork />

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

      <section className={`${styles.band} pixel-boundary`} aria-labelledby="about-teaser">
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

      <section className={`${styles.block} pixel-boundary`} aria-labelledby="cta-heading">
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
