import type { Metadata } from "next";
import { VideoCategoryPage } from "@/components/subpages/pages/VideoCategoryPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Kategoria filmów – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <VideoCategoryPage />
    </SiteShell>
  );
}
