"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { localizedHref, stripLocale } from "@/i18n/paths";
import { projects } from "@/content/projects";
import styles from "./Navbar.module.css";

type Props = { locale: Locale };

export default function Navbar({ locale }: Props) {
  const t = getDictionary(locale).nav;
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  const basePath = stripLocale(pathname);
  const links = [
    { href: "/#about", label: t.about },
    { href: "/#cases", label: t.caseStudies },
    { href: "/#projects", label: t.projects },
    { href: "/#contact", label: t.contact },
  ].filter((link) => link.href !== "/#projects" || projects.length > 0); // hide "Projects" while the list is empty

  return (
    <header className={styles.header}>
      <div className="container">
      <nav className={styles.nav}>
        <Link href={localizedHref(locale, "/")} className={styles.logo}>
          nairteca<span>.</span>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <div id="main-menu" className={`${styles.menu} ${open ? styles.menuOpen : ""}`}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={localizedHref(locale, link.href)}
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className={styles.lang} role="group" aria-label={t.language}>
            <Link
              href={localizedHref("en", basePath)}
              className={locale === "en" ? styles.langActive : styles.langItem}
              aria-current={locale === "en" ? "true" : undefined}
              hrefLang="en"
            >
              EN
            </Link>
            <Link
              href={localizedHref("pt", basePath)}
              className={locale === "pt" ? styles.langActive : styles.langItem}
              aria-current={locale === "pt" ? "true" : undefined}
              hrefLang="pt"
            >
              PT
            </Link>
          </div>
        </div>
      </nav>
      </div>
    </header>
  );
}
