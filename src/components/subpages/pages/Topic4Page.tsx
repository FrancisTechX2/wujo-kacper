import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /topic-4/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function Topic4Page() {
  return (
    <>
      <main id="main">
        <section className="band band--hero archive-hero" data-astro-cid-a4a2g2td="">
          <div className="archive-hero__cols" data-astro-cid-a4a2g2td="">
            <div className="archive-hero__text" data-astro-cid-a4a2g2td="">
              <h1 className="archive-hero__title" data-astro-cid-a4a2g2td="">
                Nauka bez spiny
              </h1>
              <p className="archive-hero__desc archive-hero__desc--medium" data-astro-cid-a4a2g2td="">
                Każdy może się rozwijać, a błędy są normalną częścią nauki. Błąd? Super. Wiemy już, co poprawić.
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--inline" data-astro-cid-a4a2g2td="">
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie", "calm-1")} />
            </div>
          </div>
        </section>
        <div className="hub-intro" data-astro-cid-h6iwibqe="">
          <div className="hub-intro__main prose" data-astro-cid-h6iwibqe="">
            <h2>
              Spina przed lekcjami: skąd się bierze i jak ją rozbroić
            </h2>
            {" "}
            <p>
              Spina przed lekcjami często bierze się z tego, że zadanie wydaje się za duże. Podziel je na kawałki tak małe, że aż śmieszne: otwórz zeszyt, przeczytaj polecenie, zapisz dane.
            </p>
            {" "}
            <p>
              Pierwszy krok jest najtrudniejszy. Każdy następny przychodzi łatwiej. Kiedy serce wali przed sprawdzianem, zrób kilka spokojnych oddechów: wdech na cztery, wydech na sześć. Dłuższy wydech pomaga się wyciszyć. To nie magia, tylko biologia. Jedna słaba ocena nie mówi nic o tym, kim jesteś.
            </p>
            {" "}
            <p>
              Mówi tylko, który temat potrzebuje jeszcze trochę pracy.
            </p>
            {" "}
            <h3>
              Oddech na cztery i sześć, czyli sposób na stres przed sprawdzianem
            </h3>
            {" "}
            <p>
              Rób przerwy, zanim padniesz, a nie dopiero wtedy, gdy już nie możesz. Krótki spacer albo szklanka wody potrafią zdziałać więcej niż kolejna godzina nad książką. Porozmawiaj z kimś, komu ufasz, kiedy czujesz, że stres cię przerasta. Rodzice, czasem najlepsze wsparcie to pytanie „jak mogę ci pomóc?” zamiast „dlaczego znowu trója?”.
            </p>
            {" "}
            <p>
              Nauka bez spiny nie znaczy nauki bez wysiłku. Znaczy wysiłek bez strachu. Porównywanie się z innymi w mediach społecznościowych rzadko komuś pomaga.
            </p>
            {" "}
            <p>
              Każdy pokazuje tam swoje najlepsze chwile, a nie godziny nad zadaniami. Zapisz trzy rzeczy, które dziś ci wyszły, choćby najmniejsze.
            </p>
            {" "}
            <h3>
              Jedna słaba ocena to nie wyrok
            </h3>
            {" "}
            <p>
              Po tygodniu zobaczysz, że jest ich więcej, niż ci się wydawało. Perfekcjonizm brzmi ambitnie, ale często po prostu blokuje start. Lepiej oddać zadanie zrobione na cztery niż nie oddać żadnego. Wieczorem odłóż telefon chwilę przed snem. Rano podziękujesz sobie sam.
            </p>
            {" "}
            <p>
              Masz prawo czegoś nie umieć. Po to właśnie się uczymy. Spina przed lekcjami często bierze się z tego, że zadanie wydaje się za duże. Podziel je na kawałki tak małe, że aż śmieszne: otwórz zeszyt, przeczytaj polecenie, zapisz dane. Pierwszy krok jest najtrudniejszy. Każdy następny przychodzi łatwiej.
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
                    <label className="visually-hidden" htmlFor="email-hub-business" data-astro-cid-7u2mu3qg="">
                      Adres e-mail
                    </label>
                    <input className="subscribe-form__input" id="email-hub-business" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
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
                Nauka bez spiny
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "calm-2")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-10-15T14:50:00.000Z" data-astro-cid-hev3rk2g="">
                        15 października 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Perfekcjonizm, który blokuje start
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "calm-3")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-08-13T13:37:00.000Z" data-astro-cid-hev3rk2g="">
                        13 sierpnia 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Przerwy w nauce: kiedy i jak je robić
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "calm-4")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-03-01T14:47:00.000Z" data-astro-cid-hev3rk2g="">
                        1 marca 2024
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Rodzicu, jak rozmawiać o ocenach bez kłótni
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "calm-5")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-08-02T14:55:00.000Z" data-astro-cid-hev3rk2g="">
                        2 sierpnia 2023
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Trzy małe sukcesy dziennie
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
            Polecane wpisy
          </h2>
          <div className="hub-posts__grid" data-astro-cid-h6iwibqe="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "calm-6")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Wieczór bez telefonu i lepszy poranek
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-03-23T13:30:36.000Z" data-astro-cid-jyep6blv="">
                    23 marca 2023
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Krótki spacer albo szklanka wody potrafią zdziałać więcej niż kolejna godzina nad książką. Porozmawiaj z kimś, komu ufasz, kiedy czujesz, że stres cię przerasta.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "calm-7")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Nauka bez spiny
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2023-02-13T12:00:23.000Z" data-astro-cid-jyep6blv="">
                    13 lutego 2023
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Rodzice, czasem najlepsze wsparcie to pytanie „jak mogę ci pomóc?” zamiast „dlaczego znowu trója?”. Nauka bez spiny nie znaczy nauki bez wysiłku. Znaczy wysiłek bez strachu. Porównywanie się z innymi w mediach społecznościowych rzadko komuś pomaga.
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
                  Spina przed lekcjami: skąd się bierze i jak ją rozbroić
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2020-03-25T14:24:34.000Z" data-astro-cid-jyep6blv="">
                    25 marca 2020
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Każdy pokazuje tam swoje najlepsze chwile, a nie godziny nad zadaniami. Zapisz trzy rzeczy, które dziś ci wyszły, choćby najmniejsze.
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
                  Oddech na cztery i sześć, czyli sposób na stres przed sprawdzianem
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2019-01-27T14:13:41.000Z" data-astro-cid-jyep6blv="">
                    27 stycznia 2019
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Po tygodniu zobaczysz, że jest ich więcej, niż ci się wydawało. Perfekcjonizm brzmi ambitnie, ale często po prostu blokuje start.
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
                  Jedna słaba ocena to nie wyrok
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2016-08-27T14:21:37.000Z" data-astro-cid-jyep6blv="">
                    27 sierpnia 2016
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Lepiej oddać zadanie zrobione na cztery niż nie oddać żadnego. Wieczorem odłóż telefon chwilę przed snem. Rano podziękujesz sobie sam. Masz prawo czegoś nie umieć. Po to właśnie się uczymy.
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
                  Perfekcjonizm, który blokuje start
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2016-03-21T14:20:32.000Z" data-astro-cid-jyep6blv="">
                    21 marca 2016
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Spina przed lekcjami często bierze się z tego, że zadanie wydaje się za duże. Podziel je na kawałki tak małe, że aż śmieszne: otwórz zeszyt, przeczytaj polecenie, zapisz dane.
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
