import { placeholder } from "@/lib/placeholder";
import Link from "next/link";

// Page content for /podcast/example/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function PodcastEpisodePage() {
  return (
    <>
      <main id="main">
        <section className="page-hero band band--hero page-hero--narrow page-hero--wave page-hero--media page-hero--podcast" data-astro-cid-75ysl5lo="">
          <div className="container page-hero__inner" data-astro-cid-75ysl5lo="">
            <div className="page-hero__text" data-astro-cid-75ysl5lo="">
              <p className="page-hero__chips" data-astro-cid-75ysl5lo="">
                <Link className="chip chip--accent" href="/podcast/" data-astro-cid-75ysl5lo="">
                  Sprawdź
                </Link>
                <a className="chip chip--secondary" href="#" data-astro-cid-75ysl5lo="">
                  Sezon 8
                </a>
              </p>
              <h1 className="page-hero__title" data-astro-cid-75ysl5lo="">
                Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
              </h1>
              <div className="page-hero__meta" data-astro-cid-75ysl5lo="">
                <img className="page-hero__avatar" width="60" height="60" loading="lazy" data-astro-cid-75ysl5lo="" alt="" src={placeholder(60, 60, "")} />
                <span className="page-hero__author" data-astro-cid-75ysl5lo="">
                  Wujo Kacper
                </span>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <time dateTime="2024-04-20T12:05:56.000Z" data-astro-cid-75ysl5lo="">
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
            <div className="episode-main" data-astro-cid-unqaxcox="">
              <div className="episode-video" data-astro-cid-unqaxcox="">
                <iframe loading="lazy" data-astro-cid-unqaxcox="" srcDoc={"<!doctype html><body style=\"margin:0;height:100vh;display:grid;place-items:center;background:#ece5e1;color:#54505b;font:600 18px system-ui,sans-serif\">Tu Twój film</body>"} title="Tu Twój film" />
              </div>
              <div className="prose">
                <p>
                  Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia. Napisz, co czytelnik może zrobić od razu po lekturze. Krótko podsumuj najważniejszą myśl. Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię.
                </p>
              </div>
              <div className="connect" data-astro-cid-xoyvwzjf="">
                <p className="connect__name" data-astro-cid-xoyvwzjf="">
                  Tu wpisz krótki tekst
                </p>
                <ul className="connect__links" data-astro-cid-xoyvwzjf="">
                  <li data-astro-cid-xoyvwzjf="">
                    <a className="connect__link" href="#" target="_blank" rel="noopener" data-astro-cid-xoyvwzjf="">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" data-astro-cid-xoyvwzjf="">
                        <path d="M12 0C18.6094 0 24 5.39063 24 12C24 18.6562 18.6094 24 12 24C5.34375 24 0 18.6562 0 12C0 5.39063 5.34375 0 12 0ZM12 21.75C12.3281 21.75 13.2187 21.4219 14.2031 19.5C14.625 18.6563 14.9531 17.6719 15.2344 16.5H8.71875C9 17.6719 9.32812 18.6563 9.75 19.5C10.7344 21.4219 11.625 21.75 12 21.75ZM8.34375 14.25H15.6094C15.7031 13.5469 15.75 12.7969 15.75 12C15.75 11.25 15.7031 10.5 15.6094 9.75H8.34375C8.25 10.5 8.25 11.25 8.25 12C8.25 12.7969 8.25 13.5469 8.34375 14.25ZM15.2344 7.5C14.9531 6.375 14.625 5.39063 14.2031 4.54688C13.2187 2.625 12.3281 2.25 12 2.25C11.625 2.25 10.7344 2.625 9.75 4.54688C9.32812 5.39063 9 6.375 8.71875 7.5H15.2344ZM17.8594 9.75C17.9531 10.5 18 11.25 18 12C18 12.7969 17.9531 13.5469 17.8594 14.25H21.4687C21.6562 13.5469 21.75 12.7969 21.75 12C21.75 11.25 21.6562 10.5 21.4687 9.75H17.8594ZM16.0312 3.14063C16.6875 4.35938 17.2031 5.85937 17.5312 7.5H20.625C19.6406 5.57812 18 4.03125 16.0312 3.14063ZM7.92187 3.14063C5.95312 4.03125 4.3125 5.57812 3.32812 7.5H6.42187C6.75 5.85937 7.26562 4.35938 7.92187 3.14063ZM2.25 12C2.25 12.7969 2.29687 13.5469 2.48437 14.25H6.09375C6 13.5469 6 12.7969 6 12C6 11.25 6 10.5 6.09375 9.75H2.48437C2.29687 10.5 2.25 11.25 2.25 12ZM20.625 16.5H17.5312C17.2031 18.1875 16.6875 19.6875 16.0312 20.9063C18 20.0156 19.6406 18.4687 20.625 16.5ZM6.42187 16.5H3.32812C4.3125 18.4687 5.95312 20.0156 7.92187 20.9063C7.26562 19.6875 6.75 18.1875 6.42187 16.5Z" fill="currentColor" data-astro-cid-xoyvwzjf="" />
                      </svg>
                      <span className="visually-hidden" data-astro-cid-xoyvwzjf="">
                        Sprawdź
                      </span>
                    </a>
                  </li>
                  <li data-astro-cid-xoyvwzjf="">
                    <a className="connect__link" href="#" target="_blank" rel="noopener" data-astro-cid-xoyvwzjf="">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" data-astro-cid-xoyvwzjf="">
                        <path d="M18.898 1.75177H22.5423L14.5249 10.9665L24 23.409H16.6074L10.7766 15.8602L4.16486 23.409H0.468547L9.05857 13.6216L0 1.75177H7.60087L12.8069 8.67585L18.898 1.75177ZM17.5965 21.2225H19.6269L6.50759 3.8342H4.32104L17.5965 21.2225Z" fill="currentColor" data-astro-cid-xoyvwzjf="" />
                      </svg>
                      <span className="visually-hidden" data-astro-cid-xoyvwzjf="">
                        Link
                      </span>
                    </a>
                  </li>
                  <li data-astro-cid-xoyvwzjf="">
                    <a className="connect__link" href="#" target="_blank" rel="noopener" data-astro-cid-xoyvwzjf="">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" data-astro-cid-xoyvwzjf="">
                        <path d="M12.0268 5.8125C15.4018 5.8125 18.1875 8.59821 18.1875 11.9732C18.1875 15.4018 15.4018 18.1339 12.0268 18.1339C8.59821 18.1339 5.86607 15.4018 5.86607 11.9732C5.86607 8.59821 8.59821 5.8125 12.0268 5.8125ZM12.0268 15.9911C14.2232 15.9911 15.9911 14.2232 15.9911 11.9732C15.9911 9.77679 14.2232 8.00893 12.0268 8.00893C9.77679 8.00893 8.00893 9.77679 8.00893 11.9732C8.00893 14.2232 9.83036 15.9911 12.0268 15.9911ZM19.8482 5.59822C19.8482 4.79464 19.2054 4.15179 18.4018 4.15179C17.5982 4.15179 16.9554 4.79464 16.9554 5.59822C16.9554 6.40179 17.5982 7.04464 18.4018 7.04464C19.2054 7.04464 19.8482 6.40179 19.8482 5.59822ZM23.9196 7.04464C24.0268 9.02679 24.0268 14.9732 23.9196 16.9554C23.8125 18.8839 23.3839 20.5446 21.9911 21.9911C20.5982 23.3839 18.8839 23.8125 16.9554 23.9196C14.9732 24.0268 9.02679 24.0268 7.04464 23.9196C5.11607 23.8125 3.45536 23.3839 2.00893 21.9911C0.616071 20.5446 0.1875 18.8839 0.0803571 16.9554C-0.0267857 14.9732 -0.0267857 9.02679 0.0803571 7.04464C0.1875 5.11607 0.616071 3.40179 2.00893 2.00893C3.45536 0.616071 5.11607 0.1875 7.04464 0.0803571C9.02679 -0.0267857 14.9732 -0.0267857 16.9554 0.0803571C18.8839 0.1875 20.5982 0.616071 21.9911 2.00893C23.3839 3.40179 23.8125 5.11607 23.9196 7.04464ZM21.3482 19.0446C21.9911 17.4911 21.8304 13.7411 21.8304 11.9732C21.8304 10.2589 21.9911 6.50893 21.3482 4.90179C20.9196 3.88393 20.1161 3.02679 19.0982 2.65179C17.4911 2.00893 13.7411 2.16964 12.0268 2.16964C10.2589 2.16964 6.50893 2.00893 4.95536 2.65179C3.88393 3.08036 3.08036 3.88393 2.65179 4.90179C2.00893 6.50893 2.16964 10.2589 2.16964 11.9732C2.16964 13.7411 2.00893 17.4911 2.65179 19.0446C3.08036 20.1161 3.88393 20.9196 4.95536 21.3482C6.50893 21.9911 10.2589 21.8304 12.0268 21.8304C13.7411 21.8304 17.4911 21.9911 19.0982 21.3482C20.1161 20.9196 20.9732 20.1161 21.3482 19.0446Z" fill="currentColor" data-astro-cid-xoyvwzjf="" />
                      </svg>
                      <span className="visually-hidden" data-astro-cid-xoyvwzjf="">
                        Sprawdź
                      </span>
                    </a>
                  </li>
                  <li data-astro-cid-xoyvwzjf="">
                    <a className="connect__link" href="#" target="_blank" rel="noopener" data-astro-cid-xoyvwzjf="">
                      <svg width="24" height="24" viewBox="0 0 16 16" fill="none" aria-hidden="true" data-astro-cid-xoyvwzjf="">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" fill="currentColor" data-astro-cid-xoyvwzjf="" />
                      </svg>
                      <span className="visually-hidden" data-astro-cid-xoyvwzjf="">
                        Sprawdź
                      </span>
                    </a>
                  </li>
                  <li data-astro-cid-xoyvwzjf="">
                    <a className="connect__link" href="#" target="_blank" rel="noopener" data-astro-cid-xoyvwzjf="">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" data-astro-cid-xoyvwzjf="">
                        <path d="M23.4735 6.54167C24 8.29167 24 12.0417 24 12.0417C24 12.0417 24 15.75 23.4735 17.5417C23.2102 18.5417 22.3766 19.2917 21.3675 19.5417C19.4808 20 12.0219 20 12.0219 20C12.0219 20 4.5192 20 2.63254 19.5417C1.6234 19.2917 0.789762 18.5417 0.526508 17.5417C0 15.75 0 12.0417 0 12.0417C0 12.0417 0 8.29167 0.526508 6.54167C0.789762 5.54167 1.6234 4.75 2.63254 4.5C4.5192 4 12.0219 4 12.0219 4C12.0219 4 19.4808 4 21.3675 4.5C22.3766 4.75 23.2102 5.54167 23.4735 6.54167ZM9.5649 15.4167L15.7952 12.0417L9.5649 8.66667V15.4167Z" fill="currentColor" data-astro-cid-xoyvwzjf="" />
                      </svg>
                      <span className="visually-hidden" data-astro-cid-xoyvwzjf="">
                        YouTube
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
              <p className="transcript" data-astro-cid-xoyvwzjf="">
                <a className="transcript__link" href="#" target="_blank" rel="noopener" data-astro-cid-xoyvwzjf="">
                  <img width="16" height="17" loading="lazy" data-astro-cid-xoyvwzjf="" src="/theme/download.svg" alt="" />
                  Tytuł wpisu albo materiału
                </a>
              </p>
            </div>
          </div>
          <div className="single-cols__side" data-astro-cid-lo7nss5t="">
            <div className="sticky-box" data-astro-cid-qlkxpqgg="">
              <aside className="sticky-box__card" aria-labelledby="podcast-box-title" data-astro-cid-qlkxpqgg="">
                <div className="podcast-box__heading" data-astro-cid-unqaxcox="">
                  <h2 id="podcast-box-title" data-astro-cid-unqaxcox="">
                    Nagłówek
                  </h2>
                  <p data-astro-cid-unqaxcox="">
                    {"Tekst "}
                    <span data-astro-cid-unqaxcox="">
                      Wujo Kacper
                    </span>
                  </p>
                </div>
                <ul className="podcast-box__platforms" data-astro-cid-unqaxcox="">
                  <li data-astro-cid-unqaxcox="">
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-unqaxcox="">
                      <img width="24" height="24" loading="lazy" data-astro-cid-unqaxcox="" alt="" src={placeholder(24, 24, "")} />
                      Apple Podcasts
                    </a>
                  </li>
                  <li data-astro-cid-unqaxcox="">
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-unqaxcox="">
                      <img width="24" height="24" loading="lazy" data-astro-cid-unqaxcox="" alt="" src={placeholder(24, 24, "")} />
                      Spotify
                    </a>
                  </li>
                  <li data-astro-cid-unqaxcox="">
                    <a href="#" target="_blank" rel="noopener" data-astro-cid-unqaxcox="">
                      <img width="24" height="24" loading="lazy" data-astro-cid-unqaxcox="" alt="" src={placeholder(24, 24, "")} />
                      YouTube
                    </a>
                  </li>
                </ul>
                <div className="podcast-box__review" data-astro-cid-unqaxcox="">
                  <img width="119" height="24" loading="lazy" data-astro-cid-unqaxcox="" alt="" src={placeholder(119, 24, "")} />
                  <p data-astro-cid-unqaxcox="">
                    Tu wpisz kilka zdań na ten temat. Opisz, czego dotyczy ten fragment i komu się przyda.
                  </p>
                  <a className="link-arrow" href="#" target="_blank" rel="noopener" data-astro-cid-unqaxcox="">
                    Tu wpisz nagłówek sekcji
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </div>
        <div className="episode-promo" data-astro-cid-unqaxcox="">
          <section className="band band--hero podcast-promo podcast-promo--band" data-astro-cid-o22abgcx="">
            <div className="podcast-promo__cols" data-astro-cid-o22abgcx="">
              <div className="podcast-promo__phone" aria-hidden="true" data-astro-cid-o22abgcx="">
                <img width="824" height="1024" loading="lazy" data-astro-cid-o22abgcx="" alt="" src={placeholder(824, 1024, "Tu zdjęcie")} />
              </div>
              <div className="podcast-promo__text" data-astro-cid-o22abgcx="">
                <div className="podcast-promo__heading" data-astro-cid-o22abgcx="">
                  <h2 className="podcast-promo__title" data-astro-cid-o22abgcx="true">
                    Nagłówek
                  </h2>
                  <p className="podcast-promo__with" data-astro-cid-o22abgcx="">
                    <span data-astro-cid-o22abgcx="">
                      Tekst
                    </span>
                    {" Wujo Kacper"}
                  </p>
                </div>
                <p className="podcast-promo__blurb" data-astro-cid-o22abgcx="">
                  Opisz, czego dotyczy ten fragment i komu się przyda. Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów.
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
        </div>
        <div className="listen-next" data-astro-cid-unqaxcox="">
          <section className="carousel carousel--giant-top" aria-labelledby="listen-next-title" data-carousel="" data-astro-cid-oulirr76="">
            <div className="container carousel__head carousel__head--plain" data-astro-cid-oulirr76="">
              <div className="carousel__heading" data-astro-cid-oulirr76="">
                <h2 className="carousel__title carousel__title--plain" id="listen-next-title" data-astro-cid-oulirr76="">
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
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-04-08T11:56:40.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Dodaj konkretny przykład albo krótką historię. Wyjaśnij to prostymi słowami, tak jak na zajęciach
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-04-08T11:49:29.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-03-21T15:21:45.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-03-14T16:10:17.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-03-07T17:08:58.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-02-29T17:20:54.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Wyjaśnij to prostymi słowami, tak jak na zajęciach. Możesz tu podać liczby, wyniki albo opinie kursantów
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-02-22T17:02:54.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-02-15T16:26:33.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Możesz tu podać liczby, wyniki albo opinie kursantów. Ten akapit to miejsce na Twoje doświadczenia
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-02-08T16:28:13.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Tu wpisz dłuższy tytuł, który zajmie więcej niż jedną linijkę
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
                <li data-astro-cid-unqaxcox="">
                  <article className="media-card" data-astro-cid-hev3rk2g="">
                    <Link className="media-card__media" href="/podcast/example/" tabIndex={-1} aria-hidden="true" data-astro-cid-hev3rk2g="">
                      <img width="900" height="506" className="astro-hev3rk2g" loading="lazy" decoding="async" data-astro-cid-hev3rk2g="" alt="" src={placeholder(900, 506, "Tu zdjęcie")} />
                    </Link>
                    <div className="media-card__body" data-astro-cid-hev3rk2g="">
                      <p className="media-card__date" data-astro-cid-hev3rk2g="">
                        <time dateTime="2024-02-01T15:53:55.000Z" data-astro-cid-hev3rk2g="">
                          1 stycznia 2025
                        </time>
                      </p>
                      <h3 className="media-card__title" data-astro-cid-hev3rk2g="">
                        <Link href="/podcast/example/" data-astro-cid-hev3rk2g="">
                          Dłuższy nagłówek, który opisuje tę sekcję
                        </Link>
                      </h3>
                      <Link className="media-card__more link-arrow" href="/podcast/example/" data-astro-cid-hev3rk2g="">
                        Posłuchaj
                      </Link>
                    </div>
                  </article>
                </li>
              </ul>
            </div>
            <p className="carousel__more" data-astro-cid-oulirr76="">
              <Link className="btn btn--dark" href="/podcast/" data-astro-cid-oulirr76="">
                Dowiedz się więcej
              </Link>
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
