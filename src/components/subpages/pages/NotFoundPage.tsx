import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for the 404 page.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function NotFoundPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero archive-hero" data-astro-cid-a4a2g2td="">
          <div className="archive-hero__cols" data-astro-cid-a4a2g2td="">
            <div className="archive-hero__text" data-astro-cid-a4a2g2td="">
              <h1 className="archive-hero__title" data-astro-cid-a4a2g2td="">
                Ups…
              </h1>
              <p className="archive-hero__desc archive-hero__desc--small" data-astro-cid-a4a2g2td="">
                {"Nie ma takiej strony. Może zainteresuje Cię coś z poniższych materiałów albo wróć na stronę główną. "}
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--block" data-astro-cid-a4a2g2td="">
              <img width="600" height="338" style={{ maxWidth: "600px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(600, 338, "Tu zdjęcie")} />
            </div>
          </div>
        </section>
        <section className="recent" aria-labelledby="recent-articles" data-astro-cid-ibpinaeu="">
          <h2 className="recent__title" id="recent-articles" data-astro-cid-ibpinaeu="">
            Najnowsze artykuły
          </h2>
          <div className="recent__grid" data-astro-cid-ibpinaeu="">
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
                    Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia.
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
                    Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="recent" aria-labelledby="recent-videos" data-astro-cid-ibpinaeu="">
          <h2 className="recent__title" id="recent-videos" data-astro-cid-ibpinaeu="">
            Najnowsze filmy
          </h2>
          <div className="recent__grid" data-astro-cid-ibpinaeu="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.7777777777777777" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="563" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 563, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Dłuższy nagłówek, który opisuje tę sekcję
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2026-07-10T09:54:18.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat.
                  </p>
                  <Link className="post-card__more link-arrow" href="/videos/example/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.7777777777777777" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="563" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 563, "Tu zdjęcie")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-05-31T09:51:00.000Z" data-astro-cid-jyep6blv="">
                    1 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                  </p>
                  <Link className="post-card__more link-arrow" href="/videos/example/" data-astro-cid-jyep6blv="">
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
