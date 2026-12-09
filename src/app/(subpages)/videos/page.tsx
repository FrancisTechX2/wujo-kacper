import type { Metadata } from "next";
import { VideosPage } from "@/components/subpages/pages/VideosPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Filmy – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <VideosPage />
    </SiteShell>
  );
}
