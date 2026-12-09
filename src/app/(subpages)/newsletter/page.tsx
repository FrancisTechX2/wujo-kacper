import type { Metadata } from "next";
import { NewsletterPage } from "@/components/subpages/pages/NewsletterPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Newsletter – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <NewsletterPage />
    </SiteShell>
  );
}
