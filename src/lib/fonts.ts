import { Inter, Nunito_Sans } from "next/font/google";

// Brand fonts from the brief: Nunito Sans for headings, Inter for body text.
// Both are free (SIL Open Font License). next/font downloads them at build time
// and serves them from this site, so no request goes to Google.
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

// Only the ExtraBold (800) weight is loaded, as the brief asks, so every
// heading renders ExtraBold whatever weight its CSS rule requests.
const nunitoSans = Nunito_Sans({
  subsets: ["latin", "latin-ext"],
  weight: "800",
  variable: "--font-nunito-sans",
  display: "swap",
});

/** Class names that define --font-inter and --font-nunito-sans. Put them on <html>. */
export const fontVariables = `${inter.variable} ${nunitoSans.variable}`;
