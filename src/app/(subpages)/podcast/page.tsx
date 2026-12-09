import type { Metadata } from "next";
import { PodcastPage } from "@/components/subpages/pages/PodcastPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Podcast – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <PodcastPage />
    </SiteShell>
  );
}
