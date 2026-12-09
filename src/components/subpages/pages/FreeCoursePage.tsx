import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /free-course/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function FreeCoursePage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero optin" data-astro-cid-watl7xmf="">
          <div className="optin__cols" data-astro-cid-watl7xmf="">
            <div className="optin__text" data-astro-cid-watl7xmf="">
              <h1 className="optin__title optin__title--long" data-astro-cid-watl7xmf="">
                Darmowy materiał do pobrania
              </h1>
              <p className="optin__subheading" data-astro-cid-watl7xmf="">
                Nauka bez spiny: zacznij od małego kroku.
              </p>
              <div className="optin__form" data-astro-cid-watl7xmf="">
                <form className="subscribe-form subscribe-form--optin subscribe-form--light" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
                  <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                    <label className="visually-hidden" htmlFor="email-optin-hero" data-astro-cid-7u2mu3qg="">
                      Adres e-mail
                    </label>
                    <input className="subscribe-form__input" id="email-optin-hero" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                    <button className="subscribe-form__button" type="submit" style={{ "--chars": "16" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                      Pobierz za darmo
                    </button>
                  </div>
                  <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
                </form>
                <div className="optin__consent" data-astro-cid-watl7xmf="">
                  <p data-astro-cid-watl7xmf="">
                    {"Zapisując się, zgadzasz się na otrzymywanie maili ode mnie. Możesz się wypisać w każdej chwili. Szczegóły znajdziesz w "}
                    <Link href="/privacy-policy/" data-astro-cid-watl7xmf="">
                      polityce prywatności
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
            <div className="optin__media" data-astro-cid-watl7xmf="">
              <img width="750" height="750" className="astro-watl7xmf" loading="eager" fetchPriority="high" data-astro-cid-watl7xmf="" alt="" src={placeholder(750, 750, "Tu zdjęcie")} />
            </div>
          </div>
        </section>
        <section className="optin-more" data-astro-cid-lgouxxzf="">
          <div className="prose">
            <p>
              Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
            </p>
            <p>
              Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
            </p>
          </div>
          <div className="optin-more__form" data-astro-cid-lgouxxzf="">
            <form className="subscribe-form subscribe-form--pill subscribe-form--tint" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
              <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                <label className="visually-hidden" htmlFor="email-optin-s1" data-astro-cid-7u2mu3qg="">
                  Adres e-mail
                </label>
                <input className="subscribe-form__input" id="email-optin-s1" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                <button className="subscribe-form__button" type="submit" style={{ "--chars": "21" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                  Dowiedz się więcej
                </button>
              </div>
              <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
            </form>
            <div className="optin-more__consent" data-astro-cid-lgouxxzf="">
              <p>
                {"Zapisując się, zgadzasz się na otrzymywanie maili ode mnie. Możesz się wypisać w każdej chwili. Szczegóły znajdziesz w "}
                <Link href="/privacy-policy/">
                  polityce prywatności
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
        <section className="optin-more" data-astro-cid-lgouxxzf="">
          <div className="prose">
            <h2 id="">
              Nagłówek sekcji
            </h2>
            <p>
              Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
            </p>
            <h3 id="">
              Tytuł artykułu
            </h3>
            <h2 id="">
              Tytuł wpisu albo materiału
            </h2>
            <p>
              Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
            </p>
            <h2 id="">
              Dłuższy nagłówek, który opisuje tę sekcję
            </h2>
            <p>
              Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
            </p>
            <h2 id="">
              Dłuższy nagłówek, który opisuje tę sekcję
            </h2>
            <p>
              Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
            </p>
            <h2 id="">
              Nagłówek tej sekcji
            </h2>
            <p>
              Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
            </p>
            <h2 id="">
              Dłuższy nagłówek, który opisuje tę sekcję
            </h2>
            <p>
              Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
            </p>
          </div>
        </section>
        <section className="optin-more" data-astro-cid-lgouxxzf="">
          <h2 className="optin-more__heading" data-astro-cid-lgouxxzf="">
            Nagłówek
          </h2>
          <div className="prose">
            <ul>
              <li>
                <strong>
                  Tytuł wpisu albo materiału
                </strong>
                {" Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię."}
              </li>
              <li>
                <strong>
                  Tu wpisz
                </strong>
                {" kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda."}
              </li>
              <li>
                <strong>
                  Tytuł wpisu albo materiału
                </strong>
                {" Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów."}
              </li>
            </ul>
            <p>
              Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
            </p>
            <h3 id="">
              Dłuższy nagłówek, który opisuje tę sekcję
            </h3>
          </div>
          <div className="optin-more__form" data-astro-cid-lgouxxzf="">
            <form className="subscribe-form subscribe-form--pill subscribe-form--tint" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
              <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                <label className="visually-hidden" htmlFor="email-optin-s3" data-astro-cid-7u2mu3qg="">
                  Adres e-mail
                </label>
                <input className="subscribe-form__input" id="email-optin-s3" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                <button className="subscribe-form__button" type="submit" style={{ "--chars": "21" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                  Dowiedz się więcej
                </button>
              </div>
              <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
            </form>
            <div className="optin-more__consent" data-astro-cid-lgouxxzf="">
              <p>
                {"Zapisując się, zgadzasz się na otrzymywanie maili ode mnie. Możesz się wypisać w każdej chwili. Szczegóły znajdziesz w "}
                <Link href="/privacy-policy/">
                  polityce prywatności
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
