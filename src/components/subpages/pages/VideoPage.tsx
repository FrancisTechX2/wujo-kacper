import { placeholder } from "@/lib/placeholder";
import Link from "next/link";

// Page content for /videos/example/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function VideoPage() {
  return (
    <>
      <main id="main">
        <section className="page-hero band band--hero page-hero--narrow page-hero--wave page-hero--media" data-astro-cid-75ysl5lo="">
          <div className="container page-hero__inner" data-astro-cid-75ysl5lo="">
            <div className="page-hero__text" data-astro-cid-75ysl5lo="">
              <p className="page-hero__chips" data-astro-cid-75ysl5lo="">
                <Link className="chip chip--accent" href="/videos/" data-astro-cid-75ysl5lo="">
                  Filmy
                </Link>
                <Link className="chip chip--tertiary" href="/video-category/example/" data-astro-cid-75ysl5lo="">
                  Link
                </Link>
              </p>
              <h1 className="page-hero__title" data-astro-cid-75ysl5lo="">
                Nagłówek sekcji
              </h1>
              <div className="page-hero__meta" data-astro-cid-75ysl5lo="">
                <img className="page-hero__avatar" width="60" height="60" loading="lazy" data-astro-cid-75ysl5lo="" alt="" src={placeholder(60, 60, "")} />
                <span className="page-hero__author" data-astro-cid-75ysl5lo="">
                  Wujo Kacper
                </span>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <time dateTime="2025-04-18T09:54:00.000Z" data-astro-cid-75ysl5lo="">
                  1 stycznia 2025
                </time>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <span className="page-hero__share" data-astro-cid-75ysl5lo="">
                  Udostępnij:
                  <span className="page-hero__share-links" data-astro-cid-75ysl5lo="">
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-75ysl5lo="" aria-label="Link">
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" data-astro-cid-75ysl5lo="">
                        <path fill="currentColor" d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16z" data-astro-cid-75ysl5lo="" />
                      </svg>
                    </a>
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-75ysl5lo="" aria-label="Link">
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" data-astro-cid-75ysl5lo="">
                        <path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z" data-astro-cid-75ysl5lo="" />
                      </svg>
                    </a>
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-75ysl5lo="" aria-label="Link">
                      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" data-astro-cid-75ysl5lo="">
                        <path fill="currentColor" d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.4H3.6V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.7C24 .8 23.2 0 22.2 0z" data-astro-cid-75ysl5lo="" />
                      </svg>
                    </a>
                  </span>
                </span>
              </div>
              <div className="page-hero__spacer page-hero__spacer--media" data-astro-cid-75ysl5lo="" />
            </div>
          </div>
        </section>
        <div className="single-cols single-cols--overlap single-cols--bare" data-astro-cid-lo7nss5t="">
          <div className="single-cols__main" data-astro-cid-lo7nss5t="">
            <div className="video-main" data-astro-cid-jqrhnq2t="">
              <div className="video-player" data-astro-cid-jqrhnq2t="">
                <iframe loading="lazy" data-astro-cid-jqrhnq2t="" srcDoc={"<!doctype html><body style=\"margin:0;height:100vh;display:grid;place-items:center;background:#ece5e1;color:#54505b;font:600 18px system-ui,sans-serif\">Tu Twój film</body>"} title="Tu Twój film" />
              </div>
              <div className="prose">
                <p>
                  Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                </p>
              </div>
            </div>
          </div>
          <div className="single-cols__side" data-astro-cid-lo7nss5t="">
            <div className="sticky-box" data-astro-cid-qlkxpqgg="">
              <aside className="sticky-box__card" aria-labelledby="yt-box-title" data-astro-cid-qlkxpqgg="">
                <div className="yt-box__heading" data-astro-cid-jqrhnq2t="">
                  <h2 id="yt-box-title" data-astro-cid-jqrhnq2t="">
                    Wujo Kacper
                  </h2>
                  <p data-astro-cid-jqrhnq2t="">
                    Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                  </p>
                </div>
                <a className="yt-box__button" href="#" target="_blank" rel="noopener" data-astro-cid-jqrhnq2t="">
                  <img width="24" height="24" loading="lazy" data-astro-cid-jqrhnq2t="" alt="" src={placeholder(24, 24, "")} />
                  Subskrybuj
                </a>
              </aside>
            </div>
          </div>
        </div>
        <div className="video-promo" data-astro-cid-jqrhnq2t="">
          <section className="band band--hero youtube-band youtube-band--promo" data-astro-cid-dxasc3gn="">
            <div className="youtube-band__cols" data-astro-cid-dxasc3gn="">
              <div className="youtube-band__art" aria-hidden="true" data-astro-cid-dxasc3gn="">
                <img width="764" height="1024" loading="lazy" data-astro-cid-dxasc3gn="" alt="" src={placeholder(764, 1024, "Tu zdjęcie")} />
              </div>
              <div className="youtube-band__text" data-astro-cid-dxasc3gn="">
                <h2 data-astro-cid-jqrhnq2t="">
                  {"Wujo Kacper "}
                  <span data-astro-cid-jqrhnq2t="">
                    YouTube
                  </span>
                </h2>
                <p className="lead" data-astro-cid-jqrhnq2t="">
                  Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                </p>
                <p data-astro-cid-jqrhnq2t="">
                  Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach.
                </p>
                <p className="youtube-band__cta" data-astro-cid-dxasc3gn="">
                  <a className="youtube-band__btn" href="#" target="_blank" rel="noopener" data-astro-cid-dxasc3gn="">
                    <img width="24" height="24" loading="lazy" data-astro-cid-dxasc3gn="" alt="" src={placeholder(24, 24, "")} />
                    Subskrybuj
                  </a>
                </p>
              </div>
            </div>
          </section>
        </div>
        <div className="watch-next" data-astro-cid-jqrhnq2t="">
          <section className="carousel carousel--giant-top" aria-labelledby="watch-next-title" data-carousel="" data-astro-cid-oulirr76="">
            <div className="container carousel__head carousel__head--plain" data-astro-cid-oulirr76="">
              <div className="carousel__heading" data-astro-cid-oulirr76="">
                <h2 className="carousel__title carousel__title--plain" id="watch-next-title" data-astro-cid-oulirr76="">
                  Zobacz też…
                </h2>
              </div>
              <div className="carousel__controls" data-astro-cid-oulirr76="">
                <button type="button" className="carousel__btn carousel__btn--prev" data-prev="" data-astro-cid-oulirr76="" aria-label="Poprzednie" />
                <button type="button" className="carousel__btn" data-next="" data-astro-cid-oulirr76="" aria-label="Następne" />
              </div>
            </div>
            <div className="carousel__viewport" data-astro-cid-oulirr76="">
              <ul className="carousel__track" data-track="" data-astro-cid-oulirr76="">
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2025-02-14T09:49:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2025-02-07T09:46:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2025-01-24T09:41:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2025-01-21T10:26:04.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2025-01-17T15:00:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2025-01-10T14:58:19.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-12-27T10:44:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-12-20T14:52:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-12-17T14:42:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-jqrhnq2t="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/videos/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-12-12T14:56:00.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/videos/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/videos/example/" data-astro-cid-hev3rk2g="">
                        Obejrzyj
                      </Link>
                    </div>
                  </article>
                </li>
              </ul>
            </div>
            <p className="carousel__more" data-astro-cid-oulirr76="">
              <Link className="btn btn--dark" href="/videos/" data-astro-cid-oulirr76="">
                Wszystkie filmy
              </Link>
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
