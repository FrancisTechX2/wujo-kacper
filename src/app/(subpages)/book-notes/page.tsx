import type { Metadata } from "next";
import { BookNotesPage } from "@/components/subpages/pages/BookNotesPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Notatki z książek – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <BookNotesPage />
    </SiteShell>
  );
}
