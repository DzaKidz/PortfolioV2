"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import styles from "./about.module.css";

const TOOLS = [
  "Illustrator",
  "Photoshop",
  "After Effects",
  "Premiere Pro",
  "DaVinci Resolve",
  "Blender 3D",
  "Figma",
  "HTML5 / CSS3",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Git",
];


export default function AboutPage() {
  const { t, lang } = useLanguage();
  const english = lang === "en";
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <div>
          <p>{english ? "A little about me" : "Sedikit tentang saya"}</p>
          <h1>Ahmad<br /><em>Dzaky.</em></h1>
          <p className={styles.lead}>{t.about.bio[0]}</p>
          <div className={styles.links}>
            <Link href="/contact">{t.about.sendCta} ↗</Link>
            <a href="mailto:ahmaddzakyms@gmail.com?subject=Permintaan%20CV">{t.about.downloadCta} ↗</a>
          </div>
        </div>
        <figure>
          <Image src="/images/avatar-640.jpg" width={640} height={640} priority alt="Ahmad Dzaky" />
          <figcaption>{t.about.statusValue}</figcaption>
        </figure>
      </section>
      <section className={styles.story}>
        <h2>{english ? "From visuals to the browser." : "Dari gambar ke halaman web."}</h2>
        <div>{t.about.bio.slice(1).map(text => <p key={text}>{text}</p>)}</div>
      </section>
      <section className={styles.practice}>
        <h2>{t.about.toolsTitle}</h2>
        <ul>{TOOLS.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <details><summary>{t.about.softTitle}</summary><ul>{t.about.soft.map(skill=><li key={skill}>{skill}</li>)}</ul></details>
      </section>
      {[{title:t.about.expLabel,items:t.about.experiences},{title:t.about.eduLabel,items:t.about.educations}].map(group=>(
        <section className={styles.history} key={group.title}>
          <h2>{group.title}</h2>
          <div>{group.items.map(item=>(
            <article key={item.title}>
              <span>{item.date}</span>
              <div><h3>{item.title}</h3><p>{item.org}</p><p>{item.desc}</p></div>
            </article>
          ))}</div>
        </section>
      ))}
      <div className={styles.outro}><Link href="/portfolio">{english ? "See what I make" : "Lihat yang saya kerjakan"} ↗</Link></div>
    </main>
  );
}
