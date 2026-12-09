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
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie")} />
            </div>
          </div>
        </section>
        <div className="hub-intro" data-astro-cid-h6iwibqe="">
          <div className="hub-intro__main prose" data-astro-cid-h6iwibqe="">
            <h2>
              Dłuższy nagłówek, który opisuje tę sekcję
            </h2>
            {" "}
            <p>
              Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
            </p>
            {" "}
            <p>
              Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
            </p>
            {" "}
            <p>
              Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
            </p>
            {" "}
            <h2>
              Dłuższy nagłówek, który opisuje tę sekcję
            </h2>
            {" "}
            <p>
              Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
            </p>
            {" "}
            <p>
              Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
            </p>
            {" "}
            <p>
              Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
            </p>
            {" "}
            <h2>
              Tu wpisz nagłówek sekcji
            </h2>
            {" "}
            <p>
              Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
            </p>
            {" "}
            <p>
              Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
            </p>
            {" "}
            <p>
              Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
            </p>
            {" "}
            <p>
              Tekst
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
                  Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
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
                  {"Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. "}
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
                Tu wpisz nagłówek sekcji
              </h2>
              <p className="hub-book__lead" data-astro-cid-h6iwibqe="">
                Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p data-astro-cid-h6iwibqe="">
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p data-astro-cid-h6iwibqe="">
                <a className="btn btn--primary" href="#" target="_blank" rel="noopener nofollow" data-astro-cid-h6iwibqe="">
                  Zobacz więcej
                </a>
              </p>
              <p className="hub-book__lead" data-astro-cid-h6iwibqe="">
                {"Ten akapit to miejsce na Twoje doświadczenia. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Link
                </a>
                !
              </p>
            </div>
            <div className="hub-book__art" data-astro-cid-h6iwibqe="">
              <img width="722" height="1024" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(722, 1024, "Tu zdjęcie")} />
            </div>
          </div>
        </section>
        <section className="carousel carousel--giant-top" aria-labelledby="hub-videos-title" data-carousel="" data-astro-cid-oulirr76="">
          <div className="container carousel__head carousel__head--plain carousel__head--wrap-phone" data-astro-cid-oulirr76="">
            <div className="carousel__heading" data-astro-cid-oulirr76="">
              <h2 className="carousel__title carousel__title--plain" id="hub-videos-title" data-astro-cid-oulirr76="">
                Nagłówek tej sekcji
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-02-14T09:49:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-02-07T09:46:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2025-01-21T10:26:04.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-20T14:52:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-17T14:42:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-12-12T14:56:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-06-25T11:30:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-04-16T15:02:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2024-04-12T11:24:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-09-29T11:40:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
                    <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                  </Link>
                  <div className="media-card__body" data-astro-cid-hev3rk2g="">
                    <p className="media-card__date" data-astro-cid-hev3rk2g="">
                      <time dateTime="2023-04-24T11:45:00.000Z" data-astro-cid-hev3rk2g="">
                        1 stycznia 2025
                      </time>
                    </p>
                    <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                      <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Dłuższy nagłówek, który opisuje tę sekcję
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
            Tu wpisz nagłówek sekcji
          </h2>
          <div className="hub-posts__grid" data-astro-cid-h6iwibqe="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Tytuł wpisu albo materiału
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-02-05T11:14:30.000Z" data-astro-cid-jyep6blv="">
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
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-29T11:22:13.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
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
                  <time dateTime="2025-01-21T12:00:00.000Z" data-astro-cid-jyep6blv="">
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
                  <time dateTime="2025-01-06T14:00:18.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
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
                  <time dateTime="2025-01-03T14:00:30.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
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
                  <time dateTime="2024-12-30T14:00:14.000Z" data-astro-cid-jyep6blv="">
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
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-27T14:00:20.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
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
                  <time dateTime="2024-12-23T14:00:23.000Z" data-astro-cid-jyep6blv="">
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
                  Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-20T14:00:24.000Z" data-astro-cid-jyep6blv="">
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
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2024-12-17T15:00:56.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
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
                  Tytuł wpisu albo materiału
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2022-08-10T16:27:43.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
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
