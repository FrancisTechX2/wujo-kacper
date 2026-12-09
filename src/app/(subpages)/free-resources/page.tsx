import type { Metadata } from "next";
import { FreeResourcesPage } from "@/components/subpages/pages/FreeResourcesPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Bezpłatne materiały – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <FreeResourcesPage />
    </SiteShell>
  );
}
