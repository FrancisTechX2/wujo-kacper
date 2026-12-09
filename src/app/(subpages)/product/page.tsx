import type { Metadata } from "next";
import { ProductPage } from "@/components/subpages/pages/ProductPage";
import { SiteShell } from "@/components/subpages/SiteShell";

export const metadata: Metadata = {
  title: "Produkt – Wujo Kacper",
  description: "Krótki opis tej strony. Pokaże się w wynikach Google.",
};

export default function Page() {
  return (
    <SiteShell>
      <ProductPage />
    </SiteShell>
  );
}
