import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import { Behaviors } from "@/components/subpages/Behaviors";
import { NotFoundPage } from "@/components/subpages/pages/NotFoundPage";
import { SiteShell } from "@/components/subpages/SiteShell";
import "@/styles/foundation.css";
import "@/components/subpages/subpages.css";

// 404 for any unknown URL. It renders outside both root layouts, so it brings
// its own <html>, CSS and behaviour.
export const metadata: Metadata = {
  title: "Nie znaleziono strony – Wujo Kacper",
  icons: { icon: "data:," },
};

export default function GlobalNotFound() {
  return (
    <html lang="pl" className={fontVariables}>
      <body>
        <SiteShell>
          <NotFoundPage />
        </SiteShell>
        <Behaviors />
      </body>
    </html>
  );
}
