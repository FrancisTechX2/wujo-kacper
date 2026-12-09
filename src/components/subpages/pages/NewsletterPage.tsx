import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /newsletter/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function NewsletterPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero newsletter-hero newsletter-hero--joined" data-astro-cid-bbuw4v7n="">
          <div className="newsletter-hero__inner" data-astro-cid-bbuw4v7n="">
            <div className="newsletter-hero__art" aria-hidden="true" data-astro-cid-bbuw4v7n="">
              <img width="791" height="1024" loading="eager" fetchPriority="high" data-astro-cid-bbuw4v7n="" alt="" src={placeholder(791, 1024, "Tu zdjęcie")} />
            </div>
            <div className="newsletter-hero__text" data-astro-cid-bbuw4v7n="">
              <h1 className="newsletter-hero__title" data-astro-cid-bbuw4v7n="">
                <span className="newsletter-hero__light" data-astro-cid-bbuw4v7n="">
                  Zapisz się do
                </span>
                {" "}
                <br data-astro-cid-bbuw4v7n="" />
                newslettera
              </h1>
              <p className="newsletter-hero__blurb" data-astro-cid-bbuw4v7n="">
                <strong data-astro-cid-bbuw4v7n="">
                  Nauka bez spiny
                </strong>
                {" – krótkie wyjaśnienia, triki, ciekawostki i mini-lekcje, prosto na maila."}
              </p>
              <form className="subscribe-form subscribe-form--pill subscribe-form--light" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
                <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                  <label className="visually-hidden" htmlFor="email-newsletter" data-astro-cid-7u2mu3qg="">
                    Adres e-mail
                  </label>
                  <input className="subscribe-form__input" id="email-newsletter" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                  <button className="subscribe-form__button" type="submit" style={{ "--chars": "9" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                    Zapisz się
                  </button>
                </div>
                <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
              </form>
              <p className="newsletter-hero__note" data-astro-cid-bbuw4v7n="">
                {"Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. "}
                <Link href="/privacy-policy/" data-astro-cid-bbuw4v7n="">
                  politykę prywatności.
                </Link>
              </p>
            </div>
          </div>
        </section>
        <section className="band band--hero readers" aria-labelledby="readers-title" data-astro-cid-arsedjrt="">
          <h2 className="readers__title" id="readers-title" data-astro-cid-arsedjrt="">
            Tu
            <span className="readers__count" data-astro-cid-arsedjrt="">
              {" X00,000 "}
            </span>
            wpisz nagłówek sekcji
          </h2>
        </section>
        <div className="reader-quotes" data-astro-cid-arsedjrt="">
          <div className="marquees" role="group" data-astro-cid-hcisptky="" aria-label="Link">
            <div className="marquee" style={{ "--marquee-items": "6" } as CSSProperties} data-astro-cid-hcisptky="">
              <ul className="marquee__content" data-astro-cid-hcisptky="">
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="marquee__content" aria-hidden="true" data-astro-cid-hcisptky="">
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="marquee__content" aria-hidden="true" data-astro-cid-hcisptky="">
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="marquee marquee--reverse" style={{ "--marquee-items": "6" } as CSSProperties} data-astro-cid-hcisptky="">
              <ul className="marquee__content" data-astro-cid-hcisptky="">
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="marquee__content" aria-hidden="true" data-astro-cid-hcisptky="">
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="marquee__content" aria-hidden="true" data-astro-cid-hcisptky="">
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__photo" data-astro-cid-hcisptky="">
                      <img width="48" height="48" loading="lazy" data-astro-cid-hcisptky="" alt="" src={placeholder(48, 48, "")} />
                    </div>
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Etykieta
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Podpis
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
                <li className="marquee__item" data-astro-cid-hcisptky="">
                  <div className="marquee__quote" data-astro-cid-hcisptky="">
                    <div className="marquee__rating" data-astro-cid-hcisptky="">
                      <img width="100" height="18" loading="lazy" data-astro-cid-hcisptky="" src="/theme/stars.svg" alt="" />
                    </div>
                    <p data-astro-cid-hcisptky="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
                    </p>
                  </div>
                  <div className="marquee__cite" data-astro-cid-hcisptky="">
                    <div className="marquee__info" data-astro-cid-hcisptky="">
                      <p data-astro-cid-hcisptky="">
                        Tekst
                      </p>
                      <p className="marquee__role" data-astro-cid-hcisptky="">
                        Tu krótki tekst
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <section className="issues" aria-labelledby="issues-title" data-issues="" data-astro-cid-arsedjrt="">
          <div className="issues__head" data-astro-cid-arsedjrt="">
            <h2 className="issues__title" id="issues-title" data-astro-cid-arsedjrt="">
              <span className="issues__light" data-astro-cid-arsedjrt="">
                Nagłówek tej sekcji
              </span>
              {" "}
              <br data-astro-cid-arsedjrt="" />
              newsletter
            </h2>
            <div className="year-select" data-year-select="" data-astro-cid-arsedjrt="">
              <button type="button" className="year-select__btn" aria-haspopup="true" aria-expanded="false" aria-controls="issues-years" data-toggle="" data-astro-cid-arsedjrt="">
                <span className="visually-hidden" data-astro-cid-arsedjrt="">
                  {"Link "}
                </span>
                <span data-current="" data-astro-cid-arsedjrt="">
                  2026
                </span>
              </button>
              <div className="year-select__menu" id="issues-years" hidden data-menu="" data-astro-cid-arsedjrt="">
                <button type="button" className="year-select__year is-active" value="2026" data-year="2026" data-astro-cid-arsedjrt="">
                  2026
                </button>
                <button type="button" className="year-select__year" value="2025" data-year="2025" data-astro-cid-arsedjrt="">
                  2025
                </button>
                <button type="button" className="year-select__year" value="2024" data-year="2024" data-astro-cid-arsedjrt="">
                  2024
                </button>
                <button type="button" className="year-select__year" value="2023" data-year="2023" data-astro-cid-arsedjrt="">
                  2023
                </button>
                <button type="button" className="year-select__year" value="2022" data-year="2022" data-astro-cid-arsedjrt="">
                  2022
                </button>
                <button type="button" className="year-select__year" value="2021" data-year="2021" data-astro-cid-arsedjrt="">
                  2021
                </button>
                <button type="button" className="year-select__year" value="2020" data-year="2020" data-astro-cid-arsedjrt="">
                  2020
                </button>
                <button type="button" className="year-select__year" value="2019" data-year="2019" data-astro-cid-arsedjrt="">
                  2019
                </button>
                <button type="button" className="year-select__year" value="2018" data-year="2018" data-astro-cid-arsedjrt="">
                  2018
                </button>
              </div>
            </div>
          </div>
          <ul className="issue-list issue-list--index" data-list="2026" data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-11-16T07:38:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-10-21T07:03:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-09-13T15:27:53.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Możesz tu podać liczby, wyniki albo opinie kursantów.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-09-06T13:22:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-08-27T07:49:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-07-03T12:24:35.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-06-28T15:32:11.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-06-01T05:51:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-05-24T07:40:19.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-05-17T14:09:24.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-05-11T00:47:11.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-05-03T16:46:58.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-04-19T13:47:09.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-02-22T16:21:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-02-15T16:17:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-01-18T12:30:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-01-09T12:27:56.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2026-01-02T12:25:15.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2025" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-11-30T12:03:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Ten akapit to miejsce na Twoje doświadczenia.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-11-16T12:00:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-11-09T11:58:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-10-12T11:56:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Napisz, co czytelnik może zrobić od razu po lekturze.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-09-08T11:54:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-08-06T11:53:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Czytaj dalej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-07-27T11:50:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-07-20T11:47:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-07-14T11:34:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-07-06T11:23:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-06-24T11:19:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-06-15T09:36:29.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-06-06T09:34:38.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-05-25T09:31:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-05-16T09:29:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-05-03T09:27:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-04-13T09:17:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-04-04T09:15:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-03-28T09:13:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-03-22T09:08:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-03-14T09:02:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-03-06T16:11:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-02-28T16:06:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-02-20T16:01:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Możesz tu podać liczby, wyniki albo opinie kursantów.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-02-13T15:57:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-02-07T16:02:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-01-30T10:41:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-01-23T10:39:29.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-01-17T13:08:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-01-09T10:34:50.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2025-01-03T08:57:51.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2024" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dodaj konkretny przykład albo krótką historię.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-12-26T16:01:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-12-20T15:50:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Możesz tu podać liczby, wyniki albo opinie kursantów.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-12-12T15:36:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-12-05T15:11:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Ten akapit to miejsce na Twoje doświadczenia.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-11-28T15:01:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-11-21T13:39:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-11-14T13:38:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-11-07T13:37:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-11-01T13:37:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-10-21T13:36:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-10-13T13:36:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-10-03T13:34:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-10-01T13:34:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-09-19T13:31:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-09-12T13:30:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-09-09T13:29:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-08-29T13:27:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-08-22T14:58:47.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-08-15T14:56:29.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-08-08T14:55:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-08-02T14:54:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-07-25T14:52:43.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-07-18T14:50:39.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-07-03T14:48:25.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-06-23T14:45:46.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-06-16T14:44:23.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-06-02T14:41:34.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-05-28T14:39:58.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-05-20T14:38:03.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-05-17T08:52:10.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-05-05T08:50:32.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Ten akapit to miejsce na Twoje doświadczenia.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-04-29T11:02:57.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-04-22T13:09:43.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-04-16T13:01:36.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Napisz, co czytelnik może zrobić od razu po lekturze.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-03-25T12:59:44.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-03-19T12:19:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-03-11T12:11:08.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-03-03T12:07:19.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-02-25T12:03:10.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-02-21T16:51:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-02-12T16:49:44.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-02-05T16:48:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-01-28T16:45:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-01-21T16:44:40.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-01-15T14:38:15.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-01-08T14:36:36.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2024-01-01T13:15:29.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2023" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Możesz tu podać liczby, wyniki albo opinie kursantów.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-12-24T13:13:47.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-12-18T13:13:05.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-12-13T13:12:11.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Czytaj dalej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-12-08T13:11:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-11-27T13:09:26.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-11-13T13:07:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-11-07T13:06:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-10-31T13:03:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-10-25T13:02:07.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Ten akapit to miejsce na Twoje doświadczenia.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-10-15T10:21:38.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Napisz, co czytelnik może zrobić od razu po lekturze.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-10-08T10:20:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-10-01T10:19:04.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-09-25T10:16:38.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-09-17T10:14:50.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-09-10T10:11:27.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-09-03T11:21:08.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-08-27T11:20:09.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-08-20T11:19:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-08-14T11:18:33.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-08-06T11:17:38.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-07-31T11:16:58.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-07-23T11:16:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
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
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-06-12T09:16:39.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Ten akapit to miejsce na Twoje doświadczenia.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-06-04T09:13:41.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-05-28T09:50:47.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-05-21T09:49:27.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-05-14T10:33:26.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-05-07T10:32:08.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-04-30T10:28:24.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-04-23T13:48:05.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-04-16T13:46:18.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-04-09T12:00:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-04-03T12:00:18.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-03-26T12:00:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-03-19T12:36:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-03-12T18:00:23.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-03-06T22:00:53.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Czytaj dalej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-02-27T23:00:07.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-02-19T14:14:08.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-02-12T10:25:44.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-02-05T22:30:06.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-01-29T22:30:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-01-22T15:54:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-01-15T15:53:20.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-01-08T15:52:20.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2023-01-01T15:11:33.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2022" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-12-25T15:51:38.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-12-18T15:50:19.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-12-11T15:49:40.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-12-04T15:48:33.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-11-27T14:28:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-11-20T14:27:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-11-13T14:27:15.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-11-06T12:12:26.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-10-30T14:26:28.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-10-23T14:25:24.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-10-16T14:24:41.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-10-09T14:21:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-10-02T14:21:27.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-09-25T14:21:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-09-18T14:19:55.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-09-04T14:19:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Napisz, co czytelnik może zrobić od razu po lekturze.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-08-28T14:18:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-08-24T10:24:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-08-21T14:17:49.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-08-14T14:15:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-08-10T15:23:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-08-07T14:14:26.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-07-31T14:13:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-07-27T15:28:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-07-24T14:12:28.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-07-17T14:11:55.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-07-13T15:29:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-07-10T14:11:01.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-07-03T14:10:11.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-06-29T15:37:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-06-26T14:00:45.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-06-19T13:59:35.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-06-15T15:30:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-06-12T13:58:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-06-05T13:58:30.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-06-01T15:38:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-05-29T13:57:29.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-05-22T13:57:03.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-05-18T15:40:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-05-15T13:55:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-05-08T13:55:08.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-05-04T15:41:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-05-01T13:54:41.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-04-24T13:51:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Opisz, czego dotyczy ten fragment i komu się przyda.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-04-20T15:41:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-04-17T13:51:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-04-10T13:49:36.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-04-06T15:43:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-04-03T13:49:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-03-27T13:47:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-03-23T15:44:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-03-20T13:47:11.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-03-13T13:45:57.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-03-09T15:45:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-03-06T13:45:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-02-27T13:40:11.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-02-20T13:37:20.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-02-13T13:36:55.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-02-06T13:35:19.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-01-30T13:32:56.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-01-23T13:32:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-01-16T13:30:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-01-09T13:30:07.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2022-01-02T13:29:23.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2021" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-12-27T13:28:06.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-12-13T13:27:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-12-05T13:25:58.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-11-28T13:25:27.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-11-21T13:24:47.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-11-14T13:23:32.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-11-07T13:23:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-10-17T13:21:38.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dodaj konkretny przykład albo krótką historię.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-10-10T13:20:20.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Czytaj dalej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-09-26T13:17:50.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-08-29T13:16:32.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-08-22T13:15:45.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-07-12T13:14:55.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-06-06T13:14:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-05-30T13:13:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-05-17T13:11:18.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-05-10T13:03:21.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-05-02T13:01:56.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-03-28T12:59:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-03-21T12:59:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-03-01T12:57:09.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-02-21T12:55:48.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-01-31T12:37:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-01-24T12:36:19.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-01-17T12:35:26.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-01-10T12:34:44.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2021-01-03T12:33:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2020" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-12-27T12:31:57.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-12-20T12:30:51.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-11-23T12:30:18.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-11-08T12:28:45.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-10-25T12:27:47.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-10-11T12:26:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-10-04T12:25:38.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-09-21T12:24:59.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-09-13T12:24:15.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-09-07T12:23:23.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-08-31T12:18:51.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-08-23T12:18:06.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-08-17T12:17:27.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-08-09T12:16:39.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-08-03T12:15:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-07-26T12:14:36.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-07-20T12:13:06.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-07-05T12:11:50.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-06-28T12:10:49.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-06-22T12:09:46.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-06-15T12:08:27.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-06-08T12:07:36.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-05-31T12:06:21.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-05-24T12:05:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-05-18T12:03:08.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-05-11T12:02:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-05-04T11:56:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Wyjaśnij to prostymi słowami, tak jak na zajęciach.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-04-27T11:55:41.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-04-19T11:54:32.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-04-12T11:53:50.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-04-05T11:52:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-03-29T11:51:51.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Możesz tu podać liczby, wyniki albo opinie kursantów.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-03-23T11:51:09.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-03-15T11:50:28.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-03-08T11:49:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-03-02T11:49:02.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-02-24T11:43:43.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-02-16T11:43:02.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-02-09T11:42:31.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-02-03T11:41:57.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-01-26T11:41:06.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-01-20T11:40:28.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-01-13T11:39:59.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2020-01-06T11:39:24.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2019" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-12-29T11:28:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-12-22T11:27:57.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-12-15T11:27:05.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-12-09T11:26:34.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Czytaj dalej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-12-01T11:26:03.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-11-25T11:25:33.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-11-17T11:25:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-11-10T11:23:40.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-11-04T11:23:02.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-10-28T11:22:26.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-10-20T11:21:55.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-10-13T11:21:14.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-10-06T11:20:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-09-29T11:18:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-09-23T11:17:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-09-15T11:17:06.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-09-08T11:16:34.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Ten akapit to miejsce na Twoje doświadczenia.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-09-01T11:15:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-08-26T11:14:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-08-19T11:13:44.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-08-11T11:10:47.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-08-05T11:06:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-07-28T11:06:04.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-07-21T11:04:39.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-07-14T11:04:04.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-07-07T11:03:34.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-06-30T11:02:48.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-06-23T11:02:07.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-06-16T11:01:23.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-06-09T11:00:53.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-06-03T11:00:21.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-05-26T10:57:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-05-19T10:57:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-05-12T10:55:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-05-05T10:54:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-04-28T10:53:09.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-04-21T10:52:30.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-04-14T10:51:53.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-04-07T10:50:57.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-03-31T10:48:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-03-24T10:48:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-03-17T10:47:44.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-03-10T10:47:17.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-03-03T10:46:46.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-02-24T16:55:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-02-17T16:55:25.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Napisz, co czytelnik może zrobić od razu po lekturze.
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-02-10T16:54:54.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-02-03T16:53:08.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-01-27T16:52:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-01-20T16:51:49.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-01-13T16:50:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2019-01-06T16:50:04.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
          <ul className="issue-list issue-list--index" data-list="2018" hidden data-astro-cid-arsedjrt="true" data-astro-cid-nsorbzsr="">
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-12-30T16:36:30.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-12-23T16:35:59.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-12-16T16:35:06.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-12-09T16:34:39.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-12-02T16:34:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-11-25T16:32:57.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-11-18T16:32:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-11-11T16:31:46.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-11-04T16:31:19.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-10-28T16:29:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-10-21T16:28:37.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-10-14T16:26:35.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-10-07T16:25:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-09-30T16:24:40.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-09-23T16:24:05.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-09-16T16:23:07.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Czytaj dalej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-09-09T16:22:13.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-09-02T16:21:22.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-08-26T16:20:48.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-08-20T16:15:58.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-08-12T16:15:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-08-05T16:13:12.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-07-29T16:12:09.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-07-22T16:11:35.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tu wpisz nagłówek sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-07-16T16:11:05.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-07-08T16:10:01.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-07-01T16:09:00.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-06-25T16:07:34.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-06-17T16:06:49.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-06-10T16:05:42.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dłuższy nagłówek, który opisuje tę sekcję
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-06-03T16:05:03.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-05-27T14:58:52.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-05-20T14:56:10.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Zobacz więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-05-13T14:52:50.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Nagłówek tej sekcji
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-05-06T14:52:09.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Tytuł wpisu albo materiału
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-04-29T14:51:29.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
            <li className="issue-list__item" data-astro-cid-nsorbzsr="">
              <Link href="/newsletter/example/" data-astro-cid-nsorbzsr="">
                Dowiedz się więcej
              </Link>
              <div className="issue-list__date" data-astro-cid-nsorbzsr="">
                <time dateTime="2018-04-15T14:22:36.000Z" data-astro-cid-nsorbzsr="">
                  1 stycznia 2025
                </time>
              </div>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
