import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /topic-1/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function Topic1Page() {
  return (
    <>
      <main id="main">
        <section className="band band--hero archive-hero" data-astro-cid-a4a2g2td="">
          <div className="archive-hero__cols" data-astro-cid-a4a2g2td="">
            <div className="archive-hero__text" data-astro-cid-a4a2g2td="">
              <h1 className="archive-hero__title" data-astro-cid-a4a2g2td="">
                Wujo tłumaczy
              </h1>
              <p className="archive-hero__desc archive-hero__desc--medium" data-astro-cid-a4a2g2td="">
                Krótkie materiały edukacyjne, wyjaśnienia, triki, ciekawostki i mini-lekcje. Trudne zagadnienia wytłumaczone na kilka sposobów.
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--inline" data-astro-cid-a4a2g2td="">
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie", "math-1")} />
            </div>
          </div>
        </section>
        <div className="hub-intro" data-astro-cid-h6iwibqe="">
          <div className="hub-intro__main prose" data-astro-cid-h6iwibqe="">
            <h2>
              Ułamki zwykłe w siedem minut
            </h2>
            {" "}
            <p>
              Ułamek to po prostu dzielenie: kreska ułamkowa znaczy to samo co znak dzielenia. Trzy czwarte pizzy to trzy kawałki z pizzy pokrojonej na cztery równe części.
            </p>
            {" "}
            <p>
              Żeby dodać ułamki, potrzebujemy kawałków tej samej wielkości, czyli wspólnego mianownika. Jedna druga plus jedna czwarta to dwie czwarte plus jedna czwarta, czyli trzy czwarte. Procent to ułamek o mianowniku sto i nic więcej. Dwadzieścia procent z pięćdziesięciu złotych to jedna piąta, czyli dziesięć złotych.
            </p>
            {" "}
            <p>
              W sklepie przyda się to szybciej, niż myślisz, zwłaszcza przy wyprzedażach. Równanie to waga: co robimy z jedną stroną, robimy też z drugą.
            </p>
            {" "}
            <h2>
              Dodawanie ułamków o różnych mianownikach
            </h2>
            {" "}
            <p>
              Jeśli x plus pięć równa się dwanaście, odejmujemy pięć od obu stron i zostaje x równe siedem. Zawsze możesz sprawdzić wynik, wstawiając go z powrotem do równania. Pole prostokąta to długość razy szerokość, a trójkąt to połowa takiego prostokąta.
            </p>
            {" "}
            <p>
              Dlatego we wzorze na pole trójkąta jest dzielenie przez dwa. Twierdzenie Pitagorasa działa tylko w trójkącie prostokątnym.
            </p>
            {" "}
            <p>
              Kwadrat najdłuższego boku jest równy sumie kwadratów dwóch krótszych. Trójkąt o bokach trzy, cztery i pięć to klasyk: dziewięć plus szesnaście daje dwadzieścia pięć.
            </p>
            {" "}
            <h2>
              Wujo tłumaczy
            </h2>
            {" "}
            <p>
              Kolejność działań to nie złośliwość nauczycieli, tylko umowa, dzięki której wszyscy dostają ten sam wynik. Najpierw nawiasy, potem potęgi, potem mnożenie i dzielenie, a na końcu dodawanie i odejmowanie.
            </p>
            {" "}
            <p>
              Liczby ujemne najłatwiej zrozumieć na termometrze: minus trzy to trzy kreski poniżej zera. Średnia arytmetyczna to suma wszystkich liczb podzielona przez to, ile ich jest.
            </p>
            {" "}
            <p>
              W zadaniu tekstowym zacznij od rysunku, a dopiero potem licz. Wypisz dane, zaznacz, czego szukasz, i dopiero wtedy wybierz wzór. Na końcu zapytaj siebie, czy wynik ma sens. Uczeń nie może mieć ośmiu metrów wzrostu.
            </p>
            {" "}
            <p>
              Telefon w drugim pokoju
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
                    <label className="visually-hidden" htmlFor="email-hub-productivity" data-astro-cid-7u2mu3qg="">
                      Adres e-mail
                    </label>
                    <input className="subscribe-form__input" id="email-hub-productivity" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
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
                Matematyka nie jest talentem, z którym się rodzisz. To trening, jak każdy inny.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Ułamek to po prostu dzielenie: kreska ułamkowa znaczy to samo co znak dzielenia.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Trzy czwarte pizzy to trzy kawałki z pizzy pokrojonej na cztery równe części. Żeby dodać ułamki, potrzebujemy kawałków tej samej wielkości, czyli wspólnego mianownika.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Jedna druga plus jedna czwarta to dwie czwarte plus jedna czwarta, czyli trzy czwarte. Procent to ułamek o mianowniku sto i nic więcej. Dwadzieścia procent z pięćdziesięciu złotych to jedna piąta, czyli dziesięć złotych.
              </p>
              <p data-astro-cid-h6iwibqe="">
                <a className="btn btn--primary" href="#" target="_blank" rel="noopener nofollow" data-astro-cid-h6iwibqe="">
                  Zobacz więcej
                </a>
              </p>
              <p className="hub-book__lead" data-astro-cid-h6iwibqe="">
                {"W sklepie przyda się to szybciej, niż myślisz, zwłaszcza przy wyprzedażach. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Link
                </a>
                !
              </p>
            </div>
            <div className="hub-book__art" data-astro-cid-h6iwibqe="">
              <img width="722" height="1024" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(722, 1024, "Tu zdjęcie", "math-2")} />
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-3")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-02-14T09:49:00.000Z" data-astro-cid-hev3rk2g="">
                        14 lutego 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Skąd się bierze wzór na pole trójkąta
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-4")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-02-07T09:46:00.000Z" data-astro-cid-hev3rk2g="">
                        7 lutego 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Procenty: trzy typy zadań, które musisz znać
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-5")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-01-21T10:26:04.000Z" data-astro-cid-hev3rk2g="">
                        21 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Twierdzenie Pitagorasa na prostych przykładach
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-6")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-20T14:52:00.000Z" data-astro-cid-hev3rk2g="">
                        20 grudnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Równania z jedną niewiadomą krok po kroku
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-7")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-17T14:42:00.000Z" data-astro-cid-hev3rk2g="">
                        17 grudnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Kolejność wykonywania działań, czyli umowa, a nie złośliwość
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-8")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-12T14:56:00.000Z" data-astro-cid-hev3rk2g="">
                        12 grudnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Liczby ujemne na termometrze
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-9")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-06-25T11:30:00.000Z" data-astro-cid-hev3rk2g="">
                        25 czerwca 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Proporcje i skala mapy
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-10")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-04-16T15:02:00.000Z" data-astro-cid-hev3rk2g="">
                        16 kwietnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Średnia arytmetyczna: co mówi, a czego nie mówi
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-11")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-04-12T11:24:00.000Z" data-astro-cid-hev3rk2g="">
                        12 kwietnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Potęgi bez tajemnic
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-12")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-09-29T11:40:00.000Z" data-astro-cid-hev3rk2g="">
                        29 września 2023
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Zadania tekstowe: od rysunku do wyniku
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "math-13")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-04-24T11:45:00.000Z" data-astro-cid-hev3rk2g="">
                        24 kwietnia 2023
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Ułamki zwykłe w siedem minut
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
            Krok po kroku
          </h2>
          <div className="hub-posts__grid" data-astro-cid-h6iwibqe="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-14")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dodawanie ułamków o różnych mianownikach
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-02-05T11:14:30.000Z" data-astro-cid-jyep6blv="">
                    5 lutego 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Równanie to waga: co robimy z jedną stroną, robimy też z drugą. Jeśli x plus pięć równa się dwanaście, odejmujemy pięć od obu stron i zostaje x równe siedem.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-15")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Skąd się bierze wzór na pole trójkąta
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-29T11:22:13.000Z" data-astro-cid-jyep6blv="">
                    29 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Zawsze możesz sprawdzić wynik, wstawiając go z powrotem do równania. Pole prostokąta to długość razy szerokość, a trójkąt to połowa takiego prostokąta. Dlatego we wzorze na pole trójkąta jest dzielenie przez dwa.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-16")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Procenty: trzy typy zadań, które musisz znać
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-21T12:00:00.000Z" data-astro-cid-jyep6blv="">
                    21 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Twierdzenie Pitagorasa działa tylko w trójkącie prostokątnym. Kwadrat najdłuższego boku jest równy sumie kwadratów dwóch krótszych. Trójkąt o bokach trzy, cztery i pięć to klasyk: dziewięć plus szesnaście daje dwadzieścia pięć.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-17")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Twierdzenie Pitagorasa na prostych przykładach
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-06T14:00:18.000Z" data-astro-cid-jyep6blv="">
                    6 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Kolejność działań to nie złośliwość nauczycieli, tylko umowa, dzięki której wszyscy dostają ten sam wynik. Najpierw nawiasy, potem potęgi, potem mnożenie i dzielenie, a na końcu dodawanie i odejmowanie.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-18")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Równania z jedną niewiadomą krok po kroku
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-03T14:00:30.000Z" data-astro-cid-jyep6blv="">
                    3 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Liczby ujemne najłatwiej zrozumieć na termometrze: minus trzy to trzy kreski poniżej zera. Średnia arytmetyczna to suma wszystkich liczb podzielona przez to, ile ich jest.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-19")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Kolejność wykonywania działań, czyli umowa, a nie złośliwość
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-30T14:00:14.000Z" data-astro-cid-jyep6blv="">
                    30 grudnia 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    W zadaniu tekstowym zacznij od rysunku, a dopiero potem licz. Wypisz dane, zaznacz, czego szukasz, i dopiero wtedy wybierz wzór. Na końcu zapytaj siebie, czy wynik ma sens. Uczeń nie może mieć ośmiu metrów wzrostu.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-20")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Liczby ujemne na termometrze
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-27T14:00:20.000Z" data-astro-cid-jyep6blv="">
                    27 grudnia 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Proporcja to porównanie dwóch ilorazów. Jeśli dwa zeszyty kosztują osiem złotych, cztery kosztują szesnaście. Skala mapy jeden do stu tysięcy oznacza, że centymetr na mapie to kilometr w terenie.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-21")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Proporcje i skala mapy
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-23T14:00:23.000Z" data-astro-cid-jyep6blv="">
                    23 grudnia 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Potęga to skrót od mnożenia tej samej liczby przez siebie: dwa do trzeciej to dwa razy dwa razy dwa. Pierwiastek kwadratowy pyta: jaka liczba pomnożona przez siebie da tę, którą widzę?
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-22")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Średnia arytmetyczna: co mówi, a czego nie mówi
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-20T14:00:24.000Z" data-astro-cid-jyep6blv="">
                    20 grudnia 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Matematyka nie jest talentem, z którym się rodzisz. To trening, jak każdy inny. Ułamek to po prostu dzielenie: kreska ułamkowa znaczy to samo co znak dzielenia.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-23")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Potęgi bez tajemnic
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-17T15:00:56.000Z" data-astro-cid-jyep6blv="">
                    17 grudnia 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Trzy czwarte pizzy to trzy kawałki z pizzy pokrojonej na cztery równe części. Żeby dodać ułamki, potrzebujemy kawałków tej samej wielkości, czyli wspólnego mianownika.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-24")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Zadania tekstowe: od rysunku do wyniku
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-11-21T13:38:09.000Z" data-astro-cid-jyep6blv="">
                    21 listopada 2023
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Jedna druga plus jedna czwarta to dwie czwarte plus jedna czwarta, czyli trzy czwarte. Procent to ułamek o mianowniku sto i nic więcej. Dwadzieścia procent z pięćdziesięciu złotych to jedna piąta, czyli dziesięć złotych.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "math-25")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Ułamki zwykłe w siedem minut
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2022-08-10T16:27:43.000Z" data-astro-cid-jyep6blv="">
                    10 sierpnia 2022
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    W sklepie przyda się to szybciej, niż myślisz, zwłaszcza przy wyprzedażach. Równanie to waga: co robimy z jedną stroną, robimy też z drugą.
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
