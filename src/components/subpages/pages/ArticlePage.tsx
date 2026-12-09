import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /topic-1/example-article/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function ArticlePage() {
  return (
    <>
      <main id="main">
        <section className="page-hero band band--hero page-hero--narrow page-hero--wave" data-astro-cid-75ysl5lo="">
          <div className="container page-hero__inner" data-astro-cid-75ysl5lo="">
            <div className="page-hero__text" data-astro-cid-75ysl5lo="">
              <p className="page-hero__chips" data-astro-cid-75ysl5lo="">
                <Link className="chip chip--accent" href="/free-resources/" data-astro-cid-75ysl5lo="">
                  Artykuły
                </Link>
                <Link className="chip chip--tertiary" data-astro-cid-75ysl5lo="" href="/topic-1/">
                  Wujo tłumaczy
                </Link>
              </p>
              <h1 className="page-hero__title" data-astro-cid-75ysl5lo="">
                Tytuł wpisu albo materiału
              </h1>
              <div className="page-hero__meta" data-astro-cid-75ysl5lo="">
                <img className="page-hero__avatar" width="60" height="60" loading="lazy" data-astro-cid-75ysl5lo="" alt="" src={placeholder(60, 60, "")} />
                <span className="page-hero__author" data-astro-cid-75ysl5lo="">
                  Wujo Kacper
                </span>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <time dateTime="2025-02-05T11:14:30.000Z" data-astro-cid-75ysl5lo="">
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
              <div className="page-hero__spacer page-hero__spacer--image" data-astro-cid-75ysl5lo="" />
            </div>
          </div>
        </section>
        <div className="single-cols single-cols--overlap single-cols--reverse" data-astro-cid-lo7nss5t="">
          <div className="single-cols__main" data-astro-cid-lo7nss5t="">
            <figure className="featured-image" data-astro-cid-sz7cpwzg="">
              <img width="1400" height="735" className="astro-sz7cpwzg" loading="eager" fetchPriority="high" decoding="async" data-astro-cid-sz7cpwzg="" alt="" src={placeholder(1400, 735, "Tu zdjęcie")} />
            </figure>
            <div className="article__toc-mobile" data-astro-cid-km42ov5h="">
              <nav className="toc" data-astro-cid-p33bl5ka="" aria-label="Link">
                <p className="toc__title" data-astro-cid-p33bl5ka="">
                  W tym artykule:
                </p>
                <ol className="toc__list" data-astro-cid-p33bl5ka="">
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#why-fun-helps-beat-boredom-at-work-the-science-of-play-and-productivity" data-astro-cid-p33bl5ka="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#how-to-make-your-work-actually-fun" data-astro-cid-p33bl5ka="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#1-find-your-own-play-personality" data-astro-cid-p33bl5ka="">
                      Tytuł wpisu albo materiału
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#2-ask-yourself-what-would-this-look-like-if-it-were-fun" data-astro-cid-p33bl5ka="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#3-craft-your-productivity-playlist" data-astro-cid-p33bl5ka="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#4-seek-out-side-quests" data-astro-cid-p33bl5ka="">
                      Tu wpisz nagłówek sekcji
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#5-set-yourself-a-challenge" data-astro-cid-p33bl5ka="">
                      Tytuł wpisu albo materiału
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#6-enjoy-the-process-not-the-outcome" data-astro-cid-p33bl5ka="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#7-create-your-own-playlist" data-astro-cid-p33bl5ka="">
                      Tytuł wpisu albo materiału
                    </a>
                  </li>
                </ol>
              </nav>
            </div>
            <div className="prose article__body">
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                {"Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  <em>
                    Akademia
                  </em>
                </a>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                {"Dodaj konkretny przykład albo krótką historię. "}
                <a href="#">
                  Link
                </a>
                {" Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl."}
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <h2 id="">
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
              </h2>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <blockquote>
                Ten akapit to miejsce na
                <br />
                Twoje doświadczenia. Napisz, co
                <br />
                czytelnik może zrobić od
                <br />
                razu po lekturze.
              </blockquote>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                {"Krótki podpis "}
                <a href="#" target="_blank" rel="noopener">
                  Zobacz więcej
                </a>
                Opisz, czego dotyczy ten fragment i komu się przyda.
                <em>
                  Podpis
                </em>
                {" Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów."}
              </p>
              <p>
                {"Tekst "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Czytaj dalej
                </a>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                <em>
                  Podpis
                </em>
                {" Tu krótki tekst"}
                <em>
                  Podpis
                </em>
                {" Tu wpisz krótki tekst"}
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                {"Krótki podpis "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Zobacz więcej
                </a>
                {" Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. "}
                <em>
                  Tekst
                </em>
                {"Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Nagłówek tej sekcji
                </a>
                :
              </p>
              <blockquote>
                {"Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten "}
                <em>
                  temat.
                </em>
                .”
              </blockquote>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                {"Opisz, czego dotyczy ten fragment i komu się przyda. "}
                <a href="#" target="_blank" rel="noopener">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </a>
                Dodaj konkretny przykład albo krótką historię.
              </p>
              <ol>
                <li>
                  Tu wpisz krótki tekst
                </li>
                <li>
                  Tu wpisz krótki tekst
                </li>
                <li>
                  Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                </li>
              </ol>
              <h3 id="">
                Tytuł wpisu albo materiału
              </h3>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <h3 id="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </h3>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="801" loading="lazy" decoding="async" alt="" src={placeholder(1400, 801, "Tu zdjęcie")} />
              </figure>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <blockquote>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </blockquote>
              <h3 id="">
                Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
              </h3>
              <p>
                {"Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. "}
                <a href="#" target="_blank" rel="noopener">
                  Dodaj konkretny przykład albo krótką historię.
                </a>
                .
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <h2 id="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </h2>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <ol>
                <li>
                  Opisz, czego dotyczy ten fragment i komu się przyda.
                </li>
                <li>
                  Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </li>
                <li>
                  Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </li>
                <li>
                  Tu wpisz krótki tekst
                </li>
                <li>
                  Tu wpisz krótki tekst
                </li>
                <li>
                  Możesz tu podać liczby, wyniki albo opinie kursantów.
                </li>
                <li>
                  Ten akapit to miejsce na
                  <em>
                    Twoje
                  </em>
                  doświadczenia.
                </li>
              </ol>
              <h2 id="">
                Tytuł wpisu albo materiału
              </h2>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="809" loading="lazy" decoding="async" alt="" src={placeholder(1400, 809, "Tu zdjęcie")} />
              </figure>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                {"Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. "}
                <a href="#" target="_blank" rel="noopener">
                  Zobacz więcej
                </a>
                {" Krótko podsumuj najważniejszą myśl."}
              </p>
              <h3 id="">
                <strong>
                  Tu wpisz nagłówek sekcji
                </strong>
              </h3>
              <p>
                <strong>
                  Tu krótki tekst
                </strong>
                {" Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię."}
              </p>
              <p>
                <strong>
                  Opisz, czego dotyczy
                </strong>
                {" ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię."}
              </p>
              <p>
                <strong>
                  Tu krótki tekst
                </strong>
                {" Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów."}
              </p>
              <p>
                <strong>
                  Wyjaśnij to
                </strong>
                {" prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia."}
              </p>
              <p>
                <strong>
                  Tu krótki tekst
                </strong>
                {" Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze."}
              </p>
              <p>
                <strong>
                  Ten akapit
                </strong>
                {" to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl."}
              </p>
              <p>
                <strong>
                  Tu krótki tekst
                </strong>
                {" Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat."}
              </p>
              <p>
                <strong>
                  Krótko podsumuj najważniejszą
                </strong>
                {" myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda."}
              </p>
              <p>
                {"Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Sprawdź
                </a>
                {" Krótki tekst"}
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="830" loading="lazy" decoding="async" alt="" src={placeholder(1400, 830, "Tu zdjęcie")} />
              </figure>
              <h3 id="">
                Tytuł wpisu albo materiału
              </h3>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <h2 id="">
                Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
              </h2>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                {"Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. "}
                <a href="#" target="_blank" rel="noopener">
                  Dowiedz się więcej
                </a>
                {" 😅"}
              </p>
              <figure style={{ "--w": "907px" } as CSSProperties}>
                <img width="1400" height="1398" loading="lazy" decoding="async" alt="" src={placeholder(1400, 1398, "Tu zdjęcie")} />
              </figure>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                {"Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Tytuł wpisu albo materiału
                </a>
                .
              </p>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <h2 id="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </h2>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Tu wpisz krótki tekst
              </p>
              <p>
                <a href="#" target="_blank" rel="noopener">
                  Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </a>
                {" Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia."}
              </p>
              <p>
                {"Podpis "}
                <a href="#">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </a>
                {" Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze."}
              </p>
              <p>
                {"Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Zobacz więcej
                </a>
                {" Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. "}
                <Link href="/newsletter/">
                  newsletter
                </Link>
                .
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="433" loading="lazy" decoding="async" alt="" src={placeholder(1400, 433, "Tu zdjęcie")} />
              </figure>
              <h2 id="">
                Tu wpisz nagłówek sekcji
              </h2>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <ol>
                <li>
                  Opisz, czego dotyczy ten fragment i komu się przyda.
                </li>
                <li>
                  Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </li>
                <li>
                  Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                </li>
              </ol>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <h2 id="">
                Tytuł wpisu albo materiału
              </h2>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                {"Podpis "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Czytaj dalej
                </a>
                {" Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach."}
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                {"Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. "}
                <a href="#" target="_blank" rel="noopener">
                  Dowiedz się więcej
                </a>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="1364" loading="lazy" decoding="async" alt="" src={placeholder(1400, 1364, "Tu zdjęcie")} />
              </figure>
              <h2 id="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </h2>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </p>
              <p>
                {"Krótki tekst "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Akademia
                </a>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                {"Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj "}
                <em>
                  konkretny
                </em>
                {" przykład albo krótką historię."}
              </p>
              <h2 id="">
                Tytuł wpisu albo materiału
              </h2>
              <p>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </p>
              <p>
                Tu wpisz krótki tekst
              </p>
              <ul>
                <li>
                  Tu krótki tekst
                </li>
                <li>
                  Krótki podpis
                </li>
                <li>
                  Ten akapit to miejsce na Twoje doświadczenia.
                </li>
                <li>
                  Etykieta
                </li>
                <li>
                  Tu wpisz krótki tekst
                </li>
                <li>
                  Etykieta
                </li>
              </ul>
              <p>
                Tu wpisz krótki tekst
              </p>
              <p>
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </p>
              <p>
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </p>
              <p>
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </p>
              <p>
                {"Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. "}
                <a href="#" target="_blank" rel="noopener">
                  Sklep
                </a>
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </p>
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
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </p>
              <form className="subscribe-form subscribe-form--stacked subscribe-form--light" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
                <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                  <label className="visually-hidden" htmlFor="email-article" data-astro-cid-7u2mu3qg="">
                    Adres e-mail
                  </label>
                  <input className="subscribe-form__input" id="email-article" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                  <button className="subscribe-form__button" type="submit" style={{ "--chars": "9" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                    Zapisz się
                  </button>
                </div>
                <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
              </form>
              <p className="subscribe-card__note" data-astro-cid-ang57ost="">
                {"Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. "}
                <Link href="/privacy-policy/" data-astro-cid-ang57ost="">
                  politykę prywatności
                </Link>
                .
              </p>
            </aside>
            <div className="article__toc" data-astro-cid-km42ov5h="">
              <nav className="toc" data-astro-cid-p33bl5ka="" aria-label="Link">
                <p className="toc__title" data-astro-cid-p33bl5ka="">
                  W tym artykule:
                </p>
                <ol className="toc__list" data-astro-cid-p33bl5ka="">
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#why-fun-helps-beat-boredom-at-work-the-science-of-play-and-productivity" data-astro-cid-p33bl5ka="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#how-to-make-your-work-actually-fun" data-astro-cid-p33bl5ka="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#1-find-your-own-play-personality" data-astro-cid-p33bl5ka="">
                      Tytuł wpisu albo materiału
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#2-ask-yourself-what-would-this-look-like-if-it-were-fun" data-astro-cid-p33bl5ka="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#3-craft-your-productivity-playlist" data-astro-cid-p33bl5ka="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#4-seek-out-side-quests" data-astro-cid-p33bl5ka="">
                      Tu wpisz nagłówek sekcji
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#5-set-yourself-a-challenge" data-astro-cid-p33bl5ka="">
                      Tytuł wpisu albo materiału
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#6-enjoy-the-process-not-the-outcome" data-astro-cid-p33bl5ka="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#7-create-your-own-playlist" data-astro-cid-p33bl5ka="">
                      Tytuł wpisu albo materiału
                    </a>
                  </li>
                </ol>
              </nav>
            </div>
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
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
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
            <h2 className="read-next__title read-next__title--large" id="read-next-title" data-astro-cid-qyi3uhi5="">
              Czytaj dalej
            </h2>
            <Link className="btn btn--dark" href="/free-resources/" data-astro-cid-qyi3uhi5="">
              Dowiedz się więcej
            </Link>
          </div>
          <div className="read-next__body" data-astro-cid-qyi3uhi5="">
            <div className="related__grid" data-astro-cid-km42ov5h="">
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-29T11:22:13.000Z" data-astro-cid-jyep6blv="">
                      1 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-21T12:00:00.000Z" data-astro-cid-jyep6blv="">
                      1 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-06T14:00:18.000Z" data-astro-cid-jyep6blv="">
                      1 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-03T14:00:30.000Z" data-astro-cid-jyep6blv="">
                      1 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
