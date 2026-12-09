import type { Metadata } from "next";
import { ArticlePage } from "@/components/subpages/pages/ArticlePage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Przykładowy artykuł – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <ArticlePage />
    </SiteShell>
  );
}
