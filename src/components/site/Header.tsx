"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { header, site, type Image, type LinkItem } from "@/content/site";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "./icons";

/** Desktop (>=1281px) shows the inline nav; below that the nav is a slide-in drawer. */
const DESKTOP_QUERY = "(min-width: 1281px)";

function NavLinks({ links, onNavigate }: { links: LinkItem[]; onNavigate: () => void }) {
  return links.map((link) => (
    <li key={link.label}>
      <a className="site-nav__link" href={link.href} onClick={onNavigate}>
        {link.label}
      </a>
    </li>
  ));
}

function DropdownList({ links }: { links: (LinkItem & { icon: Image })[] }) {
  return (
    <ul className="mega__list">
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href}>
            <img src={link.icon.src} alt="" width={link.icon.width} height={link.icon.height} />
            <span>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Header() {
  const [navOpen, setNavOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const megaToggle = useRef<HTMLButtonElement>(null);
  const megaItem = useRef<HTMLLIElement>(null);

  const setNav = useCallback((open: boolean) => {
    setNavOpen(open);
    if (!open) setMegaOpen(false);
  }, []);
  const closeNav = useCallback(() => setNav(false), [setNav]);

  // <html class="nav-open"> locks scrolling and dims <main> while the drawer is open.
  useEffect(() => {
    document.documentElement.classList.toggle("nav-open", navOpen);
    if (navOpen) closeButton.current?.focus();
  }, [navOpen]);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onBreakpoint = () => setNav(false);
    const onClick = (event: MouseEvent) => {
      if (megaItem.current && !megaItem.current.contains(event.target as Node)) setMegaOpen(false);
    };
    // Escape closes the dropdown first, then the mobile drawer.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (megaToggle.current?.getAttribute("aria-expanded") === "true") {
        setMegaOpen(false);
        megaToggle.current.focus();
      } else if (openButton.current?.getAttribute("aria-expanded") === "true") {
        setNav(false);
        openButton.current.focus();
      }
    };
    desktop.addEventListener("change", onBreakpoint);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", onBreakpoint);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("nav-open");
    };
  }, [setNav]);

  const { dropdown } = header;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__logo" href="/" aria-label={`${site.name} – strona główna`}>
          <img src={site.logo.src} alt={site.logo.alt} width={site.logo.width} height={site.logo.height} />
        </Link>
        <div className="site-header__menu">
          <a className="btn site-header__cta site-header__cta--tablet" href={site.cta.href}>
            {site.cta.label}
          </a>
          <button
            ref={openButton}
            className="site-header__toggle"
            type="button"
            aria-label="Otwórz menu"
            aria-haspopup="dialog"
            aria-expanded={navOpen}
            aria-controls="site-nav"
            onClick={() => setNav(true)}
          >
            <MenuIcon />
          </button>
          <div
            className={navOpen ? "site-nav is-open" : "site-nav"}
            id="site-nav"
            role={navOpen ? "dialog" : undefined}
            aria-modal={navOpen ? true : undefined}
            aria-label={navOpen ? "Menu" : undefined}
          >
            <div className="site-nav__dialog">
              <button
                ref={closeButton}
                className="site-nav__close"
                type="button"
                aria-label="Zamknij menu"
                onClick={() => {
                  setNav(false);
                  openButton.current?.focus();
                }}
              >
                <CloseIcon />
              </button>
              <nav className="site-nav__content" aria-label="Nawigacja główna">
                <ul className="site-nav__list">
                  <NavLinks links={header.linksBefore} onNavigate={closeNav} />
                  <li className="site-nav__item--mega" ref={megaItem}>
                    <button
                      ref={megaToggle}
                      className="site-nav__link site-nav__mega-toggle"
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="mega-menu"
                      onClick={() => setMegaOpen((open) => !open)}
                    >
                      {dropdown.label}
                      <ChevronDownIcon />
                    </button>
                    <div className="mega" id="mega-menu">
                      <div className="mega__panel">
                        <p className="mega__title">{dropdown.label}</p>
                        <div className="mega__cols">
                          {dropdown.columns.map((column, index) => (
                            <div className="mega__col" key={column.heading}>
                              <p className="mega__heading">{column.heading}</p>
                              <DropdownList links={column.links} />
                              {index === dropdown.columns.length - 1 ? (
                                <p className="mega__all">
                                  <a className="link-arrow" href={dropdown.allLink.href}>
                                    {dropdown.allLink.label}
                                  </a>
                                </p>
                              ) : null}
                            </div>
                          ))}
                        </div>
                        <button
                          className="mega__close"
                          type="button"
                          aria-label={`Zamknij: ${dropdown.label}`}
                          onClick={() => {
                            setMegaOpen(false);
                            megaToggle.current?.focus();
                          }}
                        >
                          <CloseIcon size={20} />
                        </button>
                      </div>
                    </div>
                  </li>
                  <NavLinks links={header.linksAfter} onNavigate={closeNav} />
                </ul>
                <ul className="site-nav__list">
                  <NavLinks links={header.linksSecondary} onNavigate={closeNav} />
                </ul>
                <a className="btn site-header__cta site-header__cta--main" href={site.cta.href} onClick={closeNav}>
                  {site.cta.label}
                </a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
