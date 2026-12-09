import type { Metadata } from "next";
import { Topic4Page } from "@/components/subpages/pages/Topic4Page";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Nauka bez spiny – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <Topic4Page />
    </SiteShell>
  );
}
