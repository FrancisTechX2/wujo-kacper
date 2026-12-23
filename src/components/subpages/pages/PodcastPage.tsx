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
              <img width="824" height="1024" loading="eager" fetchPriority="high" data-astro-cid-o22abgcx="" alt="" src={placeholder(824, 1024, "Tu zdjęcie", "podcast-1")} />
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
                  Pogadajmy z Wujem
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
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-2")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-06-27T15:00:53.000Z" data-astro-cid-hev3rk2g="">
                          27 czerwca 2024
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Czy oceny mówią, ile jesteś wart?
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
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-3")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-05-12T23:39:12.000Z" data-astro-cid-hev3rk2g="">
                          12 maja 2024
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Stres przed sprawdzianem: skąd się bierze i co z nim zrobić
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
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-4")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-04-20T12:14:26.000Z" data-astro-cid-hev3rk2g="">
                          20 kwietnia 2024
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Rodzic, dziecko i zadanie domowe: jak się nie pokłócić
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
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-5")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-01-30T15:00:26.000Z" data-astro-cid-hev3rk2g="">
                          30 stycznia 2024
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Nuda na lekcji: wróg czy sygnał?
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
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-6")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2023-12-21T17:24:37.000Z" data-astro-cid-hev3rk2g="">
                          21 grudnia 2023
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Jak wybrać szkołę średnią i nie zwariować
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
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-7")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2023-09-07T14:54:12.000Z" data-astro-cid-hev3rk2g="">
                          7 września 2023
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Prokrastynacja, czyli jutro też jest dzień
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
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie", "podcast-8")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2023-08-03T14:54:15.000Z" data-astro-cid-hev3rk2g="">
                          3 sierpnia 2023
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Porażka na sprawdzianie. I co dalej?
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
            Najnowsze odcinki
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-9")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ile ekranu to za dużo?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-10")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nauka w grupie: kiedy pomaga, a kiedy przeszkadza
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-11")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak się uczyć, kiedy w domu nikt nie może pomóc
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-12")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Matematyka to nie talent, to trening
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-13")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Głupio zapytać? O pytaniach na lekcji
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-14")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wakacje i nauka: odpocząć czy powtarzać?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-15")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja, która nie spada z nieba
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-16")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pierwszy dzień w nowej klasie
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-17")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ściąganie, czyli kogo tak naprawdę oszukujemy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-18")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Czy oceny mówią, ile jesteś wart?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-19")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Stres przed sprawdzianem: skąd się bierze i co z nim zrobić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-20")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Rodzic, dziecko i zadanie domowe: jak się nie pokłócić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-21")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nuda na lekcji: wróg czy sygnał?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-22")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak wybrać szkołę średnią i nie zwariować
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-23")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Prokrastynacja, czyli jutro też jest dzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-24")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Porażka na sprawdzianie. I co dalej?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-25")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Skąd się bierze stres przed sprawdzianem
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-26")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ile ekranu to za dużo?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-27")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nauka w grupie: kiedy pomaga, a kiedy przeszkadza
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-28")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak się uczyć, kiedy w domu nikt nie może pomóc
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-29")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Matematyka to nie talent, to trening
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-30")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Głupio zapytać? O pytaniach na lekcji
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-31")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wakacje i nauka: odpocząć czy powtarzać?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-32")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja, która nie spada z nieba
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-33")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pierwszy dzień w nowej klasie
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-34")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Sposoby na spokojną naukę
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-35")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ściąganie, czyli kogo tak naprawdę oszukujemy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-36")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      O co pytają rodzice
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-37")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Co naprawdę mierzą oceny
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-38")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja z małych kroków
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-39")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jedno zadanie na ten tydzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-40")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Czy oceny mówią, ile jesteś wart?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-41")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pytania od słuchaczy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-42")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Stres przed sprawdzianem: skąd się bierze i co z nim zrobić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-43")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Rodzic, dziecko i zadanie domowe: jak się nie pokłócić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-44")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nuda na lekcji: wróg czy sygnał?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-45")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak wybrać szkołę średnią i nie zwariować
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-46")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Kiedy nauczyciel tłumaczy za szybko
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-47")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Zadanie domowe bez kłótni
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-48")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Kiedy nic nie wchodzi do głowy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-49")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Prokrastynacja, czyli jutro też jest dzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-50")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Porażka na sprawdzianie. I co dalej?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-51")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Skąd się bierze stres przed sprawdzianem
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-52")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ile ekranu to za dużo?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-53")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nauka w grupie: kiedy pomaga, a kiedy przeszkadza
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-54")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Sposoby na spokojną naukę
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-55")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak się uczyć, kiedy w domu nikt nie może pomóc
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-56")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      O co pytają rodzice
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-57")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Matematyka to nie talent, to trening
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-58")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Głupio zapytać? O pytaniach na lekcji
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-59")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Co naprawdę mierzą oceny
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-60")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja z małych kroków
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-61")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wakacje i nauka: odpocząć czy powtarzać?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-62")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jedno zadanie na ten tydzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-63")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pytania od słuchaczy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-64")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Kiedy nauczyciel tłumaczy za szybko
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-65")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Zadanie domowe bez kłótni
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-66")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja, która nie spada z nieba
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-67")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pierwszy dzień w nowej klasie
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-68")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ściąganie, czyli kogo tak naprawdę oszukujemy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-69")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Kiedy nic nie wchodzi do głowy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-70")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Czy oceny mówią, ile jesteś wart?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-71")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Skąd się bierze stres przed sprawdzianem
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-72")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Sposoby na spokojną naukę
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-73")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Stres przed sprawdzianem: skąd się bierze i co z nim zrobić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-74")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      O co pytają rodzice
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-75")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Rodzic, dziecko i zadanie domowe: jak się nie pokłócić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-76")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Co naprawdę mierzą oceny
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-77")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja z małych kroków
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-78")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nuda na lekcji: wróg czy sygnał?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-79")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jedno zadanie na ten tydzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-80")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pytania od słuchaczy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-81")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak wybrać szkołę średnią i nie zwariować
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-82")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Kiedy nauczyciel tłumaczy za szybko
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-83")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Zadanie domowe bez kłótni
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-84")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Prokrastynacja, czyli jutro też jest dzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-85")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Porażka na sprawdzianie. I co dalej?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-86")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ile ekranu to za dużo?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-87")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nauka w grupie: kiedy pomaga, a kiedy przeszkadza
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-88")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Kiedy nic nie wchodzi do głowy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-89")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Skąd się bierze stres przed sprawdzianem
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-90")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak się uczyć, kiedy w domu nikt nie może pomóc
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-91")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Matematyka to nie talent, to trening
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-92")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Sposoby na spokojną naukę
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-93")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Głupio zapytać? O pytaniach na lekcji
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-94")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wakacje i nauka: odpocząć czy powtarzać?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-95")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja, która nie spada z nieba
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-96")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pierwszy dzień w nowej klasie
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-97")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ściąganie, czyli kogo tak naprawdę oszukujemy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-98")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      O co pytają rodzice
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-99")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Czy oceny mówią, ile jesteś wart?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-100")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Stres przed sprawdzianem: skąd się bierze i co z nim zrobić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-101")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Co naprawdę mierzą oceny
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-102")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja z małych kroków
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-103")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Rodzic, dziecko i zadanie domowe: jak się nie pokłócić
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-104")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nuda na lekcji: wróg czy sygnał?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-105")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak wybrać szkołę średnią i nie zwariować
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-106")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jedno zadanie na ten tydzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-107")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Prokrastynacja, czyli jutro też jest dzień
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-108")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Porażka na sprawdzianie. I co dalej?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-109")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ile ekranu to za dużo?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-110")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Nauka w grupie: kiedy pomaga, a kiedy przeszkadza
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-111")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Jak się uczyć, kiedy w domu nikt nie może pomóc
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-112")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Matematyka to nie talent, to trening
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-113")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pytania od słuchaczy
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-114")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Głupio zapytać? O pytaniach na lekcji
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-115")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Wakacje i nauka: odpocząć czy powtarzać?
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-116")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Motywacja, która nie spada z nieba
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-117")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Kiedy nauczyciel tłumaczy za szybko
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-118")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Pierwszy dzień w nowej klasie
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
                  <img width="640" height="360" className="astro-ykgrifxj" loading="lazy" decoding="async" data-astro-cid-ykgrifxj="" alt="" src={placeholder(640, 360, "Tu zdjęcie", "podcast-119")} />
                </div>
                <div className="episode-card__body" data-astro-cid-ykgrifxj="">
                  <h3 className="episode-card__title" data-astro-cid-ykgrifxj="">
                    <Link href="/podcast/example/" data-astro-cid-ykgrifxj="">
                      Ściąganie, czyli kogo tak naprawdę oszukujemy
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
