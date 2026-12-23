import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Site footer: product tiles, socials, link columns, legal row.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer" data-astro-cid-jo6i4kqk="">
        <div className="container site-footer__products" data-astro-cid-jo6i4kqk="">
          <ul className="products" data-astro-cid-jo6i4kqk="" aria-label="Produkty">
            <li className="products__item" data-astro-cid-jo6i4kqk="">
              <Link className="products__tile" href="/#classes" tabIndex={-1} aria-hidden="true" data-astro-cid-jo6i4kqk="">
                <img width="758" height="672" style={{ "--w": "758px" } as CSSProperties} loading="lazy" data-astro-cid-jo6i4kqk="" alt="" src={placeholder(758, 672, "Tu zdjęcie", "learn-1")} />
              </Link>
              <h3 className="products__title" data-astro-cid-jo6i4kqk="">
                <Link href="/#classes" data-astro-cid-jo6i4kqk="">
                  Lekcje
                </Link>
              </h3>
              <p className="products__blurb" data-astro-cid-jo6i4kqk="">
                Korepetycje indywidualne i grupowe. Uczymy i tłumaczymy.
              </p>
            </li>
            <li className="products__item" data-astro-cid-jo6i4kqk="">
              <Link className="products__tile" href="/product/" tabIndex={-1} aria-hidden="true" data-astro-cid-jo6i4kqk="">
                <img width="758" height="672" style={{ "--w": "758px" } as CSSProperties} loading="lazy" data-astro-cid-jo6i4kqk="" alt="" src={placeholder(758, 672, "Tu zdjęcie", "learn-2")} />
              </Link>
              <h3 className="products__title" data-astro-cid-jo6i4kqk="">
                <Link href="/product/" data-astro-cid-jo6i4kqk="">
                  Akademia
                </Link>
              </h3>
              <p className="products__blurb" data-astro-cid-jo6i4kqk="">
                Kursy i przygotowanie do egzaminów. Przygotowujemy do wyzwań.
              </p>
            </li>
            <li className="products__item" data-astro-cid-jo6i4kqk="">
              <Link className="products__tile" href="/#materials" tabIndex={-1} aria-hidden="true" data-astro-cid-jo6i4kqk="">
                <img width="758" height="672" style={{ "--w": "758px" } as CSSProperties} loading="lazy" data-astro-cid-jo6i4kqk="" alt="" src={placeholder(758, 672, "Tu zdjęcie", "learn-3")} />
              </Link>
              <h3 className="products__title" data-astro-cid-jo6i4kqk="">
                <Link href="/#materials" data-astro-cid-jo6i4kqk="">
                  Sklep
                </Link>
              </h3>
              <p className="products__blurb" data-astro-cid-jo6i4kqk="">
                E-booki, materiały i produkty edukacyjne. Dajemy narzędzia do nauki.
              </p>
            </li>
            <li className="products__item" data-astro-cid-jo6i4kqk="">
              <Link className="products__tile" href="/newsletter/" tabIndex={-1} aria-hidden="true" data-astro-cid-jo6i4kqk="">
                <img width="758" height="672" style={{ "--w": "758px" } as CSSProperties} loading="lazy" data-astro-cid-jo6i4kqk="" alt="" src={placeholder(758, 672, "Tu zdjęcie", "learn-4")} />
              </Link>
              <h3 className="products__title" data-astro-cid-jo6i4kqk="">
                <Link href="/newsletter/" data-astro-cid-jo6i4kqk="">
                  Strefa
                </Link>
              </h3>
              <p className="products__blurb" data-astro-cid-jo6i4kqk="">
                Społeczność, wyzwania i rozwój. Budujemy społeczność.
              </p>
            </li>
          </ul>
        </div>
        <div className="container site-footer__main" data-astro-cid-jo6i4kqk="">
          <hr className="site-footer__rule" data-astro-cid-jo6i4kqk="" />
          <div className="site-footer__inner" data-astro-cid-jo6i4kqk="">
            <div className="site-footer__grid" data-astro-cid-jo6i4kqk="">
              <div className="site-footer__brand" data-astro-cid-jo6i4kqk="">
                <Link className="site-footer__logo" href="/" data-astro-cid-jo6i4kqk="" aria-label="Strona główna">
                  <img width="200" height="58" loading="lazy" data-astro-cid-jo6i4kqk="" alt="Wujo Kacper" src={placeholder(200, 58, "WUJO KACPER")} />
                </Link>
                <p className="site-footer__copy" data-astro-cid-jo6i4kqk="">
                  © Wujo Kacper 2026. Wszelkie prawa zastrzeżone.
                </p>
                <ul className="site-footer__social" data-astro-cid-jo6i4kqk="" aria-label="Media społecznościowe">
                  <li data-astro-cid-jo6i4kqk="">
                    <a href="#" rel="noopener" data-astro-cid-jo6i4kqk="" aria-label="Instagram">
                      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-jo6i4kqk="">
                        <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-3.2 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" fill="currentColor" data-astro-cid-jo6i4kqk="" />
                      </svg>
                    </a>
                  </li>
                  <li data-astro-cid-jo6i4kqk="">
                    <a href="#" rel="noopener" data-astro-cid-jo6i4kqk="" aria-label="TikTok">
                      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-jo6i4kqk="">
                        <path d="M19.6 5.3a4.9 4.9 0 0 1-3.8-4.4V.5h-3.6v14.3a3 3 0 1 1-2.1-2.9V8.2a6.6 6.6 0 1 0 5.7 6.6V8.4a8.4 8.4 0 0 0 4.9 1.6V6.4a4.9 4.9 0 0 1-1.1-1.1z" fill="currentColor" data-astro-cid-jo6i4kqk="" />
                      </svg>
                    </a>
                  </li>
                  <li data-astro-cid-jo6i4kqk="">
                    <a href="#" rel="noopener" data-astro-cid-jo6i4kqk="" aria-label="Facebook">
                      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-jo6i4kqk="">
                        <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z" fill="currentColor" data-astro-cid-jo6i4kqk="" />
                      </svg>
                    </a>
                  </li>
                </ul>
              </div>
              <div className="site-footer__links" data-astro-cid-jo6i4kqk="">
                <nav className="site-footer__col" data-astro-cid-jo6i4kqk="" aria-label="Więcej">
                  <p className="site-footer__heading" data-astro-cid-jo6i4kqk="">
                    Więcej
                  </p>
                  <ul data-astro-cid-jo6i4kqk="">
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/about/" data-astro-cid-jo6i4kqk="">
                        O mnie
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/jobs/" data-astro-cid-jo6i4kqk="">
                        Praca
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/contact/" data-astro-cid-jo6i4kqk="">
                        Kontakt
                      </Link>
                    </li>
                  </ul>
                </nav>
                <nav className="site-footer__col" data-astro-cid-jo6i4kqk="" aria-label="Bezpłatne materiały">
                  <p className="site-footer__heading" data-astro-cid-jo6i4kqk="">
                    Bezpłatne materiały
                  </p>
                  <ul data-astro-cid-jo6i4kqk="">
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/newsletter/" data-astro-cid-jo6i4kqk="">
                        Newsletter
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/free-resources/" data-astro-cid-jo6i4kqk="">
                        Artykuły i poradniki
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/podcast/" data-astro-cid-jo6i4kqk="">
                        Podcast
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/videos/" data-astro-cid-jo6i4kqk="">
                        Filmy
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/book-notes/" data-astro-cid-jo6i4kqk="">
                        Notatki z&nbsp;książek
                      </Link>
                    </li>
                  </ul>
                </nav>
                <nav className="site-footer__col" data-astro-cid-jo6i4kqk="" aria-label="Produkty">
                  <p className="site-footer__heading" data-astro-cid-jo6i4kqk="">
                    Produkty
                  </p>
                  <ul data-astro-cid-jo6i4kqk="">
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/product/" data-astro-cid-jo6i4kqk="">
                        Akademia
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/newsletter/" data-astro-cid-jo6i4kqk="">
                        Strefa
                      </Link>
                    </li>
                    <li data-astro-cid-jo6i4kqk="">
                      <Link href="/free-course/" data-astro-cid-jo6i4kqk="">
                        Darmowy materiał
                      </Link>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
            <hr className="site-footer__rule site-footer__rule--lower" data-astro-cid-jo6i4kqk="" />
            <p className="site-footer__legal" data-astro-cid-jo6i4kqk="">
              <Link href="/privacy-policy/" data-astro-cid-jo6i4kqk="">
                Polityka prywatności
              </Link>
              <span className="site-footer__sep" aria-hidden="true" data-astro-cid-jo6i4kqk="">
                /
              </span>
              <Link href="/cookie-policy/" data-astro-cid-jo6i4kqk="">
                Polityka cookies
              </Link>
              <span className="site-footer__sep" aria-hidden="true" data-astro-cid-jo6i4kqk="">
                /
              </span>
              <button type="button" className="consent-link" data-consent-open="" data-astro-cid-jo6i4kqk="">
                Ustawienia cookies
              </button>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
