import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { Behaviors } from "@/components/subpages/Behaviors";
import "@/styles/foundation.css";
import "@/components/subpages/subpages.css";

// Root layout for the subpages. It is separate from the homepage's (site) layout
// so subpages.css applies without Tailwind's reset.
export const metadata: Metadata = {
  // No favicon yet: an empty data URL stops browsers from requesting /favicon.ico.
  icons: { icon: "data:," },
};

export default function SubpagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl" className={fontVariables}>
      <body>
        {children}
        <Behaviors />
      </body>
    </html>
  );
}
