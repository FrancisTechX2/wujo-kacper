import { placeholder } from "@/lib/placeholder";
// Page content for /contact/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function ContactPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero contact-hero" data-astro-cid-6bfsojfh="">
          <h1 className="visually-hidden" data-astro-cid-6bfsojfh="">
            Kontakt
          </h1>
          <div className="prose contact-hero__intro">
            <p>
              Nie ma głupich pytań.
            </p>
            <p>
              Napisz, jeśli masz pytanie o lekcje, kursy albo materiały.
            </p>
            <h2 id="">
              Nagłówek
            </h2>
            <ul>
              <li>
                {"Możesz tu podać liczby, wyniki albo opinie kursantów. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  YouTube
                </a>
                {", "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Sprawdź
                </a>
                {", "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Zobacz więcej
                </a>
              </li>
              <li>
                {"Etykieta "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Akademia
                </a>
              </li>
              <li>
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </li>
            </ul>
          </div>
          <section className="contact-card" aria-labelledby="contact-title" data-astro-cid-vekgkm42="">
            <div className="contact-card__head" data-astro-cid-vekgkm42="">
              <img width="160" height="180" loading="eager" data-astro-cid-vekgkm42="" alt="" src={placeholder(160, 180, "Tu zdjęcie")} />
              <h2 className="contact-card__title" id="contact-title" data-astro-cid-vekgkm42="">
                Nagłówek
              </h2>
            </div>
            <form className="contact-form" method="post" data-contact="" data-astro-cid-vekgkm42="">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="contact-form__hp" aria-hidden="true" data-astro-cid-vekgkm42="" />
              <div className="contact-form__fields" data-astro-cid-vekgkm42="">
                <div data-astro-cid-vekgkm42="">
                  <label className="visually-hidden" htmlFor="contact-name" data-astro-cid-vekgkm42="">
                    Imię
                  </label>
                  <input className="contact-form__input" id="contact-name" type="text" name="name" required autoComplete="name" data-astro-cid-vekgkm42="" placeholder="Imię" />
                </div>
                <div data-astro-cid-vekgkm42="">
                  <label className="visually-hidden" htmlFor="contact-email" data-astro-cid-vekgkm42="">
                    E-mail
                  </label>
                  <input className="contact-form__input" id="contact-email" type="email" name="email" required autoComplete="email" data-astro-cid-vekgkm42="" placeholder="E-mail" />
                </div>
                <div data-astro-cid-vekgkm42="">
                  <label className="visually-hidden" htmlFor="contact-message" data-astro-cid-vekgkm42="">
                    Wiadomość
                  </label>
                  <textarea className="contact-form__input contact-form__textarea" id="contact-message" name="message" rows={10} required data-astro-cid-vekgkm42="" placeholder="Wiadomość" />
                </div>
                <fieldset className="contact-form__consent" data-astro-cid-vekgkm42="">
                  <legend className="visually-hidden" data-astro-cid-vekgkm42="">
                    Zgody
                  </legend>
                  <div className="contact-form__check" data-astro-cid-vekgkm42="">
                    <input id="contact-subscribe" type="checkbox" name="subscribe" defaultValue="1" data-astro-cid-vekgkm42="" />
                    <label htmlFor="contact-subscribe" data-astro-cid-vekgkm42="">
                      Chcę też dostawać newsletter.
                    </label>
                  </div>
                </fieldset>
              </div>
              <button className="btn btn--primary contact-form__button" type="submit" data-astro-cid-vekgkm42="">
                Wyślij
              </button>
              <p className="contact-form__status" role="status" aria-live="polite" data-astro-cid-vekgkm42="" />
            </form>
          </section>
        </section>
        <section className="contact-faq" data-astro-cid-6bfsojfh="">
          <h2 className="contact-faq__title" data-astro-cid-6bfsojfh="">
            Tytuł wpisu albo materiału
          </h2>
          <div className="prose contact-faq__list">
            <details className="accordion" data-astro-cid-23f2qtlq="">
              <summary className="accordion__summary" data-astro-cid-23f2qtlq="">
                Tu wpisz krótki tekst
              </summary>
              <div className="accordion__body" data-astro-cid-23f2qtlq="">
                <p>
                  Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </p>
              </div>
            </details>
            <details className="accordion" data-astro-cid-23f2qtlq="">
              <summary className="accordion__summary" data-astro-cid-23f2qtlq="">
                Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
              </summary>
              <div className="accordion__body" data-astro-cid-23f2qtlq="">
                <p>
                  Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </p>
              </div>
            </details>
            <details className="accordion" data-astro-cid-23f2qtlq="">
              <summary className="accordion__summary" data-astro-cid-23f2qtlq="">
                Tu wpisz krótki tekst
              </summary>
              <div className="accordion__body" data-astro-cid-23f2qtlq="">
                <p>
                  Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </p>
                <p>
                  Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </p>
              </div>
            </details>
          </div>
        </section>
      </main>
    </>
  );
}
