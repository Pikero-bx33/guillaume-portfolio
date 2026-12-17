"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAt, faBars, faBriefcase, faCompass, faFolderOpen, faLayerGroup, faUser, faXmark,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import type { Locale } from "@/types/locale";
import type { NavItem } from "@/types/navigation";

type HeaderProps = {
  navigation: NavItem[];
  locale: Locale;
  navigationBasePath?: string;
  alternateLocaleHref?: string;
};

const sectionIcons: Partial<Record<string, IconDefinition>> = {
  "#about": faUser,
  "#experience": faBriefcase,
  "#skills": faLayerGroup,
  "#projects": faFolderOpen,
  "#beyond": faCompass,
  "#contact": faAt,
};

export default function Header({
  navigation,
  locale,
  navigationBasePath = "",
  alternateLocaleHref,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const isFrench = locale === "fr";

  useEffect(() => {
    if (navigationBasePath) return;

    const sections = navigation
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    function updateActiveSection() {
      const readingLine = Math.min(window.innerHeight * 0.35, 210);
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const active = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);

      setActiveSection(active?.id ?? "");
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [navigation, navigationBasePath]);

  function dismissMenu() {
    setIsMenuOpen(false);
    menuButton.current?.focus();
  }

  function renderNavigation(mobile = false) {
    return navigation.map(({ href, label }) => {
      const icon = sectionIcons[href];

      return (
        <li key={href}>
          <Link
            href={navigationBasePath + href}
            className={mobile ? "v2-mobile-nav-link" : href === "#contact" ? "v2-button v2-nav-contact" : "v2-nav-link"}
            aria-current={activeSection === href.slice(1) ? "location" : undefined}
            onClick={() => setIsMenuOpen(false)}
          >
            {mobile && icon && (
              <span className="v2-mobile-nav-icon">
                <FontAwesomeIcon icon={icon} aria-hidden="true" className="size-4" />
              </span>
            )}
            {label}
            {!mobile && href === "#contact" && (
              <FontAwesomeIcon icon={faAt} aria-hidden="true" className="v2-arrow size-4" />
            )}
          </Link>
        </li>
      );
    });
  }

  return (
    <>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        aria-label={isFrench ? "Fermer le menu" : "Close menu"}
        className="v2-menu-backdrop fixed inset-0 z-40 md:hidden"
        data-open={isMenuOpen}
        onClick={dismissMenu}
      />

      <header className="v2-header sticky top-0 z-50 border-b border-line"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isMenuOpen) {
            dismissMenu();
          }
        }}
      >
        <div className="v2-container flex min-h-17 items-center justify-between gap-2 sm:gap-4">
          <Link href={`/${locale}#top`} className="flex min-w-0 items-center gap-2 sm:gap-3" onClick={() => setIsMenuOpen(false)}>
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-deep-blue text-lg font-black tracking-tighter text-white">G<span className="text-aqua">.</span></span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[0.85rem] font-bold sm:text-base">Guillaume Legros</span>
              <span className="block text-xs font-medium text-muted">Business × Code</span>
            </span>
          </Link>

          <nav aria-label={isFrench ? "Navigation principale" : "Main navigation"} className="ml-auto hidden md:block">
            <ul className="flex items-center gap-0.5 lg:gap-1 xl:gap-3">{renderNavigation()}</ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex rounded-full border border-ocean bg-surface p-1">
              {(["fr", "en"] as const).map((lang) => (
                <Link
                  key={lang}
                  href={lang === locale ? "#" : alternateLocaleHref ?? `/${lang}#top`}
                  hrefLang={lang}
                  aria-current={lang === locale ? "page" : undefined}
                  onClick={(event) => {
                    if (lang === locale) {
                      event.preventDefault();
                      return;
                    }
                    setIsMenuOpen(false);
                    sessionStorage.setItem("locale-switch-scroll", String(window.scrollY));
                  }}
                  scroll={false}
                  className={`rounded-full px-2 py-1.5 text-[11px] font-semibold uppercase lg:px-3 ${lang === locale ? "bg-ocean text-white shadow-sm" : "text-deep-blue hover:bg-lavender"}`}
                >
                  {lang}
                </Link>
              ))}
            </div>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isFrench
                ? (isMenuOpen ? "Fermer le menu" : "Ouvrir le menu")
                : (isMenuOpen ? "Close menu" : "Open menu")}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="v2-button v2-burger size-11 p-0! md:hidden!"
            >
              <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          aria-label={isFrench ? "Navigation mobile" : "Mobile navigation"}
          hidden={!isMenuOpen}
          className="v2-mobile-nav absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-auto py-4 shadow-xl md:hidden"
        >
          <ul className="v2-container v2-mobile-nav-list grid">{renderNavigation(true)}</ul>
        </nav>
      </header>
    </>
  );
}
