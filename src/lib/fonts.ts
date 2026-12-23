import { Besley, Inter, Source_Serif_4 } from "next/font/google";

// Three roles (see DESIGN_RULES.md): Besley for headings, Source Serif for
// reading text, Inter for buttons, menus, forms and other small interface text.
// All are free (SIL Open Font License). next/font downloads them at build time
// and serves them from this site, so no request goes to Google.
const besley = Besley({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-besley",
  display: "swap",
});

// Only 400 and 600 are loaded, so text set at 500 renders as regular.
const sourceSerif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

/** Class names that define the three font variables. Put them on <html>. */
export const fontVariables = `${besley.variable} ${sourceSerif.variable} ${inter.variable}`;
