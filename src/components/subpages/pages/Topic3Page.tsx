import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /topic-3/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function Topic3Page() {
  return (
    <>
      <main id="main">
        <section className="band band--hero archive-hero" data-astro-cid-a4a2g2td="">
          <div className="archive-hero__cols" data-astro-cid-a4a2g2td="">
            <div className="archive-hero__text" data-astro-cid-a4a2g2td="">
              <h1 className="archive-hero__title" data-astro-cid-a4a2g2td="">
                Misja: Egzamin
              </h1>
              <p className="archive-hero__desc archive-hero__desc--medium" data-astro-cid-a4a2g2td="">
                Zadania, quizy, powtórki, plany nauki i praktyczne wskazówki. Przygotowanie do egzaminów bez niepotrzebnej presji.
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--inline" data-astro-cid-a4a2g2td="">
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie", "exam-1")} />
            </div>
          </div>
        </section>
        <div className="hub-intro" data-astro-cid-h6iwibqe="">
          <div className="hub-intro__main prose" data-astro-cid-h6iwibqe="">
            <h2>
              Egzamin ósmoklasisty: co warto wiedzieć na start
            </h2>
            {" "}
            <p>
              Egzamin ósmoklasisty sprawdza trzy przedmioty: język polski, matematykę i język obcy. Najwięcej punktów ucieka nie przez brak wiedzy, ale przez nieuważne czytanie poleceń.
            </p>
            {" "}
            <p>
              Zanim zaczniesz liczyć, podkreśl, o co dokładnie pytają. W zadaniach otwartych liczy się tok rozumowania, więc zapisuj obliczenia, a nie tylko wynik. Arkusze z poprzednich lat to najlepszy trening, bo pokazują, jak naprawdę wyglądają zadania.
            </p>
            {" "}
            <p>
              Rozwiązuj je z zegarkiem w ręku, żeby oswoić się z czasem. Zrób plan: jeden dział na tydzień i jeden pełny arkusz na koniec miesiąca.
            </p>
            {" "}
            <p>
              Telefon w drugim pokoju
            </p>
            {" "}
            <h2>
              Misja: Egzamin
            </h2>
            {" "}
            <p>
              Zadania, w których się pomyliłeś, zapisuj w osobnym zeszycie błędów. Przed samym egzaminem nie zaczynaj nowych tematów, tylko utrwalaj to, co już umiesz. Wyśpij się, zjedz śniadanie i weź dwa długopisy, bo jeden lubi się kończyć w najgorszym momencie.
            </p>
            {" "}
            <p>
              Stres przed egzaminem jest normalny. Oznacza tylko tyle, że ci zależy. Jeśli utkniesz na zadaniu, przejdź dalej i wróć do niego na końcu.
            </p>
            {" "}
            <p>
              Wypracowanie zacznij od planu: teza, dwa argumenty, przykłady i zakończenie. Plan zajmuje pięć minut, a oszczędza dwadzieścia minut skreślania.
            </p>
            {" "}
            <h3>
              Co jest na egzaminie
            </h3>
            {" "}
            <p>
              Na lekturach warto znać nie tylko fabułę, ale też bohaterów i problemy, o których mówią. W języku obcym najczęściej pomaga codzienne osłuchanie: piosenka, krótki film, kilka nowych słówek. Zostaw sobie na końcu kilka minut na sprawdzenie odpowiedzi.
            </p>
            {" "}
            <p>
              Dwadzieścia pięć minut nauki, pięć minut przerwy
            </p>
          </div>
          <div className="hub-intro__side" data-astro-cid-h6iwibqe="">
            <div className="hub-intro__sticky" data-astro-cid-h6iwibqe="">
              <aside className="subscribe-card" data-astro-cid-ang57ost="">
                <p className="subscribe-card__title life-notes-plane" data-astro-cid-ang57ost="">
                  <span className="subscribe-card__sub" data-astro-cid-ang57ost="">
                    Zapisz się na
                  </span>
                  <span className="subscribe-card__name" data-astro-cid-ang57ost="">
                    newsletter
                  </span>
                </p>
                <p className="subscribe-card__blurb" data-astro-cid-ang57ost="">
                  Krótkie wyjaśnienia, triki, ciekawostki i mini-lekcje, prosto na maila. Nauka bez spiny.
                </p>
                <form className="subscribe-form subscribe-form--stacked subscribe-form--light" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
                  <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                    <label className="visually-hidden" htmlFor="email-hub-studying" data-astro-cid-7u2mu3qg="">
                      Adres e-mail
                    </label>
                    <input className="subscribe-form__input" id="email-hub-studying" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                    <button className="subscribe-form__button" type="submit" style={{ "--chars": "9" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                      Zapisz się
                    </button>
                  </div>
                  <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
                </form>
                <p className="subscribe-card__note" data-astro-cid-ang57ost="">
                  {"Możesz się wypisać w każdej chwili. Zapisując się, akceptujesz "}
                  <Link href="/privacy-policy/" data-astro-cid-ang57ost="">
                    politykę prywatności
                  </Link>
                  .
                </p>
              </aside>
            </div>
          </div>
        </div>
        <section className="band band--hero hub-book" aria-labelledby="hub-book-title" data-astro-cid-h6iwibqe="">
          <div className="hub-book__cols" data-astro-cid-h6iwibqe="">
            <div className="hub-book__text" data-astro-cid-h6iwibqe="">
              <h2 className="hub-book__title" id="hub-book-title" data-astro-cid-h6iwibqe="">
                Polecana lektura
              </h2>
              <p className="hub-book__lead" data-astro-cid-h6iwibqe="">
                Zanim zaczniesz liczyć, podkreśl, o co dokładnie pytają. W zadaniach otwartych liczy się tok rozumowania, więc zapisuj obliczenia, a nie tylko wynik.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Arkusze z poprzednich lat to najlepszy trening, bo pokazują, jak naprawdę wyglądają zadania.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Rozwiązuj je z zegarkiem w ręku, żeby oswoić się z czasem. Zrób plan: jeden dział na tydzień i jeden pełny arkusz na koniec miesiąca.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Zadania, w których się pomyliłeś, zapisuj w osobnym zeszycie błędów. Przed samym egzaminem nie zaczynaj nowych tematów, tylko utrwalaj to, co już umiesz. Wyśpij się, zjedz śniadanie i weź dwa długopisy, bo jeden lubi się kończyć w najgorszym momencie.
              </p>
              <p data-astro-cid-h6iwibqe="">
                <a className="btn btn--primary" href="#" target="_blank" rel="noopener nofollow" data-astro-cid-h6iwibqe="">
                  Zobacz więcej
                </a>
              </p>
            </div>
            <div className="hub-book__art" data-astro-cid-h6iwibqe="">
              <img width="722" height="1024" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(722, 1024, "Tu zdjęcie", "exam-2")} />
            </div>
          </div>
        </section>
        <section className="carousel carousel--giant-top" aria-labelledby="hub-videos-title" data-carousel="" data-astro-cid-oulirr76="">
          <div className="container carousel__head carousel__head--plain carousel__head--wrap-phone" data-astro-cid-oulirr76="">
            <div className="carousel__heading" data-astro-cid-oulirr76="">
              <h2 className="carousel__title carousel__title--plain" id="hub-videos-title" data-astro-cid-oulirr76="">
                Najnowsze wpisy
              </h2>
              <p className="carousel__link" data-astro-cid-oulirr76="">
                <Link href="/videos/" data-astro-cid-oulirr76="">
                  Wszystkie filmy
                </Link>
              </p>
            </div>
            <div className="carousel__controls" data-astro-cid-oulirr76="">
              <button type="button" className="carousel__btn carousel__btn--prev" data-prev="" data-astro-cid-oulirr76="" aria-label="Poprzednie" />
              <button type="button" className="carousel__btn" data-next="" data-astro-cid-oulirr76="" aria-label="Następne" />
            </div>
          </div>
          <div className="carousel__viewport" data-astro-cid-oulirr76="">
            <ul className="carousel__track" data-track="" data-astro-cid-oulirr76="">
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-3")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-02-14T09:49:00.000Z" data-astro-cid-hev3rk2g="">
                        14 lutego 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Jak pracować z arkuszami z poprzednich lat
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-4")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-02-07T09:46:00.000Z" data-astro-cid-hev3rk2g="">
                        7 lutego 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Zeszyt błędów, czyli najcenniejszy zeszyt przed egzaminem
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-5")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-01-21T10:26:04.000Z" data-astro-cid-hev3rk2g="">
                        21 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Plan nauki na ostatni miesiąc przed egzaminem
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-6")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-20T14:52:00.000Z" data-astro-cid-hev3rk2g="">
                        20 grudnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Wypracowanie na egzaminie: teza, argumenty, zakończenie
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-7")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-17T14:42:00.000Z" data-astro-cid-hev3rk2g="">
                        17 grudnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Zadania otwarte z matematyki: jak zapisywać rozwiązanie
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-8")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-12T14:56:00.000Z" data-astro-cid-hev3rk2g="">
                        12 grudnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Lektury obowiązkowe: jak je powtórzyć z głową
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-9")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-06-25T11:30:00.000Z" data-astro-cid-hev3rk2g="">
                        25 czerwca 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dzień egzaminu: co spakować i jak się nie stresować
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-10")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-04-16T15:02:00.000Z" data-astro-cid-hev3rk2g="">
                        16 kwietnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Ile czasu na które zadanie? Jak rozplanować arkusz
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-11")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-04-12T11:24:00.000Z" data-astro-cid-hev3rk2g="">
                        12 kwietnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Język obcy codziennie: dziesięć minut, które robią różnicę
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-12")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-09-29T11:40:00.000Z" data-astro-cid-hev3rk2g="">
                        29 września 2023
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Egzamin ósmoklasisty: co warto wiedzieć na start
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
              <li data-astro-cid-h6iwibqe="">
                <article className="media-card" data-astro-cid-hev3rk2g="">
                  <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "exam-13")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-04-24T11:45:00.000Z" data-astro-cid-hev3rk2g="">
                        24 kwietnia 2023
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Jak pracować z arkuszami z poprzednich lat
                      </Link>
                    </h3>
                    <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                      Zobacz
                    </Link>
                  </div>
                </article>
              </li>
            </ul>
          </div>
        </section>
        <section className="hub-posts" aria-labelledby="hub-posts-title" data-astro-cid-h6iwibqe="">
          <h2 className="hub-posts__title" id="hub-posts-title" data-astro-cid-h6iwibqe="">
            Plan na ostatni miesiąc
          </h2>
          <div className="hub-posts__grid" data-astro-cid-h6iwibqe="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-14")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Zeszyt błędów, czyli najcenniejszy zeszyt przed egzaminem
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2022-09-14T16:31:51.000Z" data-astro-cid-jyep6blv="">
                    14 września 2022
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Stres przed egzaminem jest normalny. Oznacza tylko tyle, że ci zależy. Jeśli utkniesz na zadaniu, przejdź dalej i wróć do niego na końcu.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-15")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Plan nauki na ostatni miesiąc przed egzaminem
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-10-15T16:30:19.000Z" data-astro-cid-jyep6blv="">
                    15 października 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Wypracowanie zacznij od planu: teza, dwa argumenty, przykłady i zakończenie. Plan zajmuje pięć minut, a oszczędza dwadzieścia minut skreślania.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-16")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Misja: Egzamin
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-09-17T16:28:37.000Z" data-astro-cid-jyep6blv="">
                    17 września 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Na lekturach warto znać nie tylko fabułę, ale też bohaterów i problemy, o których mówią. W języku obcym najczęściej pomaga codzienne osłuchanie: piosenka, krótki film, kilka nowych słówek.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-17")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Co jest na egzaminie
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-09-03T16:27:16.000Z" data-astro-cid-jyep6blv="">
                    3 września 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Zostaw sobie na końcu kilka minut na sprawdzenie odpowiedzi. Przygotowanie zaczyna się dużo wcześniej niż w maju, ale nigdy nie jest za późno, żeby zacząć.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-18")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Wypracowanie na egzaminie: teza, argumenty, zakończenie
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-04-16T16:26:12.000Z" data-astro-cid-jyep6blv="">
                    16 kwietnia 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Nie chodzi o to, żeby się bać egzaminu, tylko żeby wiedzieć, czego się po nim spodziewać. Egzamin ósmoklasisty sprawdza trzy przedmioty: język polski, matematykę i język obcy.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-19")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Czytaj polecenia, nie trać punktów
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-04-07T15:58:31.000Z" data-astro-cid-jyep6blv="">
                    7 kwietnia 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Zanim zaczniesz liczyć, podkreśl, o co dokładnie pytają. W zadaniach otwartych liczy się tok rozumowania, więc zapisuj obliczenia, a nie tylko wynik.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-20")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Zadania otwarte z matematyki: jak zapisywać rozwiązanie
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-02-26T15:56:01.000Z" data-astro-cid-jyep6blv="">
                    26 lutego 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Arkusze z poprzednich lat to najlepszy trening, bo pokazują, jak naprawdę wyglądają zadania. Rozwiązuj je z zegarkiem w ręku, żeby oswoić się z czasem.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "exam-21")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Lektury obowiązkowe: jak je powtórzyć z głową
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-02-22T12:06:04.000Z" data-astro-cid-jyep6blv="">
                    22 lutego 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Zrób plan: jeden dział na tydzień i jeden pełny arkusz na koniec miesiąca. Zadania, w których się pomyliłeś, zapisuj w osobnym zeszycie błędów.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dzień egzaminu: co spakować i jak się nie stresować
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2020-03-30T15:54:50.000Z" data-astro-cid-jyep6blv="">
                    30 marca 2020
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Przed samym egzaminem nie zaczynaj nowych tematów, tylko utrwalaj to, co już umiesz. Wyśpij się, zjedz śniadanie i weź dwa długopisy, bo jeden lubi się kończyć w najgorszym momencie.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Ile czasu na które zadanie? Jak rozplanować arkusz
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2020-03-20T15:53:51.000Z" data-astro-cid-jyep6blv="">
                    20 marca 2020
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Stres przed egzaminem jest normalny. Oznacza tylko tyle, że ci zależy. Jeśli utkniesz na zadaniu, przejdź dalej i wróć do niego na końcu. Wypracowanie zacznij od planu: teza, dwa argumenty, przykłady i zakończenie.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Język obcy codziennie: dziesięć minut, które robią różnicę
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2020-02-20T15:52:36.000Z" data-astro-cid-jyep6blv="">
                    20 lutego 2020
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Plan zajmuje pięć minut, a oszczędza dwadzieścia minut skreślania. Na lekturach warto znać nie tylko fabułę, ale też bohaterów i problemy, o których mówią.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Codzienne osłuchanie z językiem
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2020-02-18T15:51:03.000Z" data-astro-cid-jyep6blv="">
                    18 lutego 2020
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Zostaw sobie na końcu kilka minut na sprawdzenie odpowiedzi. Przygotowanie zaczyna się dużo wcześniej niż w maju, ale nigdy nie jest za późno, żeby zacząć.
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
              <a className="pagination__number" href="#" data-astro-cid-ohknivtf="" aria-label="Link">
                2
              </a>
            </div>
            <a className="pagination__step pagination__step--next" href="#" rel="next" data-astro-cid-ohknivtf="">
              Następna strona
            </a>
          </nav>
        </section>
      </main>
    </>
  );
}
