import type { Metadata } from "next";
import { PodcastEpisodePage } from "@/components/subpages/pages/PodcastEpisodePage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Przykładowy odcinek podcastu – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <PodcastEpisodePage />
    </SiteShell>
  );
}
