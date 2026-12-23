import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /video-category/example/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function VideoCategoryPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero youtube-band youtube-band--category" data-astro-cid-dxasc3gn="">
          <div className="youtube-band__cols" data-astro-cid-dxasc3gn="">
            <div className="youtube-band__art" aria-hidden="true" data-astro-cid-dxasc3gn="">
              <img width="764" height="1024" loading="eager" fetchPriority="high" data-astro-cid-dxasc3gn="" alt="" src={placeholder(764, 1024, "Tu zdjęcie", "video-1")} />
            </div>
            <div className="youtube-band__text" style={{ "--fit-em": "3.77" } as CSSProperties} data-astro-cid-dxasc3gn="">
              <h1 data-astro-cid-uqkncfhx="">
                Nauka bez spiny
              </h1>
              <div className="lead category-desc" data-astro-cid-uqkncfhx="">
                <p data-astro-cid-uqkncfhx="">
                  Krótki film, w którym krok po kroku rozwiązujemy typowe zadanie. Zatrzymuj nagranie i próbuj sam, zanim zobaczysz rozwiązanie. Kartka i długopis obowiązkowe, kalkulator nie będzie potrzebny.
                </p>
                <p data-astro-cid-uqkncfhx="">
                  Zaczynamy od najprostszego przykładu, a kończymy na zadaniu jak z egzaminu. Jeśli coś będzie za szybko, cofnij nagranie. Od tego są filmy. Pod filmem znajdziesz kartę pracy do pobrania. Wujo tłumaczy na kilka sposobów, więc któryś na pewno zadziała.
                </p>
              </div>
              <p className="youtube-band__cta" data-astro-cid-dxasc3gn="">
                <a className="youtube-band__btn" href="#" target="_blank" rel="noopener" data-astro-cid-dxasc3gn="">
                  <img width="24" height="24" loading="lazy" data-astro-cid-dxasc3gn="" alt="" src={placeholder(24, 24, "")} />
                  Subskrybuj
                </a>
              </p>
            </div>
          </div>
        </section>
        <section className="recent" id="recent" aria-labelledby="recent-title" data-astro-cid-uqkncfhx="">
          <h2 className="recent__title" id="recent-title" data-astro-cid-uqkncfhx="">
            <span data-astro-cid-uqkncfhx="">
              Filmy:
            </span>
            {" "}
            <span data-astro-cid-uqkncfhx="">
              Nauka bez spiny
            </span>
          </h2>
          <div className="recent__cats" data-astro-cid-uqkncfhx="">
            <div className="video-cats video-cats--all" data-astro-cid-xe65qug2="">
              <Link className="video-cats__all" href="/videos/" data-astro-cid-xe65qug2="">
                Wszystkie
              </Link>
              <ul className="video-cats__list" data-astro-cid-xe65qug2="">
                <li data-astro-cid-xe65qug2="">
                  <Link className="is-current" href="/video-category/example/#recent" aria-current="page" data-astro-cid-xe65qug2="">
                    Nauka bez spiny
                  </Link>
                </li>
                {" "}
                <li data-astro-cid-xe65qug2="">
                  <Link href="/video-category/example/#recent" data-astro-cid-xe65qug2="">
                    Zobacz więcej
                  </Link>
                </li>
                {" "}
                <li data-astro-cid-xe65qug2="">
                  <Link href="/video-category/example/#recent" data-astro-cid-xe65qug2="">
                    Zobacz
                  </Link>
                </li>
                {" "}
                <li data-astro-cid-xe65qug2="">
                  <Link href="/video-category/example/#recent" data-astro-cid-xe65qug2="">
                    Link
                  </Link>
                </li>
                {" "}
                <li data-astro-cid-xe65qug2="">
                  <Link href="/video-category/example/#recent" data-astro-cid-xe65qug2="">
                    Wujo tłumaczy
                  </Link>
                </li>
                {" "}
                <li data-astro-cid-xe65qug2="">
                  <Link href="/video-category/example/#recent" data-astro-cid-xe65qug2="">
                    Misja: Egzamin
                  </Link>
                </li>
                {" "}
              </ul>
            </div>
          </div>
          <ul className="recent__grid" data-astro-cid-uqkncfhx="">
            <li data-astro-cid-uqkncfhx="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "video-2")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Jak dodawać ułamki o różnych mianownikach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Obejrzyj
                  </span>
                </div>
              </article>
            </li>
            <li data-astro-cid-uqkncfhx="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "video-3")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Pole trójkąta: skąd się bierze wzór
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Obejrzyj
                  </span>
                </div>
              </article>
            </li>
            <li data-astro-cid-uqkncfhx="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "video-4")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Procenty: trzy typy zadań
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Obejrzyj
                  </span>
                </div>
              </article>
            </li>
            <li data-astro-cid-uqkncfhx="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "video-5")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Twierdzenie Pitagorasa na przykładach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Obejrzyj
                  </span>
                </div>
              </article>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
