import type { Metadata } from "next";
import { VideoPage } from "@/components/subpages/pages/VideoPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Przykładowy film – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <VideoPage />
    </SiteShell>
  );
}
