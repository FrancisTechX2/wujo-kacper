import type { Metadata } from "next";
import { BookNotePage } from "@/components/subpages/pages/BookNotePage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Przykładowa notatka z książki – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <BookNotePage />
    </SiteShell>
  );
}
