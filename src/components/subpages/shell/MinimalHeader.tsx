import { placeholder } from "@/lib/placeholder";
import Link from "next/link";

// Skip link and logo-only header for landing pages.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function MinimalHeader() {
  return (
    <>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <header className="minimal-header">
        <Link href="/" aria-label="Strona główna">
          <img width="150" height="43" alt="Wujo Kacper" src={placeholder(150, 43, "WUJO KACPER")} />
        </Link>
      </header>
    </>
  );
}
