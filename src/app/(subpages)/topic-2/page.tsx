import type { Metadata } from "next";
import { Topic2Page } from "@/components/subpages/pages/Topic2Page";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Pogadajmy z Wujem – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <Topic2Page />
    </SiteShell>
  );
}
