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
                {"Nie ma takiej strony. Błąd? Spokojnie, wiemy już, co poprawić. Zajrzyj do materiałów poniżej albo wróć na stronę główną. "}
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--block" data-astro-cid-a4a2g2td="">
              <img width="600" height="338" style={{ maxWidth: "600px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(600, 338, "Tu zdjęcie", "calm-1")} />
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
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "calm-2")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Jak zapamiętać tabliczkę mnożenia bez wkuwania na pamięć
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-02-05T11:14:30.000Z" data-astro-cid-jyep6blv="">
                    5 lutego 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Większość uczniów nie ma problemu z głową, tylko z metodą nauki. Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "calm-3")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Ułamki wcale nie gryzą: pizza, czekolada i odrobina logiki
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-01-29T11:22:13.000Z" data-astro-cid-jyep6blv="">
                    29 stycznia 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach.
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
                <img width="1000" height="563" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 563, "Tu zdjęcie", "calm-4")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Co zrobić, kiedy siadasz do lekcji i nic nie wchodzi do głowy
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2026-07-10T09:54:18.000Z" data-astro-cid-jyep6blv="">
                    10 lipca 2026
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju. Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie.
                  </p>
                  <Link className="post-card__more link-arrow" href="/videos/example/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.7777777777777777" } as CSSProperties} data-astro-cid-jyep6blv="">
              <Link className="post-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                <img width="1000" height="563" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 563, "Tu zdjęcie", "calm-5")} />
              </Link>
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Pięć sposobów na stres przed sprawdzianem, które da się sprawdzić od razu
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2025-05-31T09:51:00.000Z" data-astro-cid-jyep6blv="">
                    31 maja 2025
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć. Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić.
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
