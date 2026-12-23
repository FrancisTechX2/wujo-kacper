import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /topic-5/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function Topic5Page() {
  return (
    <>
      <main id="main">
        <section className="band band--hero archive-hero" data-astro-cid-a4a2g2td="">
          <div className="archive-hero__cols" data-astro-cid-a4a2g2td="">
            <div className="archive-hero__text" data-astro-cid-a4a2g2td="">
              <h1 className="archive-hero__title" data-astro-cid-a4a2g2td="">
                Wujo poleca
              </h1>
              <p className="archive-hero__desc archive-hero__desc--medium" data-astro-cid-a4a2g2td="">
                Materiały edukacyjne, produkty, książki i narzędzia wspomagające naukę.
              </p>
            </div>
            <div className="archive-hero__art archive-hero__art--inline" data-astro-cid-a4a2g2td="">
              <img width="956" height="740" style={{ maxWidth: "956px" }} loading="eager" fetchPriority="high" data-astro-cid-a4a2g2td="" alt="" src={placeholder(956, 740, "Tu zdjęcie", "desk-1")} />
            </div>
          </div>
        </section>
        <div className="hub-intro" data-astro-cid-h6iwibqe="">
          <div className="hub-intro__main prose" data-astro-cid-h6iwibqe="">
            <h2>
              Wujo poleca
            </h2>
            {" "}
            <p>
              Tu zbieram rzeczy, które naprawdę pomagają w nauce i z których sam korzystam na zajęciach. Zwykły minutnik kuchenny to świetny pomocnik: nastawiasz dwadzieścia pięć minut i wiesz, kiedy przerwa.
            </p>
            {" "}
            <p>
              Kartki do fiszek są tanie, lekkie i działają lepiej niż niejedna aplikacja. Zeszyt w kratkę to podstawa geometrii. Rysunek od linijki naprawdę ułatwia liczenie. Kolorowe zakreślacze pomagają, ale tylko wtedy, gdy zaznaczasz mało, a nie całą stronę.
            </p>
            {" "}
            <p>
              Dobra lampka przy biurku to mniej zmęczone oczy i więcej siły na naukę. Z książek polecam lektury, które da się czytać dla przyjemności, a nie tylko na ocenę.
            </p>
          </div>
        </div>
        <section className="hub-gear" aria-labelledby="hub-gear-0" data-astro-cid-h6iwibqe="">
          <h2 className="hub-gear__title" id="hub-gear-0" data-astro-cid-h6iwibqe="">
            Minutnik kuchenny, czyli najprostszy trener skupienia
          </h2>
          <div className="hub-gear__list" data-astro-cid-h6iwibqe="">
            <div className="hub-gear__card" data-astro-cid-h6iwibqe="">
              <div className="hub-gear__art" data-astro-cid-h6iwibqe="">
                <img width="600" height="600" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(600, 600, "Tu zdjęcie", "desk-2")} />
              </div>
              <div className="hub-gear__text prose" data-astro-cid-h6iwibqe="">
                <h2 data-astro-cid-h6iwibqe="">
                  Fiszki z kartek: jak je robić i jak z nich korzystać
                </h2>
                <p>
                  Gry planszowe z liczeniem to matematyka, której nikt nie nazywa matematyką. Niczego tu nie polecam za pieniądze. Jeśli kiedyś się to zmieni, napiszę o tym wprost. Masz coś, co pomaga ci w nauce? Napisz, może trafi na tę listę. Tu zbieram rzeczy, które naprawdę pomagają w nauce i z których sam korzystam na zajęciach.
                </p>
              </div>
            </div>
            <div className="hub-gear__card" data-astro-cid-h6iwibqe="">
              <div className="hub-gear__art" data-astro-cid-h6iwibqe="">
                <img width="600" height="600" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(600, 600, "Tu zdjęcie", "desk-3")} />
              </div>
              <div className="hub-gear__text prose" data-astro-cid-h6iwibqe="">
                <h2 data-astro-cid-h6iwibqe="">
                  Najnowsze polecajki
                </h2>
                <p>
                  Zwykły minutnik kuchenny to świetny pomocnik: nastawiasz dwadzieścia pięć minut i wiesz, kiedy przerwa. Kartki do fiszek są tanie, lekkie i działają lepiej niż niejedna aplikacja. Zeszyt w kratkę to podstawa geometrii. Rysunek od linijki naprawdę ułatwia liczenie.
                </p>
              </div>
            </div>
            <div className="hub-gear__card" data-astro-cid-h6iwibqe="">
              <div className="hub-gear__art" data-astro-cid-h6iwibqe="">
                <img width="600" height="600" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(600, 600, "Tu zdjęcie", "desk-4")} />
              </div>
              <div className="hub-gear__text prose" data-astro-cid-h6iwibqe="">
                <h2 data-astro-cid-h6iwibqe="">
                  Zeszyt w kratkę i linijka: niedoceniany duet
                </h2>
                <p>
                  Kolorowe zakreślacze pomagają, ale tylko wtedy, gdy zaznaczasz mało, a nie całą stronę. Dobra lampka przy biurku to mniej zmęczone oczy i więcej siły na naukę. Z książek polecam lektury, które da się czytać dla przyjemności, a nie tylko na ocenę. Gry planszowe z liczeniem to matematyka, której nikt nie nazywa matematyką.
                </p>
              </div>
            </div>
            <div className="hub-gear__card" data-astro-cid-h6iwibqe="">
              <div className="hub-gear__art" data-astro-cid-h6iwibqe="">
                <img width="600" height="600" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(600, 600, "Tu zdjęcie", "desk-5")} />
              </div>
              <div className="hub-gear__text prose" data-astro-cid-h6iwibqe="">
                <h2 data-astro-cid-h6iwibqe="">
                  Na biurko
                </h2>
                <p>
                  {"Niczego tu nie polecam za pieniądze. Jeśli kiedyś się to zmieni, napiszę o tym wprost. Masz coś, co pomaga ci w nauce? Napisz, może trafi na tę listę. "}
                  <a href="#" target="_blank" rel="noopener nofollow">
                    {"Sprawdź "}
                  </a>
                  {" "}
                  Tu zbieram rzeczy, które naprawdę pomagają w nauce i z których sam korzystam na zajęciach. Zwykły minutnik kuchenny to świetny pomocnik: nastawiasz dwadzieścia pięć minut i wiesz, kiedy przerwa. Kartki do fiszek są tanie, lekkie i działają lepiej niż niejedna aplikacja.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="hub-gear" aria-labelledby="hub-gear-1" data-astro-cid-h6iwibqe="">
          <h2 className="hub-gear__title" id="hub-gear-1" data-astro-cid-h6iwibqe="">
            Gry planszowe, w których liczy się liczenie
          </h2>
          <div className="hub-gear__list" data-astro-cid-h6iwibqe="">
            <div className="hub-gear__card" data-astro-cid-h6iwibqe="">
              <div className="hub-gear__art" data-astro-cid-h6iwibqe="">
                <img width="600" height="600" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(600, 600, "Tu zdjęcie", "desk-6")} />
              </div>
              <div className="hub-gear__text prose" data-astro-cid-h6iwibqe="">
                <h2 data-astro-cid-h6iwibqe="">
                  Lektury, które da się czytać dla przyjemności
                </h2>
                <p>
                  Zeszyt w kratkę to podstawa geometrii. Rysunek od linijki naprawdę ułatwia liczenie. Kolorowe zakreślacze pomagają, ale tylko wtedy, gdy zaznaczasz mało, a nie całą stronę.
                </p>
                {" "}
                <p>
                  Dobra lampka przy biurku to mniej zmęczone oczy i więcej siły na naukę. Z książek polecam lektury, które da się czytać dla przyjemności, a nie tylko na ocenę.
                </p>
              </div>
            </div>
            <div className="hub-gear__card" data-astro-cid-h6iwibqe="">
              <div className="hub-gear__art" data-astro-cid-h6iwibqe="">
                <img width="600" height="600" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(600, 600, "Tu zdjęcie", "desk-7")} />
              </div>
              <div className="hub-gear__text prose" data-astro-cid-h6iwibqe="">
                <h2 data-astro-cid-h6iwibqe="">
                  Wujo poleca
                </h2>
                <p>
                  Gry planszowe z liczeniem to matematyka, której nikt nie nazywa matematyką. Niczego tu nie polecam za pieniądze. Jeśli kiedyś się to zmieni, napiszę o tym wprost.
                </p>
                {" "}
                <p>
                  Masz coś, co pomaga ci w nauce? Napisz, może trafi na tę listę. Tu zbieram rzeczy, które naprawdę pomagają w nauce i z których sam korzystam na zajęciach.
                </p>
              </div>
            </div>
            <div className="hub-gear__card" data-astro-cid-h6iwibqe="">
              <div className="hub-gear__art" data-astro-cid-h6iwibqe="">
                <img width="600" height="600" loading="lazy" decoding="async" data-astro-cid-h6iwibqe="" alt="" src={placeholder(600, 600, "Tu zdjęcie", "desk-8")} />
              </div>
              <div className="hub-gear__text prose" data-astro-cid-h6iwibqe="">
                <h2 data-astro-cid-h6iwibqe="">
                  Najnowsze polecajki
                </h2>
                <p>
                  {"Zwykły minutnik kuchenny to świetny pomocnik: nastawiasz dwadzieścia pięć minut i wiesz, kiedy przerwa. Kartki do fiszek są tanie, lekkie i działają lepiej niż niejedna aplikacja. Zeszyt w kratkę to podstawa geometrii. Rysunek od linijki naprawdę ułatwia liczenie. "}
                  <a href="#" target="_blank" rel="noopener nofollow">
                    Link
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="hub-posts" aria-labelledby="hub-posts-title" data-astro-cid-h6iwibqe="">
          <h2 className="hub-posts__title" id="hub-posts-title" data-astro-cid-h6iwibqe="">
            Na biurko
          </h2>
          <div className="hub-posts__grid" data-astro-cid-h6iwibqe="">
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Lampka przy biurku: drobiazg, który zmienia dużo
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2018-02-12T13:31:27.000Z" data-astro-cid-jyep6blv="">
                    12 lutego 2018
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Kolorowe zakreślacze pomagają, ale tylko wtedy, gdy zaznaczasz mało, a nie całą stronę. Dobra lampka przy biurku to mniej zmęczone oczy i więcej siły na naukę.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                    Czytaj dalej
                  </Link>
                </div>
              </div>
            </article>
            <article className="post-card post-card--grid" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
              <div className="post-card__body" data-astro-cid-jyep6blv="">
                <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                  Wujo poleca
                </h3>
                <p className="post-card__date" data-astro-cid-jyep6blv="">
                  <time dateTime="2017-02-02T13:22:56.000Z" data-astro-cid-jyep6blv="">
                    2 lutego 2017
                  </time>
                </p>
                <div className="post-card__text" data-astro-cid-jyep6blv="">
                  <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                    Z książek polecam lektury, które da się czytać dla przyjemności, a nie tylko na ocenę. Gry planszowe z liczeniem to matematyka, której nikt nie nazywa matematyką.
                  </p>
                  <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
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
