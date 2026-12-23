import { placeholder } from "@/lib/placeholder";

// Page content for /about/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function AboutPage() {
  return (
    <>
      <main id="main">
        <section className="band band--hero about-hero" data-astro-cid-ta2fbyqs="">
          <div className="about-hero__inner" data-astro-cid-ta2fbyqs="">
            <h1 className="about-hero__title" data-astro-cid-ta2fbyqs="">
              {"Cześć! "}
              <img className="about-hero__ali" width="130" height="147" loading="eager" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(130, 147, "Tu zdjęcie", "desk-1")} />
              {" Tu Wujo Kacper, przyjazny przewodnik po świecie wiedzy. "}
              <br data-astro-cid-ta2fbyqs="" />
              {"Tu możesz pytać, próbować "}
              <br data-astro-cid-ta2fbyqs="" />
              {"i popełniać błędy."}
            </h1>
            <div className="facts" data-astro-cid-ta2fbyqs="">
              <h2 className="facts__title" data-astro-cid-ta2fbyqs="">
                <span data-astro-cid-ta2fbyqs="">
                  Kim jest
                </span>
                {" Wujo Kacper?"}
              </h2>
              <div className="facts__cols" data-astro-cid-ta2fbyqs="">
                <ul className="facts__list" data-astro-cid-ta2fbyqs="">
                  <li data-astro-cid-ta2fbyqs="">
                    Potrafię wytłumaczyć trudne zagadnienie na kilka sposobów.
                  </li>
                  <li data-astro-cid-ta2fbyqs="">
                    Nie zawstydzam, kiedy ktoś czegoś nie rozumie.
                  </li>
                  <li data-astro-cid-ta2fbyqs="">
                    Potrafię żartować, ale wiem, kiedy trzeba potraktować sprawę poważnie.
                  </li>
                </ul>
                <ul className="facts__list" data-astro-cid-ta2fbyqs="">
                  <li data-astro-cid-ta2fbyqs="">
                    Pomagam przygotować się do egzaminów bez niepotrzebnego straszenia.
                  </li>
                  <li data-astro-cid-ta2fbyqs="">
                    Wspieram rozwój samodzielności i wiary we własne możliwości.
                  </li>
                  <li data-astro-cid-ta2fbyqs="">
                    Traktuję młodego człowieka z szacunkiem.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="journey" aria-labelledby="journey-title" data-astro-cid-ta2fbyqs="">
          <h2 className="journey__title" id="journey-title" data-astro-cid-ta2fbyqs="">
            <span className="journey__light" data-astro-cid-ta2fbyqs="">
              Edukacja, która jest
            </span>
            {" "}
            <br data-astro-cid-ta2fbyqs="" />
            <span className="journey__underline" data-astro-cid-ta2fbyqs="">
              po Twojej stronie
            </span>
          </h2>
          <div className="journey__cols" data-astro-cid-ta2fbyqs="">
            <div className="journey__text" data-astro-cid-ta2fbyqs="">
              <p data-astro-cid-ta2fbyqs="">
                Wujo Kacper to nowoczesna, ciepła i bezpieczna marka edukacyjna, która łączy kompetencje dobrego nauczyciela, energię starszego kumpla i podejście mentora.
              </p>
              <p data-astro-cid-ta2fbyqs="">
                To miejsce zarówno dla ucznia czwartej klasy, jak i dla ósmoklasisty czy maturzysty. Komunikacja jest ciepła, ale nie przesłodzona, a humor inteligentny, a nie infantylny.
              </p>
              <p data-astro-cid-ta2fbyqs="">
                Humor ma ułatwiać naukę, a nie zastępować kompetencje. Materiały mają być atrakcyjne wizualnie, ale przede wszystkim merytorycznie wartościowe.
              </p>
              <p data-astro-cid-ta2fbyqs="">
                Rodzice mogą mieć poczucie, że powierzają edukację swojego dziecka komuś kompetentnemu, odpowiedzialnemu i zaangażowanemu: indywidualne podejście do potrzeb ucznia, systematyczna praca i mierzalne postępy.
              </p>
              <p data-astro-cid-ta2fbyqs="">
                Nie ma głupich pytań. Są tylko rzeczy, które możemy razem zrozumieć.
              </p>
            </div>
            <div className="journey__image" data-astro-cid-ta2fbyqs="">
              <img width="831" height="1024" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(831, 1024, "Tu zdjęcie", "desk-2")} />
            </div>
          </div>
        </section>
        <section className="timeline" data-astro-cid-ta2fbyqs="" aria-label="Misja, wizja i wartości">
          <div className="timeline__item" data-astro-cid-ta2fbyqs="">
            <div className="timeline__date" data-astro-cid-ta2fbyqs="">
              <p data-astro-cid-ta2fbyqs="">
                Misja
              </p>
            </div>
            <div className="timeline__card" data-astro-cid-ta2fbyqs="">
              <div className="timeline__cols" data-astro-cid-ta2fbyqs="">
                <div className="timeline__text" data-astro-cid-ta2fbyqs="">
                  <p data-astro-cid-ta2fbyqs="">
                    Tworzymy przestrzeń, w której dzieci i młodzież mogą rozwijać wiedzę, kompetencje i pewność siebie, bez strachu przed popełnianiem błędów.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    Wujo Kacper to nie kolejna firma oferująca korepetycje, kursy i przygotowanie do egzaminów. To marka, którą dzieci i młodzież znają, lubią, której ufają i do której chcą wracać.
                  </p>
                </div>
                <div className="timeline__icon" data-astro-cid-ta2fbyqs="">
                  <img width="144" height="144" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(144, 144, "Tu ikona", "desk-3")} />
                </div>
              </div>
            </div>
          </div>
          <div className="timeline__item" data-astro-cid-ta2fbyqs="">
            <div className="timeline__date" data-astro-cid-ta2fbyqs="">
              <p data-astro-cid-ta2fbyqs="">
                Wizja
              </p>
            </div>
            <div className="timeline__card" data-astro-cid-ta2fbyqs="">
              <div className="timeline__cols" data-astro-cid-ta2fbyqs="">
                <div className="timeline__text" data-astro-cid-ta2fbyqs="">
                  <p data-astro-cid-ta2fbyqs="">
                    Chcemy być jedną z najbardziej rozpoznawalnych i lubianych nowoczesnych marek edukacyjnych w Polsce.
                  </p>
                </div>
                <div className="timeline__icon" data-astro-cid-ta2fbyqs="">
                  <img width="144" height="144" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(144, 144, "Tu ikona", "desk-4")} />
                </div>
              </div>
            </div>
          </div>
          <div className="timeline__item" data-astro-cid-ta2fbyqs="">
            <div className="timeline__date" data-astro-cid-ta2fbyqs="">
              <p data-astro-cid-ta2fbyqs="">
                Wartości
              </p>
            </div>
            <div className="timeline__card" data-astro-cid-ta2fbyqs="">
              <div className="timeline__cols" data-astro-cid-ta2fbyqs="">
                <div className="timeline__text" data-astro-cid-ta2fbyqs="">
                  <p data-astro-cid-ta2fbyqs="">
                    <strong>Bezpieczeństwo.</strong> Możesz pytać, próbować i popełniać błędy.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    <strong>Zrozumienie.</strong> Nie uczymy tylko zapamiętywania. Pomagamy rozumieć.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    <strong>Radość.</strong> Nauka może być ciekawa, angażująca i satysfakcjonująca.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    <strong>Rozwój.</strong> Każdy ma swoje tempo i własną drogę do celu.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    <strong>Odpowiedzialność.</strong> Profesjonalizm, uczciwość i realna troska o młodych ludzi.
                  </p>
                </div>
                <div className="timeline__icon" data-astro-cid-ta2fbyqs="">
                  <img width="144" height="144" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(144, 144, "Tu ikona", "desk-5")} />
                </div>
              </div>
            </div>
          </div>
          <div className="timeline__item" data-astro-cid-ta2fbyqs="">
            <div className="timeline__date" data-astro-cid-ta2fbyqs="">
              <p data-astro-cid-ta2fbyqs="">
                Manifest
              </p>
            </div>
            <div className="timeline__card" data-astro-cid-ta2fbyqs="">
              <div className="timeline__cols" data-astro-cid-ta2fbyqs="">
                <div className="timeline__text" data-astro-cid-ta2fbyqs="">
                  <p data-astro-cid-ta2fbyqs="">
                    Wierzymy, że każdy może się nauczyć.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    Nie wierzymy w głupie pytania. Nie wierzymy w to, że jedna ocena określa możliwości człowieka. Nie wierzymy, że nauka musi wiązać się ze stresem i strachem.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    Wierzymy w ciekawość, cierpliwość, rozwój i małe sukcesy.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    Wiemy, że każdy uczy się inaczej. Dlatego szukamy sposobów, a nie powodów, dla których coś miałoby się nie udać.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    Nie obiecujemy drogi bez trudności. Obiecujemy wsparcie, zrozumienie i zaangażowanie.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    Bo edukacja to nie tylko wyniki. To również pewność siebie, samodzielność i odwaga do odkrywania świata.
                  </p>
                </div>
                <div className="timeline__icon" data-astro-cid-ta2fbyqs="">
                  <img width="144" height="144" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(144, 144, "Tu ikona", "desk-6")} />
                </div>
              </div>
            </div>
          </div>
          <div className="timeline__item" data-astro-cid-ta2fbyqs="">
            <div className="timeline__date" data-astro-cid-ta2fbyqs="">
              <p data-astro-cid-ta2fbyqs="">
                Tu i teraz
              </p>
            </div>
            <div className="timeline__card" data-astro-cid-ta2fbyqs="">
              <div className="timeline__cols" data-astro-cid-ta2fbyqs="">
                <div className="timeline__text" data-astro-cid-ta2fbyqs="">
                  <p data-astro-cid-ta2fbyqs="">
                    Tu możesz pytać. Tu możesz próbować. Tu jesteś ważny.
                  </p>
                  <p data-astro-cid-ta2fbyqs="">
                    Wujo Kacper. Tu nauka jest po Twojej stronie.
                  </p>
                  <figure className="timeline__video" data-astro-cid-ta2fbyqs="">
                    <div className="timeline__frame" data-astro-cid-ta2fbyqs="">
                      <iframe loading="lazy" data-astro-cid-ta2fbyqs="" srcDoc={"<!doctype html><body style=\"margin:0;height:100vh;display:grid;place-items:center;background:#ddd0bf;color:#47414d;font:600 18px system-ui,sans-serif\">Tu Twój film</body>"} title="Tu Twój film" />
                    </div>
                  </figure>
                </div>
                <div className="timeline__icon" data-astro-cid-ta2fbyqs="">
                  <img width="144" height="144" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(144, 144, "Tu ikona", "desk-7")} />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="media" aria-labelledby="media-title" data-astro-cid-ta2fbyqs="">
          <div className="media__head" data-astro-cid-ta2fbyqs="">
            <h2 className="media__title" id="media-title" data-astro-cid-ta2fbyqs="">
              Pisali o mnie
            </h2>
            <p className="media__intro" data-astro-cid-ta2fbyqs="">
              Tu dodaj miejsca, w których pojawił się Wujo Kacper.
            </p>
          </div>
          <ul className="media__grid" data-astro-cid-ta2fbyqs="">
            <li data-astro-cid-ta2fbyqs="">
              <a href="#" target="_blank" rel="noopener" data-astro-cid-ta2fbyqs="">
                <img width="756" height="320" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(756, 320, "Logo")} />
              </a>
            </li>
            <li data-astro-cid-ta2fbyqs="">
              <a href="#" target="_blank" rel="noopener" data-astro-cid-ta2fbyqs="">
                <img width="756" height="320" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(756, 320, "Logo")} />
              </a>
            </li>
            <li data-astro-cid-ta2fbyqs="">
              <a href="#" target="_blank" rel="noopener" data-astro-cid-ta2fbyqs="">
                <img width="756" height="320" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(756, 320, "Logo")} />
              </a>
            </li>
            <li data-astro-cid-ta2fbyqs="">
              <a href="#" target="_blank" rel="noopener" data-astro-cid-ta2fbyqs="">
                <img width="756" height="320" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(756, 320, "Tu zdjęcie", "desk-8")} />
              </a>
            </li>
            <li data-astro-cid-ta2fbyqs="">
              <a href="#" target="_blank" rel="noopener" data-astro-cid-ta2fbyqs="">
                <img width="756" height="320" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(756, 320, "Tu zdjęcie", "desk-9")} />
              </a>
            </li>
            <li data-astro-cid-ta2fbyqs="">
              <a href="#" target="_blank" rel="noopener" data-astro-cid-ta2fbyqs="">
                <img width="756" height="320" loading="lazy" data-astro-cid-ta2fbyqs="" alt="" src={placeholder(756, 320, "Tu zdjęcie", "desk-10")} />
              </a>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
