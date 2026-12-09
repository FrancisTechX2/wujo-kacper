import type { Metadata } from "next";
import { NewsletterIssuePage } from "@/components/subpages/pages/NewsletterIssuePage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Przykładowe wydanie newslettera – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <NewsletterIssuePage />
    </SiteShell>
  );
}
