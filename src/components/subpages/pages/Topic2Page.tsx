import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /topic-2/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function Topic2Page() {
  return (
    <>
      <main id="main">
        <section className="band band--hero archive-hero" data-astro-cid-a4a2g2td="">
          <div className="archive-hero__cols" data-astro-cid-a4a2g2td="">
            <div className="archive-hero__text" data-astro-cid-a4a2g2td="">
              <h1 className="archive-hero__title" data-astro-cid-a4a2g2td="">
                Pogadajmy z Wujem
              </h1>
              <p className="archive-hero__desc archive-hero__desc--medium" data-astro-cid-a4a2g2td="">
                Rozmowy o nauce, motywacji, stresie, egzaminach i codziennych problemach uczniów.
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--inline" data-astro-cid-a4a2g2td="">
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie", "podcast-1")} />
            </div>
          </div>
        </section>
        <div className="hub-intro hub-intro--tight" data-astro-cid-h6iwibqe="">
          <div className="hub-intro__main prose" data-astro-cid-h6iwibqe="">
            <h2>
              Czy oceny mówią, ile jesteś wart?
            </h2>
            {" "}
            <p>
              W tym odcinku rozmawiamy o tym, skąd bierze się stres przed sprawdzianem i co można z nim zrobić. Bez wykładów i bez straszenia, za to z konkretnymi sposobami, które możesz sprawdzić już jutro. Odpowiadam też na pytania, które najczęściej słyszę na zajęciach.
            </p>
            {" "}
            <p>
              To odcinek dla uczniów, ale też dla rodziców, którzy chcą lepiej rozumieć swoje dzieci.
            </p>
            {" "}
            <h2>
              Pogadajmy z Wujem
            </h2>
            {" "}
            <p>
              Posłuchaj w drodze do szkoły, na spacerze albo przy zmywaniu naczyń. Rozmawiamy o ocenach, o tym, co naprawdę mierzą, a czego nie mierzą wcale. Jest też trochę o motywacji, która nie spada z nieba, za to lubi się budować z małych kroków.
            </p>
            {" "}
            <p>
              Na koniec dostajesz jedno zadanie do zrobienia przed kolejnym odcinkiem. Nie musisz słuchać po kolei. Każdy odcinek to osobna rozmowa. Masz temat na kolejny odcinek? Napisz do mnie, chętnie o nim pogadamy.
            </p>
            {" "}
            <p>
              Mówimy szczerze o rzeczach, o których w szkole rzadko jest czas porozmawiać. Na przykład o tym, co zrobić, gdy nauczyciel tłumaczy za szybko, a głupio jest zapytać. Albo o tym, jak się dogadać w domu, kiedy zadanie domowe kończy się kłótnią.
            </p>
            {" "}
            <h3>
              Najnowsze odcinki
            </h3>
            {" "}
            <p>
              Bez oceniania i bez gotowych formułek, za to z humorem i konkretami. Odcinek trwa mniej więcej tyle, ile przerwa obiadowa. W tym odcinku rozmawiamy o tym, skąd bierze się stres przed sprawdzianem i co można z nim zrobić. Bez wykładów i bez straszenia, za to z konkretnymi sposobami, które możesz sprawdzić już jutro.
            </p>
            {" "}
            <p>
              Telefon w drugim pokoju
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
                    <label className="visually-hidden" htmlFor="email-hub-youtube" data-astro-cid-7u2mu3qg="">
                      Adres e-mail
                    </label>
                    <input className="subscribe-form__input" id="email-hub-youtube" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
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
        <section className="carousel carousel--giant-top" aria-labelledby="hub-videos-title" data-carousel="" data-astro-cid-oulirr76="">
          <div className="container carousel__head carousel__head--plain carousel__head--wrap-phone" data-astro-cid-oulirr76="">
            <div className="carousel__heading" data-astro-cid-oulirr76="">
              <h2 className="carousel__title carousel__title--plain" id="hub-videos-title" data-astro-cid-oulirr76="">
                Stres przed sprawdzianem: skąd się bierze i co z nim zrobić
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-2")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-01-10T14:58:19.000Z" data-astro-cid-hev3rk2g="">
                        10 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Jedno zadanie na ten tydzień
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-3")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-07-16T12:48:00.000Z" data-astro-cid-hev3rk2g="">
                        16 lipca 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Rodzic, dziecko i zadanie domowe: jak się nie pokłócić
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-4")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-03-12T12:46:00.000Z" data-astro-cid-hev3rk2g="">
                        12 marca 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Nuda na lekcji: wróg czy sygnał?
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-5")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-10-06T12:43:00.000Z" data-astro-cid-hev3rk2g="">
                        6 października 2023
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Jak wybrać szkołę średnią i nie zwariować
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-6")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-02-14T12:40:00.000Z" data-astro-cid-hev3rk2g="">
                        14 lutego 2023
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Prokrastynacja, czyli jutro też jest dzień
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-7")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2022-08-09T12:49:00.000Z" data-astro-cid-hev3rk2g="">
                        9 sierpnia 2022
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Porażka na sprawdzianie. I co dalej?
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
            Polecane odcinki
          </h2>
          <div className="hub-posts__grid" data-astro-cid-h6iwibqe="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-8")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Ile ekranu to za dużo?
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-14T11:00:58.000Z" data-astro-cid-jyep6blv="">
                    14 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Masz temat na kolejny odcinek? Napisz do mnie, chętnie o nim pogadamy. Mówimy szczerze o rzeczach, o których w szkole rzadko jest czas porozmawiać.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-9")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Nauka w grupie: kiedy pomaga, a kiedy przeszkadza
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-03-18T11:38:50.000Z" data-astro-cid-jyep6blv="">
                    18 marca 2024
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Na przykład o tym, co zrobić, gdy nauczyciel tłumaczy za szybko, a głupio jest zapytać. Albo o tym, jak się dogadać w domu, kiedy zadanie domowe kończy się kłótnią.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-10")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Jak się uczyć, kiedy w domu nikt nie może pomóc
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-04-13T11:00:25.000Z" data-astro-cid-jyep6blv="">
                    13 kwietnia 2023
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Bez oceniania i bez gotowych formułek, za to z humorem i konkretami. Odcinek trwa mniej więcej tyle, ile przerwa obiadowa. W tym odcinku rozmawiamy o tym, skąd bierze się stres przed sprawdzianem i co można z nim zrobić.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-11")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Matematyka to nie talent, to trening
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-02-21T10:00:52.000Z" data-astro-cid-jyep6blv="">
                    21 lutego 2023
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Bez wykładów i bez straszenia, za to z konkretnymi sposobami, które możesz sprawdzić już jutro. Odpowiadam też na pytania, które najczęściej słyszę na zajęciach.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-12")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Głupio zapytać? O pytaniach na lekcji
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-10-01T14:51:29.000Z" data-astro-cid-jyep6blv="">
                    1 października 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    To odcinek dla uczniów, ale też dla rodziców, którzy chcą lepiej rozumieć swoje dzieci. Posłuchaj w drodze do szkoły, na spacerze albo przy zmywaniu naczyń.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-13")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Wakacje i nauka: odpocząć czy powtarzać?
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-09-10T14:49:51.000Z" data-astro-cid-jyep6blv="">
                    10 września 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Rozmawiamy o ocenach, o tym, co naprawdę mierzą, a czego nie mierzą wcale. Jest też trochę o motywacji, która nie spada z nieba, za to lubi się budować z małych kroków.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-14")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Motywacja, która nie spada z nieba
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-08-27T14:48:13.000Z" data-astro-cid-jyep6blv="">
                    27 sierpnia 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Na koniec dostajesz jedno zadanie do zrobienia przed kolejnym odcinkiem. Nie musisz słuchać po kolei. Każdy odcinek to osobna rozmowa. Masz temat na kolejny odcinek? Napisz do mnie, chętnie o nim pogadamy.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-15")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Pierwszy dzień w nowej klasie
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-08-20T14:44:54.000Z" data-astro-cid-jyep6blv="">
                    20 sierpnia 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Mówimy szczerze o rzeczach, o których w szkole rzadko jest czas porozmawiać. Na przykład o tym, co zrobić, gdy nauczyciel tłumaczy za szybko, a głupio jest zapytać.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-16")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Ściąganie, czyli kogo tak naprawdę oszukujemy
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-07-30T14:43:23.000Z" data-astro-cid-jyep6blv="">
                    30 lipca 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Albo o tym, jak się dogadać w domu, kiedy zadanie domowe kończy się kłótnią. Bez oceniania i bez gotowych formułek, za to z humorem i konkretami.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-17")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Czy oceny mówią, ile jesteś wart?
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-05-21T14:40:26.000Z" data-astro-cid-jyep6blv="">
                    21 maja 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Odcinek trwa mniej więcej tyle, ile przerwa obiadowa. W tym odcinku rozmawiamy o tym, skąd bierze się stres przed sprawdzianem i co można z nim zrobić. Bez wykładów i bez straszenia, za to z konkretnymi sposobami, które możesz sprawdzić już jutro.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "podcast-18")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Stres przed sprawdzianem: skąd się bierze i co z nim zrobić
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2021-04-23T14:38:45.000Z" data-astro-cid-jyep6blv="">
                    23 kwietnia 2021
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Odpowiadam też na pytania, które najczęściej słyszę na zajęciach. To odcinek dla uczniów, ale też dla rodziców, którzy chcą lepiej rozumieć swoje dzieci.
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
                  Rodzic, dziecko i zadanie domowe: jak się nie pokłócić
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2019-04-16T14:35:40.000Z" data-astro-cid-jyep6blv="">
                    16 kwietnia 2019
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Posłuchaj w drodze do szkoły, na spacerze albo przy zmywaniu naczyń. Rozmawiamy o ocenach, o tym, co naprawdę mierzą, a czego nie mierzą wcale.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
