import { placeholder } from "@/lib/placeholder";
import Link from "next/link";

// Skip link and site header: logo, nav, "Baza wiedzy" mega menu, CTA.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <header className="site-header" data-astro-cid-nen7h5rs="">
        <div className="site-header__inner" data-astro-cid-nen7h5rs="">
          <Link className="site-header__logo" href="/" data-astro-cid-nen7h5rs="" aria-label="Strona główna">
            <img width="180" height="52" data-astro-cid-nen7h5rs="" alt="Wujo Kacper" src={placeholder(180, 52, "WUJO KACPER")} />
          </Link>
          <div className="site-header__menu" data-astro-cid-nen7h5rs="">
            <Link className="btn site-header__cta site-header__cta--tablet" data-astro-cid-nen7h5rs="" href="/#classes">
              Zapisz się na lekcje
            </Link>
            <button className="site-header__toggle" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="site-nav" data-nav-open="" data-astro-cid-nen7h5rs="" aria-label="Otwórz menu">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" data-astro-cid-nen7h5rs="">
                <path d="M5 5v1.5h14V5H5z" data-astro-cid-nen7h5rs="" />
                <path d="M5 12.8h14v-1.5H5v1.5z" data-astro-cid-nen7h5rs="" />
                <path d="M5 19h14v-1.5H5V19z" data-astro-cid-nen7h5rs="" />
              </svg>
            </button>
            <div className="site-nav" id="site-nav" data-nav="" data-astro-cid-nen7h5rs="">
              <div className="site-nav__dialog" data-astro-cid-nen7h5rs="">
                <button className="site-nav__close" type="button" data-nav-close="" data-astro-cid-nen7h5rs="" aria-label="Zamknij menu">
                  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" data-astro-cid-nen7h5rs="">
                    <path d="m13.06 12 6.47-6.47-1.06-1.06L12 10.94 5.53 4.47 4.47 5.53 10.94 12l-6.47 6.47 1.06 1.06L12 13.06l6.47 6.47 1.06-1.06L13.06 12Z" data-astro-cid-nen7h5rs="" />
                  </svg>
                </button>
                <nav className="site-nav__content" data-astro-cid-nen7h5rs="" aria-label="Menu główne">
                  <ul className="site-nav__list" data-astro-cid-nen7h5rs="">
                    <li data-astro-cid-nen7h5rs="">
                      <Link className="site-nav__link" data-astro-cid-nen7h5rs="" href="/#about">
                        O mnie
                      </Link>
                    </li>
                    <li className="site-nav__item--mega" data-astro-cid-nen7h5rs="">
                      <button className="site-nav__link site-nav__mega-toggle" type="button" aria-expanded="false" aria-controls="mega-menu" data-mega-toggle="" data-astro-cid-nen7h5rs="">
                        Baza wiedzy
                        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" data-astro-cid-nen7h5rs="">
                          <path d="M1.5 4L6 8l4.5-4" stroke="currentColor" strokeWidth="1.5" data-astro-cid-nen7h5rs="" />
                        </svg>
                      </button>
                      <div className="mega" id="mega-menu" data-mega="" data-astro-cid-nen7h5rs="">
                        <div className="mega__panel" data-astro-cid-nen7h5rs="">
                          <p className="mega__title" data-astro-cid-nen7h5rs="">
                            Baza wiedzy
                          </p>
                          <div className="mega__cols" data-astro-cid-nen7h5rs="">
                            <div className="mega__col" data-astro-cid-nen7h5rs="">
                              <p className="mega__heading" data-astro-cid-nen7h5rs="">
                                Według rodzaju:
                              </p>
                              <ul className="mega__list" data-astro-cid-nen7h5rs="">
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/free-resources/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Artykuły
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/book-notes/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Notatki z książek
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/videos/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Filmy
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/podcast/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Podcast
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/newsletter/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Newsletter
                                    </span>
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="mega__col" data-astro-cid-nen7h5rs="">
                              <p className="mega__heading" data-astro-cid-nen7h5rs="">
                                Według tematu:
                              </p>
                              <ul className="mega__list" data-astro-cid-nen7h5rs="">
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/topic-1/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Wujo tłumaczy
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/topic-2/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Pogadajmy z Wujem
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/topic-3/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Misja: Egzamin
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/topic-4/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Nauka bez spiny
                                    </span>
                                  </Link>
                                </li>
                                <li data-astro-cid-nen7h5rs="">
                                  <Link href="/topic-5/" data-astro-cid-nen7h5rs="">
                                    <img width="32" height="30" loading="lazy" data-astro-cid-nen7h5rs="" alt="" src={placeholder(32, 30, "")} />
                                    <span data-astro-cid-nen7h5rs="">
                                      Wujo poleca
                                    </span>
                                  </Link>
                                </li>
                              </ul>
                              <p className="mega__all" data-astro-cid-nen7h5rs="">
                                <Link className="link-arrow" href="/free-resources/" data-astro-cid-nen7h5rs="">
                                  wszystkie kategorie
                                </Link>
                              </p>
                            </div>
                          </div>
                          <button className="mega__close" type="button" data-mega-close="" data-astro-cid-nen7h5rs="" aria-label="Zamknij menu">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" data-astro-cid-nen7h5rs="">
                              <path d="m13.06 12 6.47-6.47-1.06-1.06L12 10.94 5.53 4.47 4.47 5.53 10.94 12l-6.47 6.47 1.06 1.06L12 13.06l6.47 6.47 1.06-1.06L13.06 12Z" data-astro-cid-nen7h5rs="" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </li>
                    <li data-astro-cid-nen7h5rs="">
                      <Link className="site-nav__link" rel="noopener" data-astro-cid-nen7h5rs="" href="/#classes">
                        Lekcje
                      </Link>
                    </li>
                  </ul>
                  <ul className="site-nav__list" data-astro-cid-nen7h5rs="">
                    <li data-astro-cid-nen7h5rs="">
                      <Link className="site-nav__link" rel="noopener" data-astro-cid-nen7h5rs="" href="/#materials">
                        Sklep
                      </Link>
                    </li>
                  </ul>
                  <Link className="btn site-header__cta site-header__cta--main" data-astro-cid-nen7h5rs="" href="/#classes">
                    Zapisz się na lekcje
                  </Link>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
