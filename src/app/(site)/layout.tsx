import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/content/site";
import "./globals.css";
import "@/styles/foundation.css";
import "@/styles/site.css";

export const metadata: Metadata = {
  title: site.metaTitle,
  description: site.metaDescription,
  // No favicon yet: an empty data URL stops browsers from requesting /favicon.ico.
  // Add one later by placing src/app/icon.png (or favicon.ico) and removing this line.
  icons: { icon: "data:," },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="pl" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
