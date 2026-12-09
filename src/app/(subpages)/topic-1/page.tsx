import type { Metadata } from "next";
import { Topic1Page } from "@/components/subpages/pages/Topic1Page";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Wujo tłumaczy – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <Topic1Page />
    </SiteShell>
  );
}
