import type { ReactNode } from "react";

interface PageHeroProps {
  kicker: string;
  title: ReactNode;
  desc?: string;
  labelledBy: string;
  art?: "sun" | "plane" | "spark";
}

export default function PageHero({
  kicker,
  title,
  desc,
  labelledBy,
}: PageHeroProps) {
  return (
    <section className="pagehero" aria-labelledby={labelledBy}>
      <div className="container pagehero-inner">
        <span className="section-label">{kicker}</span>
        <h1 className="page-hero-title" id={labelledBy}>
          {title}
        </h1>
        {desc && (
          <p className="page-hero-desc">{desc}</p>
        )}
      </div>
    </section>
  );
}
