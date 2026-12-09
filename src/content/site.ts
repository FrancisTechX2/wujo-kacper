/**
 * ALL SITE CONTENT LIVES HERE.
 *
 * Every heading, paragraph, button, link and image on the homepage comes from
 * this file. Replace the placeholder text and links with the real ones; the
 * components and styles do not need to change.
 *
 * Images: each `src` is a grey placeholder box sized like the final image.
 * Drop the real file into /public/images and set `src: "/images/<file>"`.
 * Keep `width`/`height` close to the real image's proportions.
 *
 * Links: "#" means "not decided yet". Links starting with "#" plus a name
 * (e.g. "#classes") scroll to that section of the page.
 */
import { placeholder } from "@/lib/placeholder";

export type Image = { src: string; width: number; height: number; alt: string };
export type LinkItem = { label: string; href: string };

const img = (width: number, height: number, label: string, alt = ""): Image => ({
  src: placeholder(width, height, label),
  width,
  height,
  alt,
});

// ---------------------------------------------------------------- Site-wide

export const site = {
  name: "Wujo Kacper",
  metaTitle: "Wujo Kacper – edukacja, która jest po Twojej stronie",
  metaDescription:
    "Korepetycje, kursy online i materiały edukacyjne dla dzieci i młodzieży, które pomagają zrozumieć więcej, uwierzyć w siebie i spokojniej podejść do nauki.",
  logo: img(180, 52, "WUJO KACPER", "Wujo Kacper"),
  cta: { label: "Zapisz się na lekcje", href: "#classes" },
};

// ------------------------------------------------------------------- Header

export const header = {
  /** Links shown before the dropdown. */
  linksBefore: [{ label: "O mnie", href: "#about" }] as LinkItem[],
  dropdown: {
    label: "Baza wiedzy",
    columns: [
      {
        heading: "Według rodzaju:",
        links: [
          { label: "Artykuły", href: "/free-resources/", icon: img(32, 30, "") },
          { label: "Notatki z książek", href: "/book-notes/", icon: img(32, 30, "") },
          { label: "Filmy", href: "/videos/", icon: img(32, 30, "") },
          { label: "Podcast", href: "/podcast/", icon: img(32, 30, "") },
          { label: "Newsletter", href: "/newsletter/", icon: img(32, 30, "") },
        ],
      },
      {
        heading: "Według tematu:",
        links: [
          { label: "Wujo tłumaczy", href: "/topic-1/", icon: img(32, 30, "") },
          { label: "Pogadajmy z Wujem", href: "/topic-2/", icon: img(32, 30, "") },
          { label: "Misja: Egzamin", href: "/topic-3/", icon: img(32, 30, "") },
          { label: "Nauka bez spiny", href: "/topic-4/", icon: img(32, 30, "") },
          { label: "Wujo poleca", href: "/topic-5/", icon: img(32, 30, "") },
        ],
      },
    ],
    allLink: { label: "wszystkie kategorie", href: "/free-resources/" },
  },
  /** Links shown after the dropdown. */
  linksAfter: [{ label: "Lekcje", href: "#classes" }] as LinkItem[],
  /** Second group, separated on desktop. */
  linksSecondary: [{ label: "Sklep", href: "#materials" }] as LinkItem[],
};

// --------------------------------------------------------------------- Hero

export const hero = {
  titleBefore: "Cześć, tu",
  titleHighlight: "Wujo Kacper",
  showWaveEmoji: true,
  intro:
    "Nie musisz wiedzieć wszystkiego. Wystarczy, że chcesz spróbować. Korepetycje, kursy online i materiały edukacyjne, które pomagają zrozumieć więcej, uwierzyć w siebie i spokojniej podejść do nauki.",
  portrait: img(464, 480, "Tu Twoje zdjęcie"),
  feature: {
    logo: img(290, 60, "WUJO KACPER AKADEMIA", "Wujo Kacper Akademia"),
    lead: "Kursy i przygotowanie do egzaminów.",
    text: "Zadania, quizy, powtórki, plany nauki i praktyczne wskazówki. Przygotowanie egzaminacyjne bez niepotrzebnej presji.",
    button: { label: "Sprawdź", href: "/product/" },
    image: img(504, 325, "Tu zdjęcie oferty", "Podgląd oferty"),
  },
  pressLabel: "Pisali o mnie:",
  press: [
    img(71, 37, "Logo", "Nazwa redakcji"),
    img(151, 23, "Logo", "Nazwa redakcji"),
    img(88, 40, "Logo", "Nazwa redakcji"),
    img(123, 17, "Logo", "Nazwa redakcji"),
    img(87, 38, "Logo", "Nazwa redakcji"),
    img(90, 27, "Logo", "Nazwa redakcji"),
  ],
};

// ------------------------------------------------- "How can I help" section

export type HelpCard = {
  tone?: "orange" | "purple" | "yellow" | "blue";
  title: string;
  blurb?: string;
  link: LinkItem;
};

export const help = {
  titleLight: "W czym",
  titleBefore: "mogę",
  titleHighlight: "pomóc?",
  /** First two cards go in the left column, the rest in the right. */
  cards: [
    {
      tone: "orange",
      title: "Lekcje",
      blurb: "Uczymy i tłumaczymy. Korepetycje indywidualne i grupowe.",
      link: { label: "Zacznij tutaj", href: "#classes" },
    },
    {
      tone: "purple",
      title: "Akademia",
      blurb: "Przygotowujemy do wyzwań. Kursy i przygotowanie do egzaminów.",
      link: { label: "Zacznij tutaj", href: "/product/" },
    },
    {
      tone: "yellow",
      title: "Sklep",
      blurb: "Dajemy narzędzia do nauki. E-booki, materiały i produkty edukacyjne.",
      link: { label: "Zacznij tutaj", href: "#materials" },
    },
    {
      tone: "blue",
      title: "Strefa",
      blurb: "Budujemy społeczność. Wyzwania, rozwój i rozmowy o nauce.",
      link: { label: "Zacznij tutaj", href: "/newsletter/" },
    },
    { title: "…i nie tylko!", link: { label: "Zobacz wszystko", href: "/free-resources/" } },
  ] as HelpCard[],
};

// ------------------------------------------------------ Featured product

export const featured = {
  image: img(700, 700, "Tu zdjęcie", "Wujo Kacper"),
  title: "Wierzymy, że każdy może się nauczyć",
  paragraphs: [
    "Nie wierzymy w głupie pytania. Nie wierzymy w to, że jedna ocena określa możliwości człowieka. Nie wierzymy, że nauka musi wiązać się ze stresem i strachem.",
    "Nie obiecujemy drogi bez trudności. Obiecujemy wsparcie, zrozumienie i zaangażowanie.",
  ],
  button: { label: "Przeczytaj manifest", href: "/about/" },
};

// -------------------------------------------------------------------- About

export const about = {
  titleLight: "Cześć, jestem",
  name: "Wujo Kacper",
  paragraphs: [
    "Jestem przyjaznym przewodnikiem po świecie wiedzy. Nie surowym nauczycielem i nie tylko zabawnym twórcą internetowym, ale kimś, kto łączy kompetencje dobrego nauczyciela, energię starszego kumpla i podejście mentora.",
    "Potrafię wytłumaczyć trudne zagadnienie na kilka sposobów i nie zawstydzam, kiedy ktoś czegoś nie rozumie. Lubię żartować, ale wiem, kiedy trzeba potraktować sprawę poważnie.",
    "Pomagam przygotować się do egzaminów bez niepotrzebnego straszenia. Wspieram samodzielność i wiarę we własne możliwości, a każdego ucznia traktuję z szacunkiem.",
    "Rodzice mogą mieć pewność, że powierzają edukację swojego dziecka komuś kompetentnemu, odpowiedzialnemu i zaangażowanemu. Nie ma głupich pytań. Są tylko rzeczy, które możemy razem zrozumieć.",
  ],
  moreLink: { label: "Poznaj świat Wuja Kacpra", href: "/about/" },
  photo: img(831, 1024, "Tu zdjęcie do sekcji „O mnie”", "Wujo Kacper"),
  buttons: [
    { label: "Zapisz się na lekcje", href: "#classes" },
    { label: "Zajrzyj do sklepu", href: "#materials" },
    { label: "Napisz do mnie", href: "/contact/" },
  ] as LinkItem[],
};

// ------------------------------------------------------------ Carousels

export type CarouselCard = { title: string; href: string; image: Image; meta?: string; blurb?: string };

export const classes = {
  id: "classes",
  titleLight: "Zapisz się na",
  title: "lekcje",
  more: { label: "Wszystkie lekcje", href: "/videos/" },
  cards: Array.from({ length: 8 }, (_, i) => ({
    title: `Nazwa zajęć ${i + 1}`,
    href: "/videos/example/",
    image: img(900, 506, "Tu zdjęcie z zajęć"),
    meta: "Data · Godzina · Miejsce",
  })) as CarouselCard[],
};

export const materials = {
  id: "materials",
  titleLight: "Zajrzyj do",
  title: "sklepu",
  cards: Array.from({ length: 5 }, (_, i) => ({
    title: `Materiał lub produkt ${i + 1}`,
    href: i === 4 ? "/free-course/" : "#",
    image: img(884, 464, "Tu zdjęcie produktu"),
    blurb: "Jedno zdanie o tym e-booku albo materiale i o tym, co dostaje kupujący.",
  })) as CarouselCard[],
};

// ----------------------------------------------------------- Newsletter

export const newsletter = {
  titleSmall: "Zapisz się do",
  titleName: "newslettera",
  countBefore: "Dołącz do ponad",
  countBold: "X 000 czytelników.",
  avatars: img(105, 45, "Awatary"),
  rating: img(113, 23, "Ocena", "Ocena: pięć gwiazdek"),
  reviews: "XX+ opinii",
  blurb: "Krótkie wyjaśnienia, triki, ciekawostki i mini-lekcje, prosto na maila. Nauka bez spiny.",
  inputPlaceholder: "Twój e-mail",
  button: "Zapisz się",
  /** Shown after submit until a real email service is connected in Newsletter.tsx. */
  pendingMessage: "Dzięki! Formularz nie jest jeszcze podłączony.",
  note: "Zapisując się, zgadzasz się na otrzymywanie maili ode mnie. Możesz się wypisać w każdej chwili.",
  privacyLink: { label: "Polityka prywatności", href: "/privacy-policy/" },
};

// --------------------------------------------------------------- Footer

export const footer = {
  logo: img(200, 58, "WUJO KACPER", "Wujo Kacper"),
  copyright: `© Wujo Kacper ${new Date().getFullYear()}. Wszelkie prawa zastrzeżone.`,
  products: [
    {
      title: "Lekcje",
      blurb: "Korepetycje indywidualne i grupowe. Uczymy i tłumaczymy.",
      href: "#classes",
      image: img(758, 672, "Zdjęcie produktu"),
    },
    {
      title: "Akademia",
      blurb: "Kursy i przygotowanie do egzaminów. Przygotowujemy do wyzwań.",
      href: "/product/",
      image: img(379, 336, "Zdjęcie produktu"),
    },
    {
      title: "Sklep",
      blurb: "E-booki, materiały i produkty edukacyjne. Dajemy narzędzia do nauki.",
      href: "#materials",
      image: img(758, 672, "Zdjęcie produktu"),
    },
    {
      title: "Strefa",
      blurb: "Społeczność, wyzwania i rozwój. Budujemy społeczność.",
      href: "/newsletter/",
      image: img(379, 336, "Zdjęcie produktu"),
    },
  ],
  /** Remove any network you don't use. Available: YouTube, Instagram, LinkedIn, TikTok, X, Facebook. */
  socials: [
    { network: "Instagram", href: "#" },
    { network: "TikTok", href: "#" },
    { network: "Facebook", href: "#" },
  ] as const,
  columns: [
    {
      heading: "Więcej",
      links: [
        { label: "O mnie", href: "/about/" },
        { label: "Praca", href: "/jobs/" },
        { label: "Kontakt", href: "/contact/" },
      ],
    },
    {
      heading: "Nauka",
      links: [
        { label: "Lekcje", href: "#classes" },
        { label: "Sklep", href: "#materials" },
        { label: "Newsletter", href: "/newsletter/" },
      ],
    },
    {
      heading: "Produkty",
      links: [
        { label: "Akademia", href: "/product/" },
        { label: "Strefa", href: "/newsletter/" },
        { label: "Darmowy materiał", href: "/free-course/" },
      ],
    },
  ],
  legal: [
    { label: "Polityka prywatności", href: "/privacy-policy/" },
    { label: "Polityka cookies", href: "/cookie-policy/" },
  ] as LinkItem[],
};
