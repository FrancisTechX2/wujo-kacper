import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /free-resources/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function FreeResourcesPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero newsletter-hero" data-astro-cid-bbuw4v7n="">
          <div className="newsletter-hero__inner" data-astro-cid-bbuw4v7n="">
            <div className="newsletter-hero__art" aria-hidden="true" data-astro-cid-bbuw4v7n="">
              <img width="791" height="1024" loading="eager" fetchPriority="high" data-astro-cid-bbuw4v7n="" alt="" src={placeholder(791, 1024, "Tu zdjęcie", "learn-1")} />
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
                {"Możesz się wypisać w każdej chwili. Zapisując się, akceptujesz "}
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
              Od czego
            </span>
            {" "}
            <span className="circled" data-astro-cid-zomydusd="">
              zacząć
            </span>
          </h2>
          <ul className="topics__grid" data-astro-cid-zomydusd="">
            <li className="topics__card topics__card--orange" data-astro-cid-zomydusd="">
              <img width="120" height="110" alt="" src={placeholder(120, 110, "Ikona", "learn-2")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-2/" data-astro-cid-zomydusd="">
                  Pogadajmy z&nbsp;Wujem
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--yellow" data-astro-cid-zomydusd="">
              <img width="110" height="110" alt="" src={placeholder(110, 110, "Ikona", "learn-3")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-1/" data-astro-cid-zomydusd="">
                  Wujo tłumaczy
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--purple" data-astro-cid-zomydusd="">
              <img width="110" height="110" alt="" src={placeholder(110, 110, "Ikona", "learn-4")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-3/" data-astro-cid-zomydusd="">
                  Misja: Egzamin
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--blue" data-astro-cid-zomydusd="">
              <img width="110" height="110" alt="" src={placeholder(110, 110, "Ikona", "learn-5")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-4/" data-astro-cid-zomydusd="">
                  Nauka bez spiny
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--purple" data-astro-cid-zomydusd="">
              <img width="111" height="110" alt="" src={placeholder(111, 110, "Ikona", "learn-6")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/topic-5/" data-astro-cid-zomydusd="">
                  Wujo poleca
                </Link>
              </h3>
            </li>
            <li className="topics__card topics__card--orange" data-astro-cid-zomydusd="">
              <img width="111" height="110" alt="" src={placeholder(111, 110, "Ikona", "learn-7")} />
              {" "}
              <h3 className="topics__card-title" data-astro-cid-zomydusd="">
                <Link href="/book-notes/" data-astro-cid-zomydusd="">
                  Notatki z&nbsp;książek
                </Link>
              </h3>
            </li>
          </ul>
        </section>
        <section className="articles" aria-labelledby="articles-title" data-astro-cid-zomydusd="">
          <h2 className="articles__title" id="articles-title" data-astro-cid-zomydusd="">
            Najczęstsze błędy
          </h2>
          <div className="articles__grid" data-astro-cid-zomydusd="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-8")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dlaczego błąd to najlepszy nauczyciel i jak z niego korzystać
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-02-05T11:14:30.000Z" data-astro-cid-jyep6blv="">
                    5 lutego 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-9")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Procenty w sklepie, czyli matematyka, która przydaje się na co dzień
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-29T11:22:13.000Z" data-astro-cid-jyep6blv="">
                    29 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju. Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-10")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Jak pomóc dziecku w lekcjach, kiedy samemu nie pamięta się szkoły
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-21T12:00:00.000Z" data-astro-cid-jyep6blv="">
                    21 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć. Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-11")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Notatki, które chce się czytać: hasła, strzałki i kolory
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-14T11:00:58.000Z" data-astro-cid-jyep6blv="">
                    14 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki. Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-12")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Równania krok po kroku: co robimy z jedną stroną, robimy z drugą
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-06T14:00:18.000Z" data-astro-cid-jyep6blv="">
                    6 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać. Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-13")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Ile się uczyć dziennie? Krótko, ale codziennie
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-03T14:00:30.000Z" data-astro-cid-jyep6blv="">
                    3 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu. Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-14")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Wypracowanie bez pustej kartki: plan w pięć minut
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-30T14:00:14.000Z" data-astro-cid-jyep6blv="">
                    30 grudnia 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka. Zadawaj pytania, nawet te, które wydają ci się oczywiste. Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-15")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Telefon a nauka: jak się nie rozpraszać, kiedy wszystko pika
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-27T14:00:20.000Z" data-astro-cid-jyep6blv="">
                    27 grudnia 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach. Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu. Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem?
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
          </div>
          <nav className="pagination" data-astro-cid-ohknivtf="" aria-label="Strony">
            <div className="pagination__numbers" data-astro-cid-ohknivtf="">
              <span className="pagination__number is-current" aria-current="page" data-astro-cid-ohknivtf="">
                1
              </span>
              <Link className="pagination__number" href="/free-resources/page/2/" data-astro-cid-ohknivtf="" aria-label="Link">
                2
              </Link>
              <Link className="pagination__number" href="/free-resources/" data-astro-cid-ohknivtf="" aria-label="Link">
                3
              </Link>
              <span className="pagination__gap" aria-hidden="true" data-astro-cid-ohknivtf="">
                …
              </span>
              <Link className="pagination__number" href="/free-resources/" data-astro-cid-ohknivtf="" aria-label="Link">
                9
              </Link>
            </div>
            <Link className="pagination__step pagination__step--next" href="/free-resources/page/2/" rel="next" data-astro-cid-ohknivtf="">
              Następna strona
            </Link>
          </nav>
        </section>
      </main>
    </>
  );
}
