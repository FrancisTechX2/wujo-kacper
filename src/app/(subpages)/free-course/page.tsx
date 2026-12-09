import type { Metadata } from "next";
import { FreeCoursePage } from "@/components/subpages/pages/FreeCoursePage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Darmowy kurs – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell variant="optin">
      <FreeCoursePage />
    </SiteShell>
  );
}
