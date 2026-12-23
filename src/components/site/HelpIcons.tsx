import type { ReactNode } from "react";
import type { HelpCard } from "@/content/site";

/**
 * Hand-drawn icons for the service cards, one per card colour. The single shape
 * with class="icon-highlight" is painted in the card's accent colour by CSS.
 */
const drawings: Record<NonNullable<HelpCard["tone"]>, ReactNode> = {
  // Lekcje: an open book with a question on the page.
  orange: (
    <>
      <path className="icon-highlight" d="M60 29c12-10 30-13 49-11v68c-19-2-37 1-49 11Z" />
      <path d="M60 29C48 19 30 16 11 18v68c19-2 37 1 49 11" />
      <path d="M60 29v68M24 37c8 0 15 1 22 4M24 52c8 0 15 1 22 4M24 67c6 0 11 1 15 2" />
      <path d="M76 45c0-11 17-11 17 0 0 8-8 8-8 16M85 72v.5" />
    </>
  ),
  // Akademia: a rosette for a passed exam.
  purple: (
    <>
      <path d="m42 65-10 36 15-7 9 13 6-32M78 65l10 36-15-7-9 13-4-26" />
      <circle className="icon-highlight" cx="60" cy="41" r="34" />
      <path d="m45 42 11 11 20-23" />
    </>
  ),
  // Sklep: a paper bag with a smile.
  yellow: (
    <>
      <path className="icon-highlight" d="M25 37h70l7 65H18Z" />
      <path d="M42 50V29c0-26 36-26 36 0v21M45 71c7 11 23 11 30 0" />
    </>
  ),
  // Strefa: two people talking.
  blue: (
    <>
      <path d="M90 41h14c6 0 9 3 9 9v26c0 6-3 9-9 9h-5v14L84 85H61c-6 0-9-3-9-9v-3" />
      <path
        className="icon-highlight"
        d="M16 15h56c6 0 9 3 9 9v27c0 6-3 9-9 9H39L23 75V60h-7c-6 0-9-3-9-9V24c0-6 3-9 9-9Z"
      />
      <path d="M27 38v.5M44 38v.5M61 38v.5" strokeWidth="6" />
    </>
  ),
};

/** Where each drawing starts, so its left edge lines up with the card's text. */
const left = { orange: 9.5, purple: 24.5, yellow: 16.5, blue: 5.5 };

export function HelpIcon({ tone }: { tone: NonNullable<HelpCard["tone"]> }) {
  return (
    <svg
      className="help__icon"
      aria-hidden
      focusable="false"
      width="120"
      height="110"
      viewBox={`${left[tone]} 0 120 110`}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[tone]}
    </svg>
  );
}
