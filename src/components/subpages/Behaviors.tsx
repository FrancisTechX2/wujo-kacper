"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { setBackgroundInert } from "@/lib/inert";

/**
 * Interactive behaviour for the subpages (menus, carousels, filters, forms, cookie
 * dialog). Each handler finds its elements through data-* hooks in the markup.
 * Listeners are tied to an AbortController so they are removed when the page
 * changes or React re-runs the effect.
 */

type Setup = (signal: AbortSignal) => void;

/** Header: mobile drawer + "Baza wiedzy" mega menu. */
const setupNav: Setup = (signal) => {
  const header = document.querySelector(".site-header");
  const nav = header?.querySelector<HTMLElement>("[data-nav]");
  const openBtn = header?.querySelector<HTMLButtonElement>("[data-nav-open]");
  const closeBtn = header?.querySelector<HTMLButtonElement>("[data-nav-close]");
  const megaToggle = header?.querySelector<HTMLButtonElement>("[data-mega-toggle]");
  const megaClose = header?.querySelector<HTMLButtonElement>("[data-mega-close]");
  const megaItem = megaToggle?.closest("li");
  const desktop = window.matchMedia("(min-width: 1281px)");
  const megaOpen = () => megaToggle?.getAttribute("aria-expanded") === "true";
  const setMega = (open: boolean) => megaToggle?.setAttribute("aria-expanded", String(open));
  const setNav = (open: boolean) => {
    if (!nav || !openBtn) return;
    setBackgroundInert(open);
    nav.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("nav-open", open);
    openBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      nav.setAttribute("role", "dialog");
      nav.setAttribute("aria-modal", "true");
      nav.setAttribute("aria-label", "Menu");
      closeBtn?.focus();
    } else {
      nav.removeAttribute("role");
      nav.removeAttribute("aria-modal");
      nav.removeAttribute("aria-label");
      setMega(false);
    }
  };
  openBtn?.addEventListener("click", () => setNav(true), { signal });
  closeBtn?.addEventListener("click", () => {
    setNav(false);
    openBtn?.focus();
  }, { signal });
  megaToggle?.addEventListener("click", () => setMega(!megaOpen()), { signal });
  megaClose?.addEventListener("click", () => {
    setMega(false);
    megaToggle?.focus();
  }, { signal });
  document.addEventListener("click", (event) => {
    if (megaOpen() && megaItem && !megaItem.contains(event.target as Node)) setMega(false);
  }, { signal });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (megaOpen()) {
      setMega(false);
      megaToggle?.focus();
    } else if (nav?.classList.contains("is-open")) {
      setNav(false);
      openBtn?.focus();
    }
  }, { signal });
  desktop.addEventListener("change", () => setNav(false), { signal });
  signal.addEventListener("abort", () => {
    document.documentElement.classList.remove("nav-open");
    setBackgroundInert(false);
  });
};

/** Carousels: prev/next snap to the neighbouring card, lined up with the page's left margin. */
const setupCarousels: Setup = (signal) => {
  document.querySelectorAll<HTMLElement>("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector<HTMLElement>("[data-track]");
    if (!track) return;
    const positions = () => {
      const max = track.scrollWidth - track.clientWidth;
      const items = Array.from(track.children);
      const first = items[0]?.getBoundingClientRect().left ?? 0;
      return items.map((item) => Math.min(max, item.getBoundingClientRect().left - first));
    };
    const nearest = (list: number[]) =>
      list.reduce((best, p, i) => (Math.abs(p - track.scrollLeft) < Math.abs(list[best] - track.scrollLeft) ? i : best), 0);
    const step = (dir: number) => {
      const list = positions();
      if (!list.length) return;
      const next = Math.min(list.length - 1, Math.max(0, nearest(list) + dir));
      track.scrollTo({ left: list[next], behavior: "smooth" });
    };
    const prev = carousel.querySelector("[data-prev]");
    const next = carousel.querySelector("[data-next]");
    // The arrow that has nowhere to go looks and reads as unavailable.
    const updateEnds = () => {
      prev?.setAttribute("aria-disabled", String(track.scrollLeft <= 1));
      next?.setAttribute("aria-disabled", String(track.scrollLeft >= track.scrollWidth - track.clientWidth - 1));
    };
    prev?.addEventListener("click", () => step(-1), { signal });
    next?.addEventListener("click", () => step(1), { signal });
    track.addEventListener("scroll", updateEnds, { signal, passive: true });
    window.addEventListener("resize", updateEnds, { signal });
    updateEnds();
  });
};

/** Filter chips (Book Notes): show only items whose data-filter includes the chip value. */
const setupFilters: Setup = (signal) => {
  document.querySelectorAll<HTMLElement>("[data-filter-for]").forEach((bar) => {
    const target = document.getElementById(bar.dataset.filterFor ?? "");
    if (!target) return;
    const buttons = Array.from(bar.querySelectorAll<HTMLButtonElement>("button"));
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.value ?? "";
        buttons.forEach((b) => {
          b.classList.toggle("is-active", b === button);
          b.setAttribute("aria-pressed", String(b === button));
        });
        target.querySelectorAll<HTMLElement>("[data-filter]").forEach((item) => {
          item.hidden = value !== "" && !(item.dataset.filter ?? "").split(" ").includes(value);
        });
      }, { signal });
    });
  });
};

/** Newsletter archive: year dropdown that swaps the visible issue list. */
const setupIssues: Setup = (signal) => {
  document.querySelectorAll<HTMLElement>("[data-issues]").forEach((root) => {
    const toggle = root.querySelector<HTMLButtonElement>("[data-toggle]");
    const menu = root.querySelector<HTMLElement>("[data-menu]");
    const current = root.querySelector<HTMLElement>("[data-current]");
    if (!toggle || !menu || !current) return;
    const setOpen = (open: boolean) => {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(menu.hidden), { signal });
    document.addEventListener("click", (event) => {
      if (!menu.hidden && !(event.target as Element).closest("[data-year-select]")) setOpen(false);
    }, { signal });
    root.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        setOpen(false);
        toggle.focus();
      }
    }, { signal });
    menu.querySelectorAll<HTMLElement>("[data-year]").forEach((option) => {
      option.addEventListener("click", () => {
        const year = option.dataset.year ?? "";
        root.querySelectorAll<HTMLElement>("[data-list]").forEach((list) => (list.hidden = list.dataset.list !== year));
        menu.querySelectorAll("[data-year]").forEach((o) => o.classList.toggle("is-active", o === option));
        current.textContent = year;
        setOpen(false);
        toggle.focus();
      }, { signal });
    });
  });
};

/** Podcast archive: season chips plus "load more" paging. */
const setupEpisodes: Setup = (signal) => {
  document.querySelectorAll<HTMLElement>("[data-episodes]").forEach((root) => {
    const perPage = Number(root.dataset.perPage) || 12;
    const items = Array.from(root.querySelectorAll<HTMLElement>(".episodes__grid > li"));
    const chips = Array.from(root.querySelectorAll<HTMLElement>("[data-season]:not(li)"));
    const more = root.querySelector<HTMLElement>("[data-more]");
    let season = "";
    let shown = perPage;
    const render = () => {
      const matching = items.filter((item) => season === "" || item.dataset.season === season);
      items.forEach((item) => (item.hidden = true));
      matching.slice(0, shown).forEach((item) => (item.hidden = false));
      if (more?.parentElement) more.parentElement.hidden = matching.length <= shown;
    };
    chips.forEach((chip) =>
      chip.addEventListener("click", () => {
        season = chip.dataset.season ?? "";
        shown = perPage;
        chips.forEach((c) => {
          c.classList.toggle("is-active", c === chip);
          c.setAttribute("aria-pressed", String(c === chip));
        });
        render();
      }, { signal }),
    );
    more?.addEventListener("click", () => {
      shown += perPage;
      render();
    }, { signal });
  });
};

/**
 * Forms: the source posts to its own /api/subscribe/ and /api/contact/ behind
 * Cloudflare Turnstile, which a local clone cannot reach. Submitting validates
 * the fields and explains that instead of sending anything.
 */
const setupForms: Setup = (signal) => {
  const forms: [string, string][] = [
    ["form[data-subscribe]", ".subscribe-form__status"],
    ["form[data-contact]", ".contact-form__status"],
  ];
  for (const [selector, statusSelector] of forms) {
    document.querySelectorAll<HTMLFormElement>(selector).forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const status = form.querySelector(statusSelector);
        if (status) status.textContent = "Dzięki! Formularz nie jest jeszcze podłączony.";
      }, { signal });
    });
  }
};

const CONSENT_KEY = "site-consent";

/** Footer "Cookie Settings": opens the preferences dialog. Choices stay in localStorage (no trackers load). */
const setupConsent: Setup = (signal) => {
  const box = document.getElementById("consent-box") as HTMLDialogElement | null;
  if (!box) return;
  const switches = Array.from(box.querySelectorAll<HTMLInputElement>("[data-kind]"));
  const read = (): Record<string, boolean> => {
    try {
      return JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "{}");
    } catch {
      return {};
    }
  };
  const open = () => {
    const now = read();
    switches.forEach((s) => (s.checked = !!now[s.dataset.kind ?? ""]));
    box.showModal();
  };
  const choose = (next: Record<string, boolean>) => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    if (box.open) box.close();
  };
  document.addEventListener("click", (event) => {
    const el = (event.target as Element).closest?.("[data-consent],[data-consent-open]");
    if (!el) return;
    if (el.hasAttribute("data-consent-open")) {
      event.preventDefault();
      open();
      return;
    }
    const what = el.getAttribute("data-consent");
    if (what === "customize") open();
    else if (what === "accept") choose({ f: true, a: true, m: true });
    else if (what === "reject") choose({ f: false, a: false, m: false });
    else if (what === "save") choose(Object.fromEntries(switches.map((s) => [s.dataset.kind ?? "", s.checked])));
  }, { signal });
  box.addEventListener("click", (event) => {
    if (event.target === box) box.close();
  }, { signal });
};

const setups = [setupNav, setupCarousels, setupFilters, setupIssues, setupEpisodes, setupForms, setupConsent];

export function Behaviors() {
  const pathname = usePathname();
  useEffect(() => {
    const controller = new AbortController();
    setups.forEach((setup) => setup(controller.signal));
    return () => controller.abort();
  }, [pathname]);
  return null;
}
