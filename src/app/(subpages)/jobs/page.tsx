import type { Metadata } from "next";
import { JobsPage } from "@/components/subpages/pages/JobsPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Praca – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <JobsPage />
    </SiteShell>
  );
}
