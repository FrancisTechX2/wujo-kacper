import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /book-notes/example/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function BookNotePage() {
  return (
    <>
      <main id="main">
        <section className="page-hero band band--hero page-hero--book page-hero--wave" data-astro-cid-75ysl5lo="">
          <div className="container page-hero__inner" data-astro-cid-75ysl5lo="">
            <div className="page-hero__text" data-astro-cid-75ysl5lo="">
              <p className="page-hero__chips" data-astro-cid-75ysl5lo="">
                <Link className="chip chip--accent" href="/book-notes/" data-astro-cid-75ysl5lo="">
                  Notatki z&nbsp;książek
                </Link>
                <a className="chip chip--tertiary" href="#" data-astro-cid-75ysl5lo="">
                  Wujo tłumaczy
                </a>
              </p>
              <h1 className="page-hero__title" data-astro-cid-75ysl5lo="">
                Atomowe nawyki – James Clear
              </h1>
              <div className="page-hero__meta" data-astro-cid-75ysl5lo="">
                <img className="page-hero__avatar" width="60" height="60" loading="lazy" data-astro-cid-75ysl5lo="" alt="" src={placeholder(60, 60, "")} />
                <span className="page-hero__author" data-astro-cid-75ysl5lo="">
                  Wujo Kacper
                </span>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <time dateTime="2021-08-25T12:13:25.000Z" data-astro-cid-75ysl5lo="">
                  25 sierpnia 2021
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
            </div>
            <div className="book-cover" data-astro-cid-7mgcjfgi="">
              <img width="640" height="965" className="astro-7mgcjfgi" loading="eager" fetchPriority="high" data-astro-cid-7mgcjfgi="" alt="" src={placeholder(640, 965, "Tu zdjęcie", "book-1")} />
            </div>
          </div>
        </section>
        <div className="single-cols single-cols--reverse" data-astro-cid-lo7nss5t="">
          <div className="single-cols__main" data-astro-cid-lo7nss5t="">
            <div className="book-main" data-astro-cid-7mgcjfgi="">
              <div className="prose">
                <p>
                  <a href="#" target="_blank" rel="noopener">
                    Książka w trzech zdaniach
                  </a>
                </p>
                <figure className="embed embed--video">
                  <iframe loading="lazy" srcDoc={"<!doctype html><body style=\"margin:0;height:100vh;display:grid;place-items:center;background:#ddd0bf;color:#47414d;font:600 18px system-ui,sans-serif\">Tu Twój film</body>"} title="Tu Twój film" />
                </figure>
                <h2 id="najwazniejsze-mysli">
                  Najważniejsze myśli
                </h2>
                <ol>
                  <li>
                    Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
                  </li>
                  <li>
                    Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów.
                  </li>
                  <li>
                    Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty.
                  </li>
                </ol>
                <h2 id="nowa-psychologia-sukcesu-carol-s-dweck">
                  Nowa psychologia sukcesu – Carol S. Dweck
                </h2>
                <p>
                  Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”. Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek.
                </p>
                <h2 id="co-zmienila-w-mojej-pracy">
                  Co zmieniła w mojej pracy
                </h2>
                <p>
                  {"Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. "}
                  <a href="#">
                    Zobacz więcej
                  </a>
                  {" "}
                  Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu.
                </p>
                <ul>
                  <li>
                    Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi.
                  </li>
                  <li>
                    Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia.
                  </li>
                  <li>
                    Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu.
                  </li>
                  <li>
                    Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów.
                  </li>
                </ul>
                <h2 id="jak-mowic-zeby-dzieci-nas-sluchaly-adele-faber-elaine-mazlish">
                  Jak mówić, żeby dzieci nas słuchały – Adele Faber, Elaine Mazlish
                </h2>
                <ul>
                  <li>
                    To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce.
                  </li>
                  <li>
                    Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty.
                  </li>
                  <li>
                    James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów.
                  </li>
                  <li>
                    Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty.
                  </li>
                </ul>
                <h2 id="dla-kogo-jest-ta-ksiazka">
                  Dla kogo jest ta książka
                </h2>
                <blockquote>
                  Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </blockquote>
                <blockquote>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być.
                </blockquote>
                <blockquote>
                  Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę.
                </blockquote>
                <h2 id="wiecej-notatek">
                  Więcej notatek
                </h2>
                <h3>
                  Gdzie ją znaleźć
                </h3>
                <blockquote>
                  <em>
                    Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu.
                  </em>
                </blockquote>
                <p>
                  Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia.
                </p>
                <h3>
                  Nigdy dwa razy pod rząd
                </h3>
                <p>
                  {"To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. "}
                  <strong>
                    Mały Książę – Antoine de Saint-Exupéry
                  </strong>
                  {" "}
                  Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu.
                </p>
                <ol>
                  <li>
                    <strong>
                      {"Telefon w drugim pokoju "}
                    </strong>
                    {" "}
                    Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów.
                  </li>
                  <li>
                    <strong>
                      Dwadzieścia pięć minut nauki, pięć minut przerwy
                    </strong>
                    {" Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”."}
                  </li>
                  <li>
                    <strong>
                      Jedno zadanie naraz
                    </strong>
                    {" Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę."}
                  </li>
                  <li>
                    <strong>
                      Hobbit, czyli tam i z powrotem – J.R.R. Tolkien
                    </strong>
                    {" Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu."}
                  </li>
                </ol>
                <h3>
                  Co biorę na zajęcia
                </h3>
                <blockquote>
                  <em>
                    Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
                  </em>
                </blockquote>
                <p>
                  Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być.
                </p>
                <blockquote>
                  <em>
                    Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi.
                  </em>
                </blockquote>
                <h3>
                  Dzieci z Bullerbyn – Astrid Lindgren
                </h3>
                <p>
                  Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu.
                </p>
                <p>
                  Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu.
                </p>
                <p>
                  Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
                </p>
                <p>
                  Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym.
                </p>
                <p>
                  Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”. Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek.
                </p>
                <p>
                  Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu.
                </p>
                <blockquote>
                  <em>
                    Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi.
                  </em>
                </blockquote>
                <h3>
                  Ania z Zielonego Wzgórza – Lucy Maud Montgomery
                </h3>
                <p>
                  Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów.
                </p>
                <p>
                  To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty.
                </p>
                <p>
                  James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów.
                </p>
                <p>
                  Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty.
                </p>
                <p>
                  Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być.
                </p>
                <ul>
                  <li>
                    Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę.
                  </li>
                  <li>
                    Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu.
                  </li>
                  <li>
                    Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi.
                  </li>
                </ul>
                <p>
                  Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu.
                </p>
                <ul>
                  <li>
                    Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów.
                  </li>
                  <li>
                    To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce.
                  </li>
                  <li>
                    Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu.
                  </li>
                  <li>
                    Powtórka po jednym dniu
                  </li>
                  <li>
                    Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty.
                  </li>
                  <li>
                    James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
                  </li>
                </ul>
                <p>
                  Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym.
                </p>
                <blockquote>
                  <em>
                    Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”. Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek.
                  </em>
                </blockquote>
                <blockquote>
                  <em>
                    Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę.
                  </em>
                </blockquote>
                <p>
                  Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia.
                </p>
                <p>
                  Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty.
                </p>
                <p>
                  James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów.
                </p>
                <p>
                  Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  <em>
                    Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek.
                  </em>
                </p>
                <p>
                  Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi.
                </p>
                <blockquote>
                  <em>
                    Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów.
                  </em>
                </blockquote>
                <p>
                  To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
                </p>
                <p>
                  <strong>
                    Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym.
                  </strong>
                </p>
                <p>
                  Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę.
                </p>
                <p>
                  Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia.
                </p>
                <p>
                  Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce.
                </p>
                <p>
                  Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę.
                </p>
                <p>
                  Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia.
                </p>
                <p>
                  Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu.
                </p>
                <p>
                  Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów.
                </p>
                <p>
                  Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi.
                </p>
                <p>
                  Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu.
                </p>
                <p>
                  Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym.
                </p>
                <p>
                  Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”. Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być.
                </p>
                <p>
                  Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce.
                </p>
                <p>
                  Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym.
                </p>
                <p>
                  Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”. Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być. Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę.
                </p>
                <p>
                  Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty.
                </p>
                <p>
                  James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty.
                </p>
                <p>
                  Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”. Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być.
                </p>
                <p>
                  Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi.
                </p>
                <p>
                  Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu.
                </p>
                <p>
                  Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
                </p>
                <p>
                  Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty.
                </p>
                <p>
                  Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”. Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być.
                </p>
                <p>
                  Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia.
                </p>
                <p>
                  Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu. Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce. Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu.
                </p>
                <blockquote>
                  Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę.
                </blockquote>
                <p>
                  Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów. Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek. Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być.
                </p>
                <p>
                  Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę. Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. Złe nawyki łatwiej przerwać, kiedy uczynimy je niewidocznymi, nieatrakcyjnymi i trudnymi. Śledzenie nawyków, na przykład krzyżyki w kalendarzu, daje małą satysfakcję każdego dnia. Zasada „nigdy dwa razy pod rząd” pomaga wrócić na tor po gorszym dniu.
                </p>
                <p>
                  Co z tego biorę na zajęcia: małe kroki, codzienność i zauważanie postępów. To dobra lektura dla starszych uczniów i dla rodziców, którzy chcą pomóc dziecku w regularnej nauce.
                </p>
                <p>
                  Czyta się szybko, a przykłady z życia sprawiają, że łatwo zastosować je od razu. Atomowe nawyki to książka o tym, jak małe zmiany dają duże efekty. James Clear pokazuje, że poprawa o jeden procent dziennie po roku daje ogromną różnicę. Najważniejsza myśl: nie wznosimy się do poziomu naszych celów, tylko opadamy do poziomu naszych systemów.
                </p>
                <p>
                  Autor proponuje cztery prawa zmiany zachowania: uczyń to oczywistym, atrakcyjnym, łatwym i satysfakcjonującym. Zasada dwóch minut mówi, że nowy nawyk na początku powinien zajmować mniej niż dwie minuty. Zamiast „będę się uczyć godzinę dziennie” lepiej zacząć od „otworzę zeszyt i przeczytam jedno zadanie”.
                </p>
                <p>
                  Łączenie nawyków polega na doklejeniu nowego zachowania do starego: po umyciu zębów powtarzam pięć słówek.
                </p>
                <ul>
                  <li>
                    <Link href="/book-notes/example/">
                      Pułapki myślenia – Daniel Kahneman
                    </Link>
                    {" Clear dużo pisze o tożsamości: zamiast skupiać się na wyniku, warto myśleć o tym, kim chcemy być."}
                  </li>
                  <li>
                    <Link href="/book-notes/example/">
                      Atomowe nawyki – James Clear
                    </Link>
                    {" Uczeń, który mówi „jestem osobą, która codziennie czyta”, ma łatwiej niż ten, który tylko chce przeczytać lekturę."}
                  </li>
                </ul>
                <p>
                  {"Otoczenie ma większy wpływ niż silna wola. Telefon w drugim pokoju to połowa sukcesu. "}
                  <a href="#" target="_blank" rel="noopener">
                    Książka w trzech zdaniach
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
          <div className="single-cols__side" data-astro-cid-lo7nss5t="">
            <aside className="subscribe-card" data-astro-cid-ang57ost="">
              <p className="subscribe-card__title life-notes-plane" data-astro-cid-ang57ost="">
                <span className="subscribe-card__sub" data-astro-cid-ang57ost="">
                  Zapisz się na
                </span>
                <span className="subscribe-card__name" data-astro-cid-ang57ost="">
                  newsletter
                </span>
              </p>
              <p className="subscribe-card__blurb" data-astro-cid-ang57ost="">
                Krótkie wyjaśnienia, triki, ciekawostki i mini-lekcje, prosto na maila. Nauka bez spiny.
              </p>
              <form className="subscribe-form subscribe-form--stacked subscribe-form--light" method="post" data-subscribe="" data-astro-cid-7u2mu3qg="">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="subscribe-form__hp" aria-hidden="true" data-astro-cid-7u2mu3qg="" />
                <div className="subscribe-form__fields" data-astro-cid-7u2mu3qg="">
                  <label className="visually-hidden" htmlFor="email-book-note" data-astro-cid-7u2mu3qg="">
                    Adres e-mail
                  </label>
                  <input className="subscribe-form__input" id="email-book-note" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
                  <button className="subscribe-form__button" type="submit" style={{ "--chars": "9" } as CSSProperties} data-astro-cid-7u2mu3qg="">
                    Zapisz się
                  </button>
                </div>
                <p className="subscribe-form__status" role="status" aria-live="polite" data-astro-cid-7u2mu3qg="" />
              </form>
              <p className="subscribe-card__note" data-astro-cid-ang57ost="">
                {"Możesz się wypisać w każdej chwili. Zapisując się, akceptujesz "}
                <Link href="/privacy-policy/" data-astro-cid-ang57ost="">
                  politykę prywatności
                </Link>
                .
              </p>
            </aside>
            <div className="book-toc" data-astro-cid-7mgcjfgi="">
              <nav className="toc" data-astro-cid-p33bl5ka="" aria-label="Spis treści">
                <p className="toc__title" data-astro-cid-p33bl5ka="">
                  W tym artykule:
                </p>
                <ol className="toc__list" data-astro-cid-p33bl5ka="">
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#najwazniejsze-mysli" data-astro-cid-p33bl5ka="">
                      Najważniejsze myśli
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#nowa-psychologia-sukcesu-carol-s-dweck" data-astro-cid-p33bl5ka="">
                      Nowa psychologia sukcesu – Carol S. Dweck
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#co-zmienila-w-mojej-pracy" data-astro-cid-p33bl5ka="">
                      Co zmieniła w mojej pracy
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#jak-mowic-zeby-dzieci-nas-sluchaly-adele-faber-elaine-mazlish" data-astro-cid-p33bl5ka="">
                      Jak mówić, żeby dzieci nas słuchały – Adele Faber, Elaine Mazlish
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#dla-kogo-jest-ta-ksiazka" data-astro-cid-p33bl5ka="">
                      Dla kogo jest ta książka
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#wiecej-notatek" data-astro-cid-p33bl5ka="">
                      Więcej notatek
                    </a>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
        <section className="author-box" data-astro-cid-hbs4ykhd="" aria-label="O autorze">
          <div className="author-box__inner" data-astro-cid-hbs4ykhd="">
            <div className="author-box__who" data-astro-cid-hbs4ykhd="">
              <img className="author-box__avatar" width="200" height="200" loading="lazy" data-astro-cid-hbs4ykhd="" alt="" src={placeholder(200, 200, "Tu zdjęcie", "book-2")} />
              <p className="author-box__name" data-astro-cid-hbs4ykhd="">
                Wujo Kacper
              </p>
            </div>
            <div className="author-box__about" data-astro-cid-hbs4ykhd="">
              <p className="author-box__bio" data-astro-cid-hbs4ykhd="">
                Przyjazny przewodnik po świecie wiedzy. Tłumaczy trudne zagadnienia na kilka sposobów, nie zawstydza, kiedy ktoś czegoś nie rozumie, i pomaga przygotować się do egzaminów bez niepotrzebnego straszenia.
              </p>
              <ul className="author-box__links" data-astro-cid-hbs4ykhd="">
                <li data-astro-cid-hbs4ykhd="">
                  <Link href="/" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Strona Wuja Kacpra">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.4 3.75-5.4 3.75-9S14.5 5.4 12 3m0 18c-2.5-2.4-3.75-5.4-3.75-9S9.5 5.4 12 3M3.5 9h17m-17 6h17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </Link>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="X">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.3h7l4.8 6.4 5.6-6.4zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-3.2 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Link">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.4H3.6V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.5c0 1 .8 1.8 1.8 1.8h20.4c1 0 1.8-.8 1.8-1.8V1.7C24 .8 23.2 0 22.2 0z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
                <li data-astro-cid-hbs4ykhd="">
                  <a href="#" target="_blank" rel="noopener" data-astro-cid-hbs4ykhd="" aria-label="Link">
                    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" data-astro-cid-hbs4ykhd="">
                      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2zM9.7 15.1V8.9l6 3.1-6 3.1z" fill="currentColor" data-astro-cid-hbs4ykhd="" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="read-next" aria-labelledby="read-next-title" data-astro-cid-qyi3uhi5="">
          <div className="read-next__head" data-astro-cid-qyi3uhi5="">
            <h2 className="read-next__title read-next__title--x-large" id="read-next-title" data-astro-cid-qyi3uhi5="">
              Czytaj dalej
            </h2>
            <Link className="btn btn--dark" href="/book-notes/" data-astro-cid-qyi3uhi5="">
              Dowiedz się więcej
            </Link>
          </div>
          <div className="read-next__body" data-astro-cid-qyi3uhi5="">
            <ul className="book-related" data-astro-cid-7mgcjfgi="">
              <li data-astro-cid-7mgcjfgi="">
                <article className="book-card book-card--related" data-astro-cid-6d63ocnr="">
                  <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                    <img width="360" height="575" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 575, "Tu zdjęcie", "book-3")} />
                  </div>
                  <div className="book-card__body" data-astro-cid-6d63ocnr="">
                    <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                      <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                        Nowa psychologia sukcesu – Carol S. Dweck
                      </Link>
                    </h3>
                    <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                      Czytaj więcej
                    </span>
                  </div>
                </article>
              </li>
              <li data-astro-cid-7mgcjfgi="">
                <article className="book-card book-card--related" data-astro-cid-6d63ocnr="">
                  <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                    <img width="360" height="542" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 542, "Tu zdjęcie", "book-4")} />
                  </div>
                  <div className="book-card__body" data-astro-cid-6d63ocnr="">
                    <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                      <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                        Jak mówić, żeby dzieci nas słuchały – Adele Faber, Elaine Mazlish
                      </Link>
                    </h3>
                    <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                      Czytaj więcej
                    </span>
                  </div>
                </article>
              </li>
              <li data-astro-cid-7mgcjfgi="">
                <article className="book-card book-card--related" data-astro-cid-6d63ocnr="">
                  <div className="book-card__cover" data-astro-cid-6d63ocnr="">
                    <img width="360" height="556" className="astro-6d63ocnr" loading="lazy" decoding="async" data-astro-cid-6d63ocnr="" alt="" src={placeholder(360, 556, "Tu zdjęcie", "book-5")} />
                  </div>
                  <div className="book-card__body" data-astro-cid-6d63ocnr="">
                    <h3 className="book-card__title" data-astro-cid-6d63ocnr="">
                      <Link href="/book-notes/example/" data-astro-cid-6d63ocnr="">
                        Siła nawyku – Charles Duhigg
                      </Link>
                    </h3>
                    <span className="book-card__more" aria-hidden="true" data-astro-cid-6d63ocnr="">
                      Czytaj więcej
                    </span>
                  </div>
                </article>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
