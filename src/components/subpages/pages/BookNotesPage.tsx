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
                Notatki z&nbsp;książek
              </h1>
              <p className="archive-hero__desc archive-hero__desc--medium" data-astro-cid-a4a2g2td="">
                Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--block" data-astro-cid-a4a2g2td="">
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie", "book-1")} />
            </div>
          </div>
        </section>
        <section className="books" aria-labelledby="books-title" data-astro-cid-sjktnxav="">
          <h2 className="books__title" id="books-title" data-astro-cid-sjktnxav="">
            Wszystkie notatki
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
                  <img width="360" height="542" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 542, "Tu zdjęcie", "book-2")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Nowa psychologia sukcesu – Carol S. Dweck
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
                  <img width="360" height="543" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 543, "Tu zdjęcie", "book-3")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Jak mówić, żeby dzieci nas słuchały – Adele Faber, Elaine Mazlish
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
                  <img width="360" height="556" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 556, "Tu zdjęcie", "book-4")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Siła nawyku – Charles Duhigg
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
                  <img width="360" height="550" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 550, "Tu zdjęcie", "book-5")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Mały Książę – Antoine de Saint-Exupéry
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
                  <img width="360" height="360" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 360, "Tu zdjęcie", "book-6")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Hobbit, czyli tam i z powrotem – J.R.R. Tolkien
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
                  <img width="360" height="577" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 577, "Tu zdjęcie", "book-7")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Mózg na detoksie – Anders Hansen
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
                  <img width="360" height="556" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 556, "Tu zdjęcie", "book-8")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Dzieci z Bullerbyn – Astrid Lindgren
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
                  <img width="360" height="575" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 575, "Tu zdjęcie", "book-9")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Ania z Zielonego Wzgórza – Lucy Maud Montgomery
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
                  <img width="360" height="544" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 544, "Tu zdjęcie", "book-10")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Pułapki myślenia – Daniel Kahneman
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
                  <img width="360" height="561" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 561, "Tu zdjęcie", "book-11")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Atomowe nawyki – James Clear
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
                  <img width="360" height="546" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 546, "Tu zdjęcie", "book-12")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Nowa psychologia sukcesu – Carol S. Dweck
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
                  <img width="360" height="539" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 539, "Tu zdjęcie", "book-13")} />
                </div>
                <div className="book-card__body" data-astro-cid-6d63ocnr="">
                  <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                    <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                      Jak mówić, żeby dzieci nas słuchały – Adele Faber, Elaine Mazlish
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
