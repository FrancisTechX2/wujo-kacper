import { placeholder } from "@/lib/placeholder";
import Link from "next/link";
import type { CSSProperties } from "react";

// Page content for /topic-1/example-article/.
// Grey images and "Tu wpisz…" text are placeholders: replace them with real content.

export function ArticlePage() {
  return (
    <>
      <main id="main">
        <section className="page-hero band band--hero page-hero--narrow page-hero--wave" data-astro-cid-75ysl5lo="">
          <div className="container page-hero__inner" data-astro-cid-75ysl5lo="">
            <div className="page-hero__text" data-astro-cid-75ysl5lo="">
              <p className="page-hero__chips" data-astro-cid-75ysl5lo="">
                <Link className="chip chip--accent" href="/free-resources/" data-astro-cid-75ysl5lo="">
                  Artykuły
                </Link>
                <Link className="chip chip--tertiary" data-astro-cid-75ysl5lo="" href="/topic-1/">
                  Wujo tłumaczy
                </Link>
              </p>
              <h1 className="page-hero__title" data-astro-cid-75ysl5lo="">
                Jak zapamiętać tabliczkę mnożenia bez wkuwania na pamięć
              </h1>
              <div className="page-hero__meta" data-astro-cid-75ysl5lo="">
                <img className="page-hero__avatar" width="60" height="60" loading="lazy" data-astro-cid-75ysl5lo="" alt="" src={placeholder(60, 60, "")} />
                <span className="page-hero__author" data-astro-cid-75ysl5lo="">
                  Wujo Kacper
                </span>
                <span aria-hidden="true" data-astro-cid-75ysl5lo="">
                  /
                </span>
                <time dateTime="2025-02-05T11:14:30.000Z" data-astro-cid-75ysl5lo="">
                  5 lutego 2025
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
              <div className="page-hero__spacer page-hero__spacer--image" data-astro-cid-75ysl5lo="" />
            </div>
          </div>
        </section>
        <div className="single-cols single-cols--overlap single-cols--reverse" data-astro-cid-lo7nss5t="">
          <div className="single-cols__main" data-astro-cid-lo7nss5t="">
            <figure className="featured-image" data-astro-cid-sz7cpwzg="">
              <img width="1400" height="735" className="astro-sz7cpwzg" loading="eager" fetchPriority="high" decoding="async" data-astro-cid-sz7cpwzg="" alt="" src={placeholder(1400, 735, "Tu zdjęcie", "learn-1")} />
            </figure>
            <div className="article__toc-mobile" data-astro-cid-km42ov5h="">
              <nav className="toc" data-astro-cid-p33bl5ka="" aria-label="Spis treści">
                <p className="toc__title" data-astro-cid-p33bl5ka="">
                  W tym artykule:
                </p>
                <ol className="toc__list" data-astro-cid-p33bl5ka="">
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#porownuj-sie-z-soba-sprzed-miesiaca" data-astro-cid-p33bl5ka="">
                      Porównuj się z sobą sprzed miesiąca
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#telefon-a-nauka-jak-sie-nie-rozpraszac-kiedy-wszystko-pika" data-astro-cid-p33bl5ka="">
                      Telefon a nauka: jak się nie rozpraszać, kiedy wszystko pika
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#geometria-na-kartce-w-kratke-najpierw-rysunek-potem-rachunki" data-astro-cid-p33bl5ka="">
                      Geometria na kartce w kratkę: najpierw rysunek, potem rachunki
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#potegi-i-pierwiastki-bez-paniki" data-astro-cid-p33bl5ka="">
                      Potęgi i pierwiastki bez paniki
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#ortografia-w-praktyce-o-u-rz-z-i-kilka-sprytnych-skojarzen" data-astro-cid-p33bl5ka="">
                      Ortografia w praktyce: ó, u, rz, ż i kilka sprytnych skojarzeń
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#sprawdz-sie" data-astro-cid-p33bl5ka="">
                      Sprawdź się
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#jak-zapamietac-tabliczke-mnozenia-bez-wkuwania-na-pamiec" data-astro-cid-p33bl5ka="">
                      Jak zapamiętać tabliczkę mnożenia bez wkuwania na pamięć
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#ulamki-wcale-nie-gryza-pizza-czekolada-i-odrobina-logiki" data-astro-cid-p33bl5ka="">
                      Ułamki wcale nie gryzą: pizza, czekolada i odrobina logiki
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#co-zrobic-kiedy-siadasz-do-lekcji-i-nic-nie-wchodzi-do-glowy" data-astro-cid-p33bl5ka="">
                      Co zrobić, kiedy siadasz do lekcji i nic nie wchodzi do głowy
                    </a>
                  </li>
                </ol>
              </nav>
            </div>
            <div className="prose article__body">
              <p>
                Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach.
              </p>
              <p>
                {"Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  <em>
                    Akademia
                  </em>
                </a>
                {" "}
                Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć.
              </p>
              <p>
                {"Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić. "}
                <a href="#">
                  Link
                </a>
                {" Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki. Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz. A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać."}
              </p>
              <p>
                Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem. Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu.
              </p>
              <p>
                Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
              </p>
              <p>
                Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka.
              </p>
              <p>
                Zadawaj pytania, nawet te, które wydają ci się oczywiste. Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy.
              </p>
              <p>
                Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach. Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu.
              </p>
              <p>
                Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem? Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć.
              </p>
              <h2 id="porownuj-sie-z-soba-sprzed-miesiaca">
                Porównuj się z sobą sprzed miesiąca
              </h2>
              <p>
                Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie. Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd.
              </p>
              <p>
                Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie.
              </p>
              <blockquote>
                Kiedy coś nie wychodzi, zmień
                sposób, a nie tylko liczbę powtórzeń. Rysunek,
                schemat albo tabelka często tłumaczą
                więcej niż strona tekstu.
              </blockquote>
              <p>
                Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa.
              </p>
              <p>
                Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić. Nagradzaj się za skończony blok, nie za spędzony przy książce czas.
              </p>
              <p>
                Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia.
              </p>
              <p>
                {"Telefon w drugim pokoju "}
                <a href="#" target="_blank" rel="noopener">
                  Zobacz więcej
                </a>
                {" "}
                Razem znajdziemy odpowiedź szybciej, niż myślisz.
                {" "}
                <em>
                  Dwadzieścia pięć minut nauki, pięć minut przerwy
                </em>
                {" Najważniejsze: zacznij dziś, nawet od pięciu minut. Większość uczniów nie ma problemu z głową, tylko z metodą nauki."}
              </p>
              <p>
                {"Jedno zadanie naraz "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Czytaj dalej
                </a>
                {" "}
                Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy. Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci.
                {" "}
                <em>
                  Powtórka po jednym dniu
                </em>
                {" Powtórka po tygodniu "}
                <em>
                  Zeszyt błędów pod ręką
                </em>
                {" Szklanka wody na biurku"}
              </p>
              <p>
                To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach.
              </p>
              <p>
                {"Na koniec jedno zdanie podsumowania "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Zobacz więcej
                </a>
                {" Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju. "}
                <em>
                  Notatki z zajęć
                </em>
                {" "}
                {"Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Najczęstsze błędy
                </a>
                :
              </p>
              <blockquote>
                {"Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć. "}
                <em>
                  Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić
                </em>
                .”
              </blockquote>
              <p>
                Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki.
              </p>
              <p>
                {"Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz. "}
                <a href="#" target="_blank" rel="noopener">
                  Jak pomóc dziecku w lekcjach, kiedy samemu nie pamięta się szkoły
                </a>
                {" "}
                A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać.
              </p>
              <ol>
                <li>
                  Wujo Kacper
                </li>
                <li>
                  Telefon w drugim pokoju
                </li>
                <li>
                  Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem.
                </li>
              </ol>
              <h3>
                Notatki, które chce się czytać: hasła, strzałki i kolory
              </h3>
              <p>
                Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu.
              </p>
              <p>
                Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
              </p>
              <p>
                Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka. Zadawaj pytania, nawet te, które wydają ci się oczywiste.
              </p>
              <p>
                Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy. Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach. Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu.
              </p>
              <p>
                Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem? Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć.
              </p>
              <p>
                Nie porównuj się z najlepszym w klasie. Porównuj się z sobą sprzed miesiąca. Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie.
              </p>
              <h3>
                Równania krok po kroku: co robimy z jedną stroną, robimy z drugą
              </h3>
              <p>
                Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd. Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie.
              </p>
              <p>
                Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń.
              </p>
              <p>
                Rysunek, schemat albo tabelka często tłumaczą więcej niż strona tekstu. Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa.
              </p>
              <p>
                Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić.
              </p>
              <p>
                Nagradzaj się za skończony blok, nie za spędzony przy książce czas. Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia. Razem znajdziemy odpowiedź szybciej, niż myślisz.
              </p>
              <p>
                Najważniejsze: zacznij dziś, nawet od pięciu minut. Większość uczniów nie ma problemu z głową, tylko z metodą nauki. Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy.
              </p>
              <p>
                Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach. Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju.
              </p>
              <p>
                Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć. Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="801" loading="lazy" decoding="async" alt="" src={placeholder(1400, 801, "Tu zdjęcie", "learn-2")} />
              </figure>
              <p>
                Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki. Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz.
              </p>
              <p>
                A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać. Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem.
              </p>
              <p>
                Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu. Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
              </p>
              <p>
                Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka. Zadawaj pytania, nawet te, które wydają ci się oczywiste.
              </p>
              <p>
                Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy.
              </p>
              <p>
                Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach.
              </p>
              <blockquote>
                Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu. Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem?
              </blockquote>
              <h3>
                Ile się uczyć dziennie? Krótko, ale codziennie
              </h3>
              <p>
                {"Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć. Nie porównuj się z najlepszym w klasie. Porównuj się z sobą sprzed miesiąca. "}
                <a href="#" target="_blank" rel="noopener">
                  Wypracowanie bez pustej kartki: plan w pięć minut
                </a>
                .
              </p>
              <p>
                Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie. Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd. Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie.
              </p>
              <p>
                Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń. Rysunek, schemat albo tabelka często tłumaczą więcej niż strona tekstu. Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa.
              </p>
              <p>
                Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić. Nagradzaj się za skończony blok, nie za spędzony przy książce czas. Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia. Razem znajdziemy odpowiedź szybciej, niż myślisz.
              </p>
              <p>
                Najważniejsze: zacznij dziś, nawet od pięciu minut. Większość uczniów nie ma problemu z głową, tylko z metodą nauki. Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy.
              </p>
              <p>
                Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach.
              </p>
              <h2 id="telefon-a-nauka-jak-sie-nie-rozpraszac-kiedy-wszystko-pika">
                Telefon a nauka: jak się nie rozpraszać, kiedy wszystko pika
              </h2>
              <p>
                Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju. Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć.
              </p>
              <ol>
                <li>
                  Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić.
                </li>
                <li>
                  Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki. Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz.
                </li>
                <li>
                  A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać.
                </li>
                <li>
                  Dwadzieścia pięć minut nauki, pięć minut przerwy
                </li>
                <li>
                  Jedno zadanie naraz
                </li>
                <li>
                  Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem.
                </li>
                <li>
                  Wystarczy wrócić do materiału po jednym dniu,
                  {" "}
                  <em>
                    po trzech
                  </em>
                  {" "}
                  dniach i po tygodniu.
                </li>
              </ol>
              <h2 id="geometria-na-kartce-w-kratke-najpierw-rysunek-potem-rachunki">
                Geometria na kartce w kratkę: najpierw rysunek, potem rachunki
              </h2>
              <p>
                Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
              </p>
              <p>
                Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka. Zadawaj pytania, nawet te, które wydają ci się oczywiste.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="809" loading="lazy" decoding="async" alt="" src={placeholder(1400, 809, "Tu zdjęcie", "learn-3")} />
              </figure>
              <p>
                Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy. Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach.
              </p>
              <p>
                Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu. Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem?
              </p>
              <p>
                Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć. Nie porównuj się z najlepszym w klasie. Porównuj się z sobą sprzed miesiąca.
              </p>
              <p>
                Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie. Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd.
              </p>
              <p>
                Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie.
              </p>
              <p>
                Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń. Rysunek, schemat albo tabelka często tłumaczą więcej niż strona tekstu. Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa.
              </p>
              <p>
                {"Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić. "}
                <a href="#" target="_blank" rel="noopener">
                  Zobacz więcej
                </a>
                {" Nagradzaj się za skończony blok, nie za spędzony przy książce czas."}
              </p>
              <h3>
                <strong>
                  Krok po kroku
                </strong>
              </h3>
              <p>
                <strong>
                  Powtórka po jednym dniu
                </strong>
                {" Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia. Razem znajdziemy odpowiedź szybciej, niż myślisz."}
              </p>
              <p>
                <strong>
                  Kartkówka jutro? Awaryjny plan na jeden wieczór
                </strong>
                {" Najważniejsze: zacznij dziś, nawet od pięciu minut. Większość uczniów nie ma problemu z głową, tylko z metodą nauki."}
              </p>
              <p>
                <strong>
                  Powtórka po tygodniu
                </strong>
                {" Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy. Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci."}
              </p>
              <p>
                <strong>
                  Motywacja nie spada z nieba. Nawyk tak
                </strong>
                {" To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach. Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju."}
              </p>
              <p>
                <strong>
                  Zeszyt błędów pod ręką
                </strong>
                {" Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć."}
              </p>
              <p>
                <strong>
                  Czytanie ze zrozumieniem: trzy pytania, które warto sobie zadać
                </strong>
                {" Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić. Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki."}
              </p>
              <p>
                <strong>
                  Szklanka wody na biurku
                </strong>
                {" Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz. A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać."}
              </p>
              <p>
                <strong>
                  Sen, śniadanie i woda: nudne rzeczy, które pomagają w nauce
                </strong>
                {" Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem."}
              </p>
              <p>
                {"Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Sprawdź
                </a>
                {" Na koniec jedno zdanie podsumowania"}
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="830" loading="lazy" decoding="async" alt="" src={placeholder(1400, 830, "Tu zdjęcie", "learn-4")} />
              </figure>
              <h3>
                Jak rozmawiać z nauczycielem, kiedy coś jest niejasne
              </h3>
              <p>
                Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
              </p>
              <p>
                Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka. Zadawaj pytania, nawet te, które wydają ci się oczywiste. Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy.
              </p>
              <p>
                Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach. Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu.
              </p>
              <p>
                Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem? Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć.
              </p>
              <h2 id="potegi-i-pierwiastki-bez-paniki">
                Potęgi i pierwiastki bez paniki
              </h2>
              <p>
                Nie porównuj się z najlepszym w klasie. Porównuj się z sobą sprzed miesiąca. Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie.
              </p>
              <p>
                {"Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd. "}
                <a href="#" target="_blank" rel="noopener">
                  Dowiedz się więcej
                </a>
                {" 😅"}
              </p>
              <figure style={{ "--w": "907px" } as CSSProperties}>
                <img width="1400" height="1398" loading="lazy" decoding="async" alt="" src={placeholder(1400, 1398, "Tu zdjęcie", "learn-5")} />
              </figure>
              <p>
                Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie.
              </p>
              <p>
                {"Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń. Rysunek, schemat albo tabelka często tłumaczą więcej niż strona tekstu. Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Zadania tekstowe: wypisz dane, narysuj, dopiero potem licz
                </a>
                .
              </p>
              <p>
                Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić. Nagradzaj się za skończony blok, nie za spędzony przy książce czas.
              </p>
              <p>
                Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia.
              </p>
              <p>
                Razem znajdziemy odpowiedź szybciej, niż myślisz. Najważniejsze: zacznij dziś, nawet od pięciu minut.
              </p>
              <p>
                Większość uczniów nie ma problemu z głową, tylko z metodą nauki. Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy.
              </p>
              <p>
                Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach. Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju.
              </p>
              <h2 id="ortografia-w-praktyce-o-u-rz-z-i-kilka-sprytnych-skojarzen">
                Ortografia w praktyce: ó, u, rz, ż i kilka sprytnych skojarzeń
              </h2>
              <p>
                Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć.
              </p>
              <p>
                Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić. Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki. Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz.
              </p>
              <p>
                A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać. Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem.
              </p>
              <p>
                Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu. Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
              </p>
              <p>
                Notatki z zajęć
              </p>
              <p>
                <a href="#" target="_blank" rel="noopener">
                  Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka.
                </a>
                {" Zadawaj pytania, nawet te, które wydają ci się oczywiste. Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy."}
              </p>
              <p>
                {"Wujo Kacper "}
                <a href="#">
                  Pierwszy tydzień w nowej szkole: jak się nie zgubić
                </a>
                {" Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach. Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu."}
              </p>
              <p>
                {"Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem? Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć. "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Zobacz więcej
                </a>
                {" Nie porównuj się z najlepszym w klasie. Porównuj się z sobą sprzed miesiąca. Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie. "}
                <Link href="/newsletter/">
                  newsletter
                </Link>
                .
              </p>
              <p>
                Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd. Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie.
              </p>
              <p>
                Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń. Rysunek, schemat albo tabelka często tłumaczą więcej niż strona tekstu. Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="433" loading="lazy" decoding="async" alt="" src={placeholder(1400, 433, "Tu zdjęcie", "learn-6")} />
              </figure>
              <h2 id="sprawdz-sie">
                Sprawdź się
              </h2>
              <p>
                Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić. Nagradzaj się za skończony blok, nie za spędzony przy książce czas.
              </p>
              <p>
                Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia.
              </p>
              <p>
                Razem znajdziemy odpowiedź szybciej, niż myślisz. Najważniejsze: zacznij dziś, nawet od pięciu minut. Większość uczniów nie ma problemu z głową, tylko z metodą nauki.
              </p>
              <p>
                Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy. Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach.
              </p>
              <p>
                Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju. Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie.
              </p>
              <p>
                Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć.
              </p>
              <p>
                Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić.
              </p>
              <p>
                Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki. Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz. A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać.
              </p>
              <ol>
                <li>
                  Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem.
                </li>
                <li>
                  Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu.
                </li>
                <li>
                  Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
                </li>
              </ol>
              <p>
                Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka. Zadawaj pytania, nawet te, które wydają ci się oczywiste.
              </p>
              <p>
                Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy. Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach. Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu. Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem?
              </p>
              <h2 id="jak-zapamietac-tabliczke-mnozenia-bez-wkuwania-na-pamiec">
                Jak zapamiętać tabliczkę mnożenia bez wkuwania na pamięć
              </h2>
              <p>
                Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć. Nie porównuj się z najlepszym w klasie. Porównuj się z sobą sprzed miesiąca.
              </p>
              <p>
                {"Telefon w drugim pokoju "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Czytaj dalej
                </a>
                {" Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie. Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd. Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie."}
              </p>
              <p>
                Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń.
              </p>
              <p>
                {"Rysunek, schemat albo tabelka często tłumaczą więcej niż strona tekstu. Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa. "}
                <a href="#" target="_blank" rel="noopener">
                  Dowiedz się więcej
                </a>
                {" "}
                Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić.
              </p>
              <p>
                Nagradzaj się za skończony blok, nie za spędzony przy książce czas. Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia. Razem znajdziemy odpowiedź szybciej, niż myślisz. Najważniejsze: zacznij dziś, nawet od pięciu minut.
              </p>
              <p>
                Większość uczniów nie ma problemu z głową, tylko z metodą nauki. Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy.
              </p>
              <figure style={{ "--w": "1000px" } as CSSProperties}>
                <img width="1400" height="1364" loading="lazy" decoding="async" alt="" src={placeholder(1400, 1364, "Tu zdjęcie", "learn-7")} />
              </figure>
              <h2 id="ulamki-wcale-nie-gryza-pizza-czekolada-i-odrobina-logiki">
                Ułamki wcale nie gryzą: pizza, czekolada i odrobina logiki
              </h2>
              <p>
                Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach. Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju.
              </p>
              <p>
                Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie.
              </p>
              <p>
                {"Dwadzieścia pięć minut nauki, pięć minut przerwy "}
                <a href="#" target="_blank" rel="noopener nofollow">
                  Akademia
                </a>
                {" "}
                Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć. Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić. Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki.
              </p>
              <p>
                Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz. A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać.
              </p>
              <p>
                Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem.
              </p>
              <p>
                Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu. Za każdym razem idzie szybciej, a wiedza zostaje na dłużej. Dobre notatki są krótkie: hasło, przykład i strzałka do tego, co z czego wynika.
              </p>
              <p>
                Przepisywanie podręcznika na czysto to ładne zajęcie, ale jeszcze nie nauka. Zadawaj pytania, nawet te, które wydają ci się oczywiste.
              </p>
              <p>
                Nie ma głupich pytań. Są tylko rzeczy, których jeszcze razem nie rozgryźliśmy.
              </p>
              <p>
                Sen to nie strata czasu, tylko moment, w którym mózg układa wiedzę na półkach. Lepiej uczyć się krótko i codziennie niż długo raz w tygodniu.
              </p>
              <p>
                Na koniec nauki zapisz jedno zdanie: czego się dziś nauczyłem? Takie małe podsumowanie sprawia, że jutro dużo łatwiej zacząć.
              </p>
              <p>
                Nie porównuj się z najlepszym w klasie. Porównuj się z sobą sprzed miesiąca.
              </p>
              <p>
                Każdy postęp się liczy, nawet jeśli dziś to tylko jedno zrozumiane zadanie. Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd. Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie.
              </p>
              <p>
                {"Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń. "}
                <em>
                  Rysunek, schemat
                </em>
                {" albo tabelka często tłumaczą więcej niż strona tekstu."}
              </p>
              <h2 id="co-zrobic-kiedy-siadasz-do-lekcji-i-nic-nie-wchodzi-do-glowy">
                Co zrobić, kiedy siadasz do lekcji i nic nie wchodzi do głowy
              </h2>
              <p>
                Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa. Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić.
              </p>
              <p>
                Nagradzaj się za skończony blok, nie za spędzony przy książce czas. Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia.
              </p>
              <p>
                Razem znajdziemy odpowiedź szybciej, niż myślisz. Najważniejsze: zacznij dziś, nawet od pięciu minut.
              </p>
              <p>
                Jedno zadanie naraz
              </p>
              <ul>
                <li>
                  Powtórka po jednym dniu
                </li>
                <li>
                  Powtórka po tygodniu
                </li>
                <li>
                  Większość uczniów nie ma problemu z głową, tylko z metodą nauki.
                </li>
                <li>
                  Zeszyt błędów pod ręką
                </li>
                <li>
                  Szklanka wody na biurku
                </li>
                <li>
                  Na koniec jedno zdanie podsumowania
                </li>
              </ul>
              <p>
                Notatki z zajęć
              </p>
              <p>
                Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy. Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci. To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach. Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju.
              </p>
              <p>
                Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć.
              </p>
              <p>
                Błąd nie jest dowodem, że się nie nadajesz. Jest mapą, która pokazuje, gdzie skręcić. Spróbuj wytłumaczyć temat młodszemu rodzeństwu albo pluszakowi z półki.
              </p>
              <p>
                {"Jeśli potrafisz powiedzieć coś prostymi słowami, to znaczy, że naprawdę to rozumiesz. A jeśli się zacinasz, właśnie znalazłeś lukę, którą warto załatać. Powtórki rozłożone w czasie działają lepiej niż jedna długa noc przed sprawdzianem. "}
                <a href="#" target="_blank" rel="noopener">
                  Sklep
                </a>
                {" "}
                Wystarczy wrócić do materiału po jednym dniu, po trzech dniach i po tygodniu.
              </p>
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
                  <label className="visually-hidden" htmlFor="email-article" data-astro-cid-7u2mu3qg="">
                    Adres e-mail
                  </label>
                  <input className="subscribe-form__input" id="email-article" type="email" name="email" required autoComplete="email" data-astro-cid-7u2mu3qg="" placeholder="Twój e-mail" />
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
            <div className="article__toc" data-astro-cid-km42ov5h="">
              <nav className="toc" data-astro-cid-p33bl5ka="" aria-label="Spis treści">
                <p className="toc__title" data-astro-cid-p33bl5ka="">
                  W tym artykule:
                </p>
                <ol className="toc__list" data-astro-cid-p33bl5ka="">
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#porownuj-sie-z-soba-sprzed-miesiaca" data-astro-cid-p33bl5ka="">
                      Porównuj się z sobą sprzed miesiąca
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#telefon-a-nauka-jak-sie-nie-rozpraszac-kiedy-wszystko-pika" data-astro-cid-p33bl5ka="">
                      Telefon a nauka: jak się nie rozpraszać, kiedy wszystko pika
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#geometria-na-kartce-w-kratke-najpierw-rysunek-potem-rachunki" data-astro-cid-p33bl5ka="">
                      Geometria na kartce w kratkę: najpierw rysunek, potem rachunki
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#potegi-i-pierwiastki-bez-paniki" data-astro-cid-p33bl5ka="">
                      Potęgi i pierwiastki bez paniki
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#ortografia-w-praktyce-o-u-rz-z-i-kilka-sprytnych-skojarzen" data-astro-cid-p33bl5ka="">
                      Ortografia w praktyce: ó, u, rz, ż i kilka sprytnych skojarzeń
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#sprawdz-sie" data-astro-cid-p33bl5ka="">
                      Sprawdź się
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#jak-zapamietac-tabliczke-mnozenia-bez-wkuwania-na-pamiec" data-astro-cid-p33bl5ka="">
                      Jak zapamiętać tabliczkę mnożenia bez wkuwania na pamięć
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#ulamki-wcale-nie-gryza-pizza-czekolada-i-odrobina-logiki" data-astro-cid-p33bl5ka="">
                      Ułamki wcale nie gryzą: pizza, czekolada i odrobina logiki
                    </a>
                  </li>
                  <li data-astro-cid-p33bl5ka="">
                    <a href="#co-zrobic-kiedy-siadasz-do-lekcji-i-nic-nie-wchodzi-do-glowy" data-astro-cid-p33bl5ka="">
                      Co zrobić, kiedy siadasz do lekcji i nic nie wchodzi do głowy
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
              <img className="author-box__avatar" width="200" height="200" loading="lazy" data-astro-cid-hbs4ykhd="" alt="" src={placeholder(200, 200, "Tu zdjęcie", "learn-8")} />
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
            <Link className="btn btn--dark" href="/free-resources/" data-astro-cid-qyi3uhi5="">
              Dowiedz się więcej
            </Link>
          </div>
          <div className="read-next__body" data-astro-cid-qyi3uhi5="">
            <div className="related__grid" data-astro-cid-km42ov5h="">
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-9")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Równania krok po kroku: co robimy z jedną stroną, robimy z drugą
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-29T11:22:13.000Z" data-astro-cid-jyep6blv="">
                      29 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      Mieszaj typy zadań zamiast robić dwadzieścia identycznych pod rząd. Na sprawdzianie nikt nie powie ci, którego wzoru użyć, więc warto ćwiczyć wybieranie. Kiedy coś nie wychodzi, zmień sposób, a nie tylko liczbę powtórzeń. Rysunek, schemat albo tabelka często tłumaczą więcej niż strona tekstu.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-10")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Ile się uczyć dziennie? Krótko, ale codziennie
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-21T12:00:00.000Z" data-astro-cid-jyep6blv="">
                      21 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      Ucz się przy biurku, a nie w łóżku. Mózg szybko łapie, gdzie się pracuje, a gdzie odpoczywa. Zaplanuj naukę na konkretną godzinę, bo hasło „potem” ma zwyczaj nigdy nie nadchodzić. Nagradzaj się za skończony blok, nie za spędzony przy książce czas. Jeśli utkniesz na dłużej niż kwadrans, zapisz pytanie i przynieś je na zajęcia.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-11")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Wypracowanie bez pustej kartki: plan w pięć minut
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-06T14:00:18.000Z" data-astro-cid-jyep6blv="">
                      6 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      Razem znajdziemy odpowiedź szybciej, niż myślisz. Najważniejsze: zacznij dziś, nawet od pięciu minut. Większość uczniów nie ma problemu z głową, tylko z metodą nauki. Czytanie notatek pięć razy pod rząd daje miłe złudzenie, że wszystko już umiemy. Dużo lepiej działa zamknięcie zeszytu i próba odpowiedzi z pamięci.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
              <article className="post-card post-card--related" style={{ "--post-card-aspect": "1.9047619047619047" } as CSSProperties} data-astro-cid-jyep6blv="">
                <Link className="post-card__media" href="/topic-1/example-article/" tabIndex={-1} aria-hidden="true" data-astro-cid-jyep6blv="">
                  <img width="1000" height="525" className="astro-jyep6blv" loading="lazy" decoding="async" data-astro-cid-jyep6blv="" alt="" src={placeholder(1000, 525, "Tu zdjęcie", "learn-12")} />
                </Link>
                <div className="post-card__body" data-astro-cid-jyep6blv="">
                  <h3 className="post-card__title" data-astro-cid-jyep6blv="">
                    <Link href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Telefon a nauka: jak się nie rozpraszać, kiedy wszystko pika
                    </Link>
                  </h3>
                  <p className="post-card__date" data-astro-cid-jyep6blv="">
                    <time dateTime="2025-01-03T14:00:30.000Z" data-astro-cid-jyep6blv="">
                      3 stycznia 2025
                    </time>
                  </p>
                  <div className="post-card__text" data-astro-cid-jyep6blv="">
                    <p className="post-card__excerpt" data-astro-cid-jyep6blv="">
                      To trochę jak z jazdą na rowerze: nikt nie nauczył się jeździć, oglądając filmiki o rowerach. Zacznij od jednego krótkiego bloku: dwadzieścia pięć minut, a telefon w drugim pokoju. Po przerwie wróć do tego samego tematu i sprawdź, ile zostało w głowie. Jeśli coś uciekło, to dobra wiadomość, bo właśnie wiesz, co trzeba powtórzyć.
                    </p>
                    <Link className="post-card__more link-arrow" href="/topic-1/example-article/" data-astro-cid-jyep6blv="">
                      Czytaj dalej
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
