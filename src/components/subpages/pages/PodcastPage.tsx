import { placeholder } from "@/lib/placeholder";
import Link from "next/link";

// Page content for /podcast/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function PodcastPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero podcast-promo podcast-promo--hero" data-astro-cid-o22abgcx="">
          <div className="podcast-promo__cols" data-astro-cid-o22abgcx="">
            <div className="podcast-promo__phone" aria-hidden="true" data-astro-cid-o22abgcx="">
              <img width="824" height="1024" loading="eager" fetchPriority="high" data-astro-cid-o22abgcx="" alt="" src={placeholder(824, 1024, "Tu zdjęcie")} />
            </div>
            <div className="podcast-promo__text" data-astro-cid-o22abgcx="">
              <div className="podcast-promo__heading" data-astro-cid-o22abgcx="">
                <h1 className="podcast-promo__title" data-astro-cid-o22abgcx="true">
                  Pogadajmy z Wujem
                </h1>
                <p className="podcast-promo__with" data-astro-cid-o22abgcx="">
                  <span data-astro-cid-o22abgcx="">
                    z
                  </span>
                  {" Wujem Kacprem"}
                </p>
              </div>
              <p className="podcast-promo__blurb" data-astro-cid-o22abgcx="">
                Rozmowy o nauce, motywacji, stresie, egzaminach i codziennych problemach uczniów.
              </p>
              <ul className="podcast-promo__platforms" data-astro-cid-o22abgcx="">
                <li data-astro-cid-o22abgcx="">
                  <a className="platform-btn" href="#" target="_blank" rel="noopener" data-astro-cid-o22abgcx="">
                    <img width="24" height="24" loading="lazy" data-astro-cid-o22abgcx="" alt="" src={placeholder(24, 24, "")} />
                    Apple Podcasts
                  </a>
                </li>
                <li data-astro-cid-o22abgcx="">
                  <a className="platform-btn" href="#" target="_blank" rel="noopener" data-astro-cid-o22abgcx="">
                    <img width="24" height="24" loading="lazy" data-astro-cid-o22abgcx="" alt="" src={placeholder(24, 24, "")} />
                    Spotify
                  </a>
                </li>
                <li data-astro-cid-o22abgcx="">
                  <a className="platform-btn" href="#" target="_blank" rel="noopener" data-astro-cid-o22abgcx="">
                    <img width="24" height="24" loading="lazy" data-astro-cid-o22abgcx="" alt="" src={placeholder(24, 24, "")} />
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <div className="featured" data-astro-cid-eogsmgas="">
          <section className="carousel carousel--giant" aria-labelledby="featured-episodes-title" data-carousel="" data-astro-cid-oulirr76="">
            <div className="container carousel__head carousel__head--plain carousel__head--wrap" data-astro-cid-oulirr76="">
              <div className="carousel__heading" data-astro-cid-oulirr76="">
                <h2 className="carousel__title carousel__title--plain" id="featured-episodes-title" data-astro-cid-oulirr76="">
                  Nagłówek sekcji
                </h2>
              </div>
              <div className="carousel__controls" data-astro-cid-oulirr76="">
                <button type="button" className="carousel__btn carousel__btn--prev" data-prev="" data-astro-cid-oulirr76="" aria-label="Poprzednie" />
                <button type="button" className="carousel__btn" data-next="" data-astro-cid-oulirr76="" aria-label="Następne" />
              </div>
            </div>
            <div className="carousel__viewport" data-astro-cid-oulirr76="">
              <ul className="carousel__track" data-track="" data-astro-cid-oulirr76="">
                <li data-astro-cid-eogsmgas="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-06-27T15:00:53.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Zobacz
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-eogsmgas="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-05-12T23:39:12.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Zobacz
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-eogsmgas="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-04-20T12:14:26.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Zobacz
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-eogsmgas="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-01-30T15:00:26.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Zobacz
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-eogsmgas="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2023-12-21T17:24:37.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Zobacz
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-eogsmgas="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2023-09-07T14:54:12.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Zobacz
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-eogsmgas="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2023-08-03T14:54:15.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Zobacz
                      </Link>
                    </div>
                  </article>
                </li>
              </ul>
            </div>
          </section>
        </div>
        <section className="episodes" aria-labelledby="episodes-title" data-episodes="" data-per-page="12" data-astro-cid-eogsmgas="">
          <h2 className="episodes__title" id="episodes-title" data-astro-cid-eogsmgas="">
            Tu wpisz nagłówek sekcji
          </h2>
          <div className="episodes__filter" role="group" data-astro-cid-eogsmgas="" aria-label="Link">
            <button type="button" className="season is-active" aria-pressed="true" data-season="" data-astro-cid-eogsmgas="">
              Wszystkie
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-1" data-astro-cid-eogsmgas="">
              Sezon 1
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-2" data-astro-cid-eogsmgas="">
              Sezon 2
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-3" data-astro-cid-eogsmgas="">
              Sezon 3
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-4" data-astro-cid-eogsmgas="">
              Sezon 4
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-5" data-astro-cid-eogsmgas="">
              Sezon 5
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-6" data-astro-cid-eogsmgas="">
              Sezon 6
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-7" data-astro-cid-eogsmgas="">
              Sezon 7
            </button>
            <button type="button" className="season" aria-pressed="false" data-season="season-8" data-astro-cid-eogsmgas="">
              Sezon 8
            </button>
          </div>
          <ul className="episodes__grid" data-astro-cid-eogsmgas="">
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-8" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tytuł wpisu albo materiału
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-7" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-6" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-5" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-4" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-3" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-2" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Dłuższy nagłówek, który opisuje tę sekcję
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
            <li data-season="season-1" hidden data-astro-cid-eogsmgas="">
              <article className="episode-card" data-astro-cid-ykgrifxj="">
                <div className="episode-card__media" data-astro-cid-ykgrifxj="">
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl
                    </Link>
                  </h3>
                  <span className="episode-card__more link-arrow" aria-hidden="true" data-astro-cid-ykgrifxj="">
                    Posłuchaj
                  </span>
                </div>
              </article>
            </li>
          </ul>
          <p className="episodes__more" data-astro-cid-eogsmgas="">
            <button type="button" data-more="" data-astro-cid-eogsmgas="">
              Pokaż więcej
            </button>
          </p>
        </section>
      </main>
    </>
  );
}
