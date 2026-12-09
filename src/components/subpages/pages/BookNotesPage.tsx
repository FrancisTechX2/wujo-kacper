import { placeholder } from "@/lib/placeholder";
import Link from "next/link";

// Page content for /book-notes/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function BookNotesPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero archive-hero" data-astro-cid-a4a2g2td="">
          <div className="archive-hero__cols" data-astro-cid-a4a2g2td="">
            <div className="archive-hero__text" data-astro-cid-a4a2g2td="">
              <h1 className="archive-hero__title" data-astro-cid-a4a2g2td="">
                Notatki z książek
              </h1>
              <p className="archive-hero__desc archive-hero__desc--medium" data-astro-cid-a4a2g2td="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--block" data-astro-cid-a4a2g2td="">
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie")} />
            </div>
          </div>
        </section>
        <section className="books" aria-labelledby="books-title" data-astro-cid-sjktnxav="">
          <h2 className="books__title" id="books-title" data-astro-cid-sjktnxav="">
            Tytuł artykułu
          </h2>
          <div className="books__filter" data-astro-cid-sjktnxav="">
            <div className="filter-chips" role="group" data-filter-for="book-grid" data-astro-cid-e7c7q4v4="" aria-label="Link">
              <button type="button" className="is-active" aria-pressed="true" data-value="" data-astro-cid-e7c7q4v4="">
                Wszystkie
              </button>
              <button type="button" aria-pressed="false" data-value="biography" data-astro-cid-e7c7q4v4="">
                Sprawdź
              </button>
              <button type="button" aria-pressed="false" data-value="business" data-astro-cid-e7c7q4v4="">
                Nauka bez spiny
              </button>
              <button type="button" aria-pressed="false" data-value="creativity" data-astro-cid-e7c7q4v4="">
                Czytaj dalej
              </button>
              <button type="button" aria-pressed="false" data-value="life" data-astro-cid-e7c7q4v4="">
                Link
              </button>
              <button type="button" aria-pressed="false" data-value="productivity" data-astro-cid-e7c7q4v4="">
                Wujo tłumaczy
              </button>
            </div>
          </div>
          <ul className="books__grid" id="book-grid" data-astro-cid-sjktnxav="">
            <li data-filter="life" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="542" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 542, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="productivity" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="543" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 543, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="life" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="556" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 556, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="life" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="550" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 550, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="creativity" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="360" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 360, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="business" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="577" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 577, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="business" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="556" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 556, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="productivity" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="575" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 575, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="business" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="544" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 544, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="life" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="561" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 561, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="business" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="546" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 546, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
            <li data-filter="biography" data-astro-cid-sjktnxav="">
              <article className="book-card book-card--archive" data-astro-cid-6d63ocnr="">
                <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                  <img width="360" height="539" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 539, "Tu zdjęcie")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                    Czytaj więcej
                  </span>
                </div>
              </article>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
