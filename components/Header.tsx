"use client";

import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import DraggablePills from "./DraggablePills";
import { startTransition, useEffect, useOptimistic, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [destination, markDestination] = useOptimistic(pathname);
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const LINKS = [
    { href: "/", label: t.nav.home },
    { href: "/portfolio", label: t.nav.work },
    { href: "/about", label: t.nav.about },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // The collapsed menu has no visible links for Next to prefetch on small screens.
  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) {
      for (const href of ["/", "/portfolio", "/about", "/contact"]) {
        if (href !== pathname) router.prefetch(href);
      }
    }
  }, [router, pathname]);

  function navigate(href: string) {
    setOpen(false);
    startTransition(() => {
      markDestination(href);
      router.push(href);
    });
  }

  const selected = LINKS.findIndex(({ href }) =>
    href === "/" ? destination === href : destination.startsWith(href)
  );

  function menuLinks(mobile: boolean) {
    return (
      <DraggablePills
        className={mobile ? "mobile-pills" : "nav-links"}
        label={t.nav.mainLabel}
        selected={selected}
        vertical={mobile}
        onSelect={(index) => {
          if (index !== selected) navigate(LINKS[index].href);
          else if (mobile) setOpen(false);
        }}
      >
        {LINKS.map(({ href, label }, index) => (
          <Link
            key={href}
            href={href}
            role="tab"
            className="nav-link"
            aria-selected={selected === index}
            aria-current={selected === index ? "page" : undefined}
            draggable={false}
            prefetch
            onNavigate={(event) => {
              event.preventDefault();
              navigate(href);
            }}
          >
            {selected === index && <span data-glass-highlight="" aria-hidden="true" />}
            <span>{label}</span>
          </Link>
        ))}
      </DraggablePills>
    );
  }

  const langSwitch = (id: string) => (
    <div className="language-control" id={id}>
      <GlassTabs<"id" | "en">
        aria-label={t.nav.langLabel}
        value={lang}
        onValueChange={(l) => setLang(l)}
        size="sm"
        surface="frosted"
        highlightClassName="language-highlight"
        options={[
          { value: "id", label: "ID", "aria-label": "Bahasa Indonesia" },
          { value: "en", label: "EN", "aria-label": "English" },
        ]}
      />
    </div>
  );

  return (
    <>
      <header id="navbar" className={`navbar${scrolled ? " scrolled" : ""}`}>
        <nav className="nav-inner" aria-label={t.nav.mainLabel}>
          <Link href="/" className="nav-logo" prefetch onNavigate={() => setOpen(false)}>
            <span>Ahmad Dzaky</span>
          </Link>

          {menuLinks(false)}

          <div className="nav-actions">
            {langSwitch("lang-switch-desktop")}
            <GlassButton asChild material="tinted" pull={false}>
              <Link href="/contact" className="nav-cta" prefetch>
                {t.nav.hire}
              </Link>
            </GlassButton>
          </div>

          <button
            id="nav-toggle"
            className={`nav-toggle${open ? " open" : ""}`}
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>
      </header>

      <div
        id="nav-mobile"
        className={`nav-mobile${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        {open && menuLinks(true)}
        <div
          style={{
            display: "flex",
            gap: "var(--space-3)",
            alignItems: "center",
            marginTop: "var(--space-2)",
          }}
        >
          {langSwitch("lang-switch-mobile")}
          <Link
            href="/contact"
            prefetch
            className="btn btn-primary mt-4"
            style={{ justifyContent: "center", flex: 1 }}
            onClick={() => setOpen(false)}
          >
            {t.nav.hire}
          </Link>
        </div>
      </div>
    </>
  );
}
