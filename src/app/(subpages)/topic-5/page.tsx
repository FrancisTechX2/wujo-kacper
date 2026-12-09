import type { Metadata } from "next";
import { Topic5Page } from "@/components/subpages/pages/Topic5Page";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Wujo poleca – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <Topic5Page />
    </SiteShell>
  );
}
