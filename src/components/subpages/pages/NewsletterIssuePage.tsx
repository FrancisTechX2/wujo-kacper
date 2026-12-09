import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /newsletter/example/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function NewsletterIssuePage() {
  return (
    <>
      <main id="main">
        <section className="page-hero band band--hero page-hero--narrow page-hero--wave" data-astro-cid-75ysl5lo="">
          <div className="container page-hero__inner" data-astro-cid-75ysl5lo="">
            <div className="page-hero__text" data-astro-cid-75ysl5lo="">
              <h1 className="page-hero__title" data-astro-cid-75ysl5lo="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </h1>
              <div className="page-hero__meta" data-astro-cid-75ysl5lo="">
                <img className="page-hero__avatar" width="60" height="60" loading="lazy" data-astro-cid-75ysl5lo="" alt="" src={placeholder(60, 60, "")} />
                <span className="page-hero__author" data-astro-cid-75ysl5lo="">
                  Wujo Kacper
                </span>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <time dateTime="2023-07-23T11:16:13.000Z" data-astro-cid-75ysl5lo="">
                  1 stycznia 2025
                </time>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <span className="page-hero__share" data-astro-cid-75ysl5lo="">
                  Udostępnij:
                  <span className="page-hero__share-links" data-astro-cid-75ysl5lo="">
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-75ysl5lo="" aria-label="Link">
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" data-astro-cid-75ysl5lo="">
                        <path fill="currentColor" d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16z" data-astro-cid-75ysl5lo="" />
                      </svg>
                    </a>
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-75ysl5lo="" aria-label="Link">
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" data-astro-cid-75ysl5lo="">
                        <path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z" data-astro-cid-75ysl5lo="" />
                      </svg>
                    </a>
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-75ysl5lo="" aria-label="Link">
                      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" data-astro-cid-75ysl5lo="">
                        <path fill="currentColor" d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.4H3.6V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.7C24 .8 23.2 0 22.2 0z" data-astro-cid-75ysl5lo="" />
                      </svg>
                    </a>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </section>
        <div className="single-cols single-cols--reverse single-cols--sticky" data-astro-cid-lo7nss5t="">
          <div className="single-cols__main" data-astro-cid-lo7nss5t="">
            <div className="prose">
              <p>
                Krótki tekst
              </p>
              <p>
                {"Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. "}
                <a href="#" target="_blank" rel="noopener">
                  <em>
                    Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                  </em>
                </a>
                {" Tekst "}
                <a href="#" target="_blank" rel="noopener">
                  YouTube
                </a>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                ​
                <a href="#" target="_blank" rel="noopener">
                  <em>
                    Akademia
                  </em>
                </a>
                {" Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda."}
              </p>
              <p>
                {"Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. "}
                <em>
                  Etykieta
                </em>
                {" Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. "}
                <em>
                  Tu krótki tekst
                </em>
                {" Tekst "}
                <em>
                  Podpis
                </em>
                {"Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. "}
                <em>
                  Etykieta
                </em>
                {" Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. "}
                <em>
                  Tu wpisz krótki tekst
                </em>
                .
              </p>
              <p>
                {"Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. "}
                <a href="#" target="_blank" rel="noopener">
                  Nagłówek tej sekcji
                </a>
                {" Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. "}
                <em>
                  Tu krótki tekst
                </em>
                {" Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię."}
              </p>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <ol>
                <li>
                  Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                </li>
                <li>
                  Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
                </li>
                <li>
                  Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                </li>
                <li>
                  Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                </li>
                <li>
                  Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                </li>
                <li>
                  Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                </li>
                <li>
                  Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                </li>
                <li>
                  Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                </li>
                <li>
                  Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                </li>
                <li>
                  Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                </li>
              </ol>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                {"Tu krótki tekst "}
                <a href="#" target="_blank" rel="noopener">
                  Nagłówek tej sekcji
                </a>
                {" Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. "}
                <a href="#" target="_blank" rel="noopener">
                  Tytuł wpisu albo materiału
                </a>
                {" Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów."}
              </p>
              <p>
                Tu krótki tekst
              </p>
              <p>
                Podpis
              </p>
              <h2 id="">
                <strong>
                  Tytuł wpisu albo materiału
                </strong>
              </h2>
              <ol>
                <li>
                  ​
                  <a href="#" target="_blank" rel="noopener">
                    Tytuł wpisu albo materiału
                  </a>
                  {" Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl."}
                </li>
                <li>
                  ​
                  <a href="#" target="_blank" rel="noopener">
                    Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                  </a>
                  {" Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze."}
                </li>
                <li>
                  {"Podpis "}
                  <a href="#" target="_blank" rel="noopener">
                    Ten akapit to miejsce na Twoje doświadczenia.
                  </a>
                  {" Podpis "}
                  <em>
                    Krótki podpis
                  </em>
                  {" Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. "}
                  <em>
                    {"Etykieta "}
                  </em>
                  Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
                </li>
                <li>
                  {"Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. "}
                  <a href="#" target="_blank" rel="noopener">
                    Dowiedz się więcej
                  </a>
                  {" Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda."}
                </li>
                <li>
                  {"Tu wpisz krótki tekst "}
                  <a href="#" target="_blank" rel="noopener">
                    <em>
                      Tytuł wpisu albo materiału
                    </em>
                  </a>
                  {"Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. "}
                  <a href="#" target="_blank" rel="noopener">
                    Tytuł wpisu albo materiału
                  </a>
                  {"Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. "}
                  <em>
                    <a href="#" target="_blank" rel="noopener">
                      Link
                    </a>
                    {" "}
                  </em>
                  Możesz tu podać liczby, wyniki albo opinie kursantów.
                </li>
              </ol>
              <h2 id="">
                <strong>
                  Nagłówek sekcji
                </strong>
              </h2>
              <p>
                {"📚 "}
                <a href="#" target="_blank" rel="noopener">
                  {"Tytuł wpisu albo materiału "}
                </a>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <h2 id="">
                <strong>
                  Nagłówek tej sekcji
                </strong>
              </h2>
              <blockquote>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </blockquote>
            </div>
          </div>
          <div className="single-cols__side" data-astro-cid-lo7nss5t="">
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
                  <label className="visually-hidden" htmlFor="email-newsletter-issue" data-astro-cid-7u2mu3qg="">
                    Adres e-mail
                  </label>
                  <input className="subscribe-form__input" id="email-newsletter-issue" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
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
        <section className="author-box" data-astro-cid-hbs4ykhd="" aria-label="Link">
          <div className="author-box__inner" data-astro-cid-hbs4ykhd="">
            <div className="author-box__who" data-astro-cid-hbs4ykhd="">
              <img className="author-box__avatar" width="200" height="200" loading="lazy" data-astro-cid-hbs4ykhd="" alt="" src={placeholder(200, 200, "Tu zdjęcie")} />
              <p className="author-box__name" data-astro-cid-hbs4ykhd="">
                Wujo Kacper
              </p>
            </div>
            <div className="author-box__about" data-astro-cid-hbs4ykhd="">
              <p className="author-box__bio" data-astro-cid-hbs4ykhd="">
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <ul className="author-box__links" data-astro-cid-hbs4ykhd="">
                <li data-astro-cid-hbs4ykhd="">
                  <Link href="/" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Link">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.4 3.75-5.4 3.75-9S14.5 5.4 12 3m0 18c-2.5-2.4-3.75-5.4-3.75-9S9.5 5.4 12 3M3.5 9h17m-17 6h17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </Link>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Link">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Link">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-3.2 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Link">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.4H3.6V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.7C24 .8 23.2 0 22.2 0z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Link">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2zM9.7 15.1V8.9l6 3.1-6 3.1z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="read-next" aria-labelledby="read-next-title" data-astro-cid-qyi3uhi5="">
          <div className="read-next__head" data-astro-cid-qyi3uhi5="">
            <h2 className="read-next__title read-next__title--x-large" id="read-next-title" data-astro-cid-qyi3uhi5="">
              Czytaj dalej
            </h2>
            <Link className="btn btn--dark" href="/newsletter/" data-astro-cid-qyi3uhi5="">
              Dowiedz się więcej
            </Link>
          </div>
          <div className="read-next__body" data-astro-cid-qyi3uhi5="">
            <ul className="issue-list issue-list--related" data-astro-cid-nsorbzsr="">
              <li className="issue-list__item" data-astro-cid-nsorbzsr="">
                <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                  Dodaj konkretny przykład albo krótką historię.
                </Link>
                <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                  <time dateTime="2023-07-17T11:11:23.000Z" data-astro-cid-nsorbzsr="">
                    1 stycznia 2025
                  </time>
                </div>
              </li>
              <li className="issue-list__item" data-astro-cid-nsorbzsr="">
                <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                  Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </Link>
                <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                  <time dateTime="2023-07-10T09:23:28.000Z" data-astro-cid-nsorbzsr="">
                    1 stycznia 2025
                  </time>
                </div>
              </li>
              <li className="issue-list__item" data-astro-cid-nsorbzsr="">
                <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                  Możesz tu podać liczby, wyniki albo opinie kursantów.
                </Link>
                <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                  <time dateTime="2023-07-02T09:21:28.000Z" data-astro-cid-nsorbzsr="">
                    1 stycznia 2025
                  </time>
                </div>
              </li>
              <li className="issue-list__item" data-astro-cid-nsorbzsr="">
                <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </Link>
                <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                  <time dateTime="2023-06-25T09:20:17.000Z" data-astro-cid-nsorbzsr="">
                    1 stycznia 2025
                  </time>
                </div>
              </li>
              <li className="issue-list__item" data-astro-cid-nsorbzsr="">
                <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                  Tytuł wpisu albo materiału
                </Link>
                <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                  <time dateTime="2023-06-18T09:18:59.000Z" data-astro-cid-nsorbzsr="">
                    1 stycznia 2025
                  </time>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
