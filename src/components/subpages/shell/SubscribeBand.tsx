import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Newsletter signup band shown above the footer.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function SubscribeBand() {
  return (
    <>
      <section className="subscribe-band" aria-labelledby="subscribe-band-title" data-astro-cid-uimfo6mt="">
        <div className="subscribe-band__band" data-astro-cid-uimfo6mt="">
          <div className="subscribe-band__card" data-astro-cid-uimfo6mt="">
            <div className="subscribe-band__intro" data-astro-cid-uimfo6mt="">
              <h2 className="subscribe-band__title" id="subscribe-band-title" data-astro-cid-uimfo6mt="">
                <span className="subscribe-band__sub" data-astro-cid-uimfo6mt="">
                  Zapisz się na
                </span>
                <span className="subscribe-band__name" data-astro-cid-uimfo6mt="">
                  newsletter
                </span>
              </h2>
              <p className="subscribe-band__count" data-astro-cid-uimfo6mt="">
                {"Dołącz do ponad "}
                <strong data-astro-cid-uimfo6mt="">
                  X 000 czytelników.
                </strong>
              </p>
              <div className="subscribe-band__proof" data-astro-cid-uimfo6mt="">
                <img width="105" height="45" loading="lazy" className="subscribe-band__avatars" data-astro-cid-uimfo6mt="" alt="" src={placeholder(105, 45, "")} />
                <div data-astro-cid-uimfo6mt="">
                  <img width="113" height="23" loading="lazy" className="subscribe-band__stars" data-astro-cid-uimfo6mt="" alt="" src={placeholder(113, 23, "")} />
                  <p className="subscribe-band__reviews" data-astro-cid-uimfo6mt="">
                    XX+ opinii
                  </p>
                </div>
              </div>
            </div>
            <div className="subscribe-band__form" data-astro-cid-uimfo6mt="">
              <p className="subscribe-band__blurb" data-astro-cid-uimfo6mt="">
                Krótkie wyjaśnienia, triki, ciekawostki i mini-lekcje, prosto na maila. Nauka bez spiny, bo nauka może być ciekawa, angażująca i satysfakcjonująca.
              </p>
              <form className="subscribe-form subscribe-form--pill subscribe-form--tint" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
                <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                  <label className="visually-hidden" htmlFor="email-footer" data-astro-cid-7u2mu3qg="">
                    Adres e-mail
                  </label>
                  <input className="subscribe-form__input" id="email-footer" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                  <button className="subscribe-form__button" type="submit" style={{ "--chars": "9" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                    Zapisz się
                  </button>
                </div>
                <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
              </form>
              <p className="subscribe-band__note" data-astro-cid-uimfo6mt="">
                {"Zapisując się, zgadzasz się na otrzymywanie maili ode mnie. Możesz się wypisać w każdej chwili. "}
                {" Tu znajdziesz "}
                <Link href="/privacy-policy/" data-astro-cid-uimfo6mt="">
                  politykę prywatności
                </Link>
                {" – zajrzyj, jeśli chcesz."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
