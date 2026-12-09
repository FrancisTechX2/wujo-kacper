import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /free-resources/page/2/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function FreeResourcesPage2() {
  return (
    <>
      <main id="main">
        <section className="band band--hero newsletter-hero" data-astro-cid-bbuw4v7n="">
          <div className="newsletter-hero__inner" data-astro-cid-bbuw4v7n="">
            <div className="newsletter-hero__art" aria-hidden="true" data-astro-cid-bbuw4v7n="">
              <img width="791" height="1024" loading="eager" fetchPriority="high" data-astro-cid-bbuw4v7n="" alt="" src={placeholder(791, 1024, "Tu zdjęcie")} />
            </div>
            <div className="newsletter-hero__text" data-astro-cid-bbuw4v7n="">
              <h1 className="newsletter-hero__title" data-astro-cid-bbuw4v7n="">
                <span className="newsletter-hero__light" data-astro-cid-bbuw4v7n="">
                  Bezpłatne
                </span>
                {" "}
                <br data-astro-cid-bbuw4v7n="" />
                materiały
              </h1>
              <p className="newsletter-hero__blurb" data-astro-cid-bbuw4v7n="">
                <strong data-astro-cid-bbuw4v7n="">
                  Baza wiedzy
                </strong>
                {" – mini-lekcje, wyjaśnienia, zadania, quizy i powtórki w jednym miejscu."}
              </p>
              <form className="subscribe-form subscribe-form--pill subscribe-form--light" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
                <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                  <label className="visually-hidden" htmlFor="email-free-resources" data-astro-cid-7u2mu3qg="">
                    Adres e-mail
                  </label>
                  <input className="subscribe-form__input" id="email-free-resources" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                  <button className="subscribe-form__button" type="submit" style={{ "--chars": "9" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                    Zapisz się
                  </button>
                </div>
                <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
              </form>
              <p className="newsletter-hero__note" data-astro-cid-bbuw4v7n="">
                {"Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. "}
                <Link href="/privacy-policy/" data-astro-cid-bbuw4v7n="">
                  politykę prywatności.
                </Link>
              </p>
            </div>
          </div>
        </section>
        <section className="topics" aria-labelledby="topics-title" data-astro-cid-zomydusd="">
          <h2 className="topics__title" id="topics-title" data-astro-cid-zomydusd="">
            <span className="topics__light" data-astro-cid-zomydusd="">
              Nagłówek
            </span>
            {" sekcji "}
            <span className="circled" data-astro-cid-zomydusd="">
              tekst
            </span>
          </h2>
          <ul className="topics__grid" data-astro-cid-zomydusd="">
            <li className="topics__card topics__card--orange" data-astro-cid-zomydusd="">
              <img width="120" height="110" alt="" src={placeholder(120, 110, "Ikona")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-2/" data-astro-cid-zomydusd="">
                  Tu wpisz nagłówek sekcji
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--yellow" data-astro-cid-zomydusd="">
              <img width="110" height="110" alt="" src={placeholder(110, 110, "Ikona")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-1/" data-astro-cid-zomydusd="">
                  Nagłówek tej sekcji
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--purple" data-astro-cid-zomydusd="">
              <img width="110" height="110" alt="" src={placeholder(110, 110, "Ikona")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-3/" data-astro-cid-zomydusd="">
                  Nagłówek sekcji
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--blue" data-astro-cid-zomydusd="">
              <img width="110" height="110" alt="" src={placeholder(110, 110, "Ikona")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-4/" data-astro-cid-zomydusd="">
                  Tu wpisz nagłówek sekcji
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--purple" data-astro-cid-zomydusd="">
              <img width="111" height="110" alt="" src={placeholder(111, 110, "Ikona")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-5/" data-astro-cid-zomydusd="">
                  {"Tytuł artykułu "}
                  <br />
                  Tytuł
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--orange" data-astro-cid-zomydusd="">
              <img width="111" height="110" alt="" src={placeholder(111, 110, "Ikona")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/book-notes/" data-astro-cid-zomydusd="">
                  Notatki z książek
                </Link>
              </h3>
            </li>
          </ul>
        </section>
        <section className="articles" aria-labelledby="articles-title" data-astro-cid-zomydusd="">
          <h2 className="articles__title" id="articles-title" data-astro-cid-zomydusd="">
            Nagłówek tej sekcji
          </h2>
          <div className="articles__grid" data-astro-cid-zomydusd="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-23T14:00:23.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-20T14:00:24.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-17T15:00:56.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Tytuł wpisu albo materiału
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-03-18T11:38:50.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-11-21T13:38:09.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-04-13T11:00:25.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-03-23T13:30:36.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Tytuł wpisu albo materiału
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-02-21T10:00:52.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
          </div>
          <nav className="pagination" data-astro-cid-ohknivtf="" aria-label="Strony">
            <Link className="pagination__step pagination__step--prev" href="/free-resources/" rel="prev" data-astro-cid-ohknivtf="">
              Poprzednia strona
            </Link>
            <div className="pagination__numbers" data-astro-cid-ohknivtf="">
              <Link className="pagination__number" href="/free-resources/" data-astro-cid-ohknivtf="" aria-label="Link">
                1
              </Link>
              <span className="pagination__number is-current" aria-current="page" data-astro-cid-ohknivtf="">
                2
              </span>
              <Link className="pagination__number" href="/free-resources/" data-astro-cid-ohknivtf="" aria-label="Link">
                3
              </Link>
              <Link className="pagination__number" href="/free-resources/" data-astro-cid-ohknivtf="" aria-label="Link">
                4
              </Link>
              <span className="pagination__gap" aria-hidden="true" data-astro-cid-ohknivtf="">
                …
              </span>
              <Link className="pagination__number" href="/free-resources/" data-astro-cid-ohknivtf="" aria-label="Link">
                9
              </Link>
            </div>
            <Link className="pagination__step pagination__step--next" href="/free-resources/" rel="next" data-astro-cid-ohknivtf="">
              Następna strona
            </Link>
          </nav>
        </section>
      </main>
    </>
  );
}
