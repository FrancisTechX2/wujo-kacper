import type { Metadata } from "next";
import { CookiePolicyPage } from "@/components/subpages/pages/CookiePolicyPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Polityka cookies – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <CookiePolicyPage />
    </SiteShell>
  );
}
