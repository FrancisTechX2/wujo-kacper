import type { Metadata } from "next";
import { PrivacyPolicyPage } from "@/components/subpages/pages/PrivacyPolicyPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Polityka prywatności – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <PrivacyPolicyPage />
    </SiteShell>
  );
}
