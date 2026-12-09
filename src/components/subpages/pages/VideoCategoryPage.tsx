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
              <img width="764" height="1024" loading="eager" fetchPriority="high" data-astro-cid-dxasc3gn="" alt="" src={placeholder(764, 1024, "Tu zdjęcie")} />
            </div>
            <div className="youtube-band__text" style={{ "--fit-em": "3.77" } as CSSProperties} data-astro-cid-dxasc3gn="">
              <h1 data-astro-cid-uqkncfhx="">
                Nauka bez spiny
              </h1>
              <div className="lead category-desc" data-astro-cid-uqkncfhx="">
                <p data-astro-cid-uqkncfhx="">
                  Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze.
                </p>
                <p data-astro-cid-uqkncfhx="">
                  Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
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
              Tytuł
            </span>
            {" "}
            <span data-astro-cid-uqkncfhx="">
              Nauka bez spiny
            </span>
            {" "}
            <span data-astro-cid-uqkncfhx="">
              Filmy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/videos/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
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
