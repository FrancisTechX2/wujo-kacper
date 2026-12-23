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
              <img width="750" height="750" className="astro-watl7xmf" loading="eager" fetchPriority="high" data-astro-cid-watl7xmf="" alt="" src={placeholder(750, 750, "Tu zdjęcie", "math-1")} />
            </div>
          </div>
        </section>
        <section className="optin-more" data-astro-cid-lgouxxzf="">
          <div className="prose">
            <p>
              Darmowy mini-kurs „Ułamki bez spiny” to pięć krótkich lekcji, które przychodzą na maila przez pięć dni. Każda lekcja to jeden film, jedna karta pracy i jedno zadanie na rozgrzewkę. Zaczynamy od tego, czym w ogóle jest ułamek, a kończymy na zadaniach tekstowych.
            </p>
            <p>
              Wystarczy dziesięć minut dziennie. Kurs jest dla uczniów klas czwartych do szóstych, ale starsi też coś z niego wyniosą. Rodzice mogą przerabiać lekcje razem z dzieckiem.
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
            <h2>
              Od czego zacząć
            </h2>
            <p>
              Nie musisz niczego instalować. Wszystko działa w przeglądarce. Zapisz się, a pierwsza lekcja przyjdzie od razu. Darmowy mini-kurs „Ułamki bez spiny” to pięć krótkich lekcji, które przychodzą na maila przez pięć dni.
            </p>
            <h3>
              Ułamki zwykłe w siedem minut
            </h3>
            <h2>
              Dodawanie ułamków o różnych mianownikach
            </h2>
            <p>
              Każda lekcja to jeden film, jedna karta pracy i jedno zadanie na rozgrzewkę.
            </p>
            <h2>
              Skąd się bierze wzór na pole trójkąta
            </h2>
            <p>
              Zaczynamy od tego, czym w ogóle jest ułamek, a kończymy na zadaniach tekstowych.
            </p>
            <h2>
              Procenty: trzy typy zadań, które musisz znać
            </h2>
            <p>
              Wystarczy dziesięć minut dziennie. Kurs jest dla uczniów klas czwartych do szóstych, ale starsi też coś z niego wyniosą.
            </p>
            <h2>
              Najczęstsze błędy
            </h2>
            <p>
              Rodzice mogą przerabiać lekcje razem z dzieckiem. Nie musisz niczego instalować. Wszystko działa w przeglądarce.
            </p>
            <h2>
              Twierdzenie Pitagorasa na prostych przykładach
            </h2>
            <p>
              Zapisz się, a pierwsza lekcja przyjdzie od razu. Darmowy mini-kurs „Ułamki bez spiny” to pięć krótkich lekcji, które przychodzą na maila przez pięć dni.
            </p>
          </div>
        </section>
        <section className="optin-more" data-astro-cid-lgouxxzf="">
          <h2 className="optin-more__heading" data-astro-cid-lgouxxzf="">
            Krok po kroku
          </h2>
          <div className="prose">
            <ul>
              <li>
                <strong>
                  Równania z jedną niewiadomą krok po kroku
                </strong>
                {" Każda lekcja to jeden film, jedna karta pracy i jedno zadanie na rozgrzewkę. Zaczynamy od tego, czym w ogóle jest ułamek, a kończymy na zadaniach tekstowych."}
              </li>
              <li>
                <strong>
                  Kolejność wykonywania działań, czyli umowa, a nie złośliwość
                </strong>
                {" Wystarczy dziesięć minut dziennie. Kurs jest dla uczniów klas czwartych do szóstych, ale starsi też coś z niego wyniosą."}
              </li>
              <li>
                <strong>
                  Liczby ujemne na termometrze
                </strong>
                {" Rodzice mogą przerabiać lekcje razem z dzieckiem. Nie musisz niczego instalować. Wszystko działa w przeglądarce. Zapisz się, a pierwsza lekcja przyjdzie od razu."}
              </li>
            </ul>
            <p>
              Darmowy mini-kurs „Ułamki bez spiny” to pięć krótkich lekcji, które przychodzą na maila przez pięć dni.
            </p>
            <h3>
              Proporcje i skala mapy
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
