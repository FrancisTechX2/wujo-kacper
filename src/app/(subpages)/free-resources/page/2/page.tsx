import type { Metadata } from "next";
import { FreeResourcesPage2 } from "@/components/subpages/pages/FreeResourcesPage2";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Bezpłatne materiały – strona 2 – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <FreeResourcesPage2 />
    </SiteShell>
  );
}
