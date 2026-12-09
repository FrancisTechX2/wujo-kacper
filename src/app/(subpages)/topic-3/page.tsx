import type { Metadata } from "next";
import { Topic3Page } from "@/components/subpages/pages/Topic3Page";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Misja: Egzamin – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <Topic3Page />
    </SiteShell>
  );
}
