import type { SitePreset } from "./types";

const siteCity = "Kielce i okolice";
const cityLocative = "w Kielcach";
const siteName = "SPC POLSKA";

export const spcKielcePreset: SitePreset = {
  id: "spc-kielce",
  label: "SPC POLSKA Kielce",
  siteName,
  companyLegalName: "INT-HOUSE Sylwester Jaguś",
  siteCity,
  cityLocative,
  siteDefaultUrl: "https://serwis-pompyciepla.pl",
  email: "biuro@int-house.pl",
  phoneDisplay: "789 385 718",
  phoneE164: "+48789385718",
  address: "ul. Florentyny Malskiej 10A, 25-435 Kielce",
  addressStreet: "ul. Florentyny Malskiej 10A",
  addressCity: "Kielce",
  addressPostal: "25-435",
  serviceArea: "Kielce i okolice, dojazd do klienta",
  mapsQuery: "Serwis Pomp Ciepła Świętokrzyskie Kielce",
  mapsUrl: "https://maps.app.goo.gl/nrGiU56L4LTNrGBC9",
  googleReviewsUrl: "https://maps.app.goo.gl/nrGiU56L4LTNrGBC9",
  nip: "657-286-16-86",
  regon: "260704403",
  hours: "Pn - Pt: 7:00 - 20:00, Sb: 12:00 - 18:00",
  logoUrl: "/logo.png",
  logoIncludesName: false,
  faviconUrl: "/favicon.png",
  heroImage: "/gallery/hero-pompa-ciepla.png",
  siteTitle: `Serwis pomp ciepła Kielce | ${siteName}`,
  siteKeywords:
    "serwis pomp ciepła, naprawa pomp ciepła, konserwacja pomp ciepła, diagnostyka HVAC, VRF, wymienniki freonowe, Kielce",
  siteDescription: `Serwis i naprawa pomp ciepła każdej marki ${cityLocative} i okolicach. 1 rok gwarancji po naprawie. Zadzwoń: 789 385 718.`,
  ogImage: "/gallery/hero-pompa-ciepla.png",
  googleRating: 5.0,
  googleReviewCount: 10,
  partners: [],
  gallery: [
    {
      image: "/gallery/01-pompa-ciepla.jpg",
      alt: "Serwis pompy ciepła w domu jednorodzinnym, Kielce",
      caption: "Pompa ciepła w instalacji",
    },
    {
      image: "/gallery/02-pompa-ciepla-instalacja.jpg",
      alt: "Montaż i serwis pompy ciepła powietrze-woda",
      caption: "Instalacja pompy ciepła",
    },
    {
      image: "/gallery/03-taktowanie-pompy.jpg",
      alt: "Diagnostyka i regulacja pracy pompy ciepła",
      caption: "Diagnostyka i optymalizacja",
    },
    {
      image: "/gallery/04-kociol-kondensacyjny.webp",
      alt: "Serwis urządzeń grzewczych i kotłów kondensacyjnych",
      caption: "Systemy grzewcze",
    },
    {
      image: "/gallery/05-instalacja-grzewcza.jpg",
      alt: "Instalacja grzewcza i serwis urządzeń HVAC",
      caption: "Instalacja grzewcza",
    },
    {
      image: "/gallery/06-serwis-pompy.jpg",
      alt: "Serwis pomp ciepła na terenie Kielc i okolic",
      caption: "Serwis pomp ciepła",
    },
  ],
  reviews: [
    {
      name: "Michał D.",
      text: "Nie dość, że fachowa obsługa to jeszcze w miłej atmosferze. Od pierwszego kontaktu dało się zauważyć, że ma się do czynienia z kompetentną osobą. Usługa serwisowa wykonana na najwyższym poziomie. Polecam w całego serca.",
      source: "google",
      rating: 5,
      relativeTime: "2 lata temu",
    },
    {
      name: "Jakub P.",
      text: "Firma od spraw trudnych i beznadziejnych. Polecam.",
      source: "google",
      rating: 5,
      relativeTime: "2 lata temu",
    },
    {
      name: "Anna L.",
      text: "Jestem bardzo zadowolona z serwisu. Sprawna obsługa i super kontakt. Polecam bardzo, bo dziś o dobrego serwisanta ciężko.",
      source: "google",
      rating: 5,
      relativeTime: "2 lata temu",
    },
    {
      name: "Stanisław S.",
      text: "Firma godna polecenia, profesjonalne podejście do pracy i klienta. Polecam.",
      source: "google",
      rating: 5,
      relativeTime: "3 lata temu",
    },
    {
      name: "Paulina K.",
      text: "Polecam! Szybko, rzetelnie, jedyny serwis, który naprawił Galmet.",
      source: "google",
      rating: 5,
      relativeTime: "3 lata temu",
    },
  ],
  heroHeadline: "Serwis i naprawa pomp ciepła",
  heroBullets: [
    "Każda marka, każda usterka. 1 rok gwarancji po naprawie.",
    "Działamy od 2013 roku. Szybka reakcja na zgłoszenia w Kielce i okolicach.",
  ],
  footerTagline: "Serwis i naprawa pomp ciepła",
  servicesSectionSubtitle:
    "Diagnostyka, naprawa, konserwacja i optymalizacja pomp ciepła oraz instalacji freonowych.",
  gallerySectionSubtitle: "Realizacje serwisowe i naprawy pomp ciepła w Kielcach i okolicach.",
  services: [
    {
      icon: "wrench",
      title: "Naprawa pomp ciepła",
      desc: "Diagnostyka usterek i skuteczna naprawa każdej marki. 1 rok gwarancji po zakończeniu prac.",
    },
    {
      icon: "zap",
      title: "Konserwacja wymienników",
      desc: "Czyszczenie i konserwacja wymienników freonowych dla lepszej wydajności i niższych rachunków.",
    },
    {
      icon: "shield-check",
      title: "Przeglądy okresowe",
      desc: "Regularna konserwacja i optymalizacja pracy pompy, zapobieganie awariom i spadkom sprawności.",
    },
    {
      icon: "check-circle",
      title: "Lutowanie i rurociągi VRF",
      desc: "Twarde lutowanie srebrem i miedzią. Wykonywanie i naprawa rurociągów freonowych VRF.",
    },
    {
      icon: "alert-triangle",
      title: "Szybka reakcja na awarie",
      desc: "Sprawna obsługa zgłoszeń serwisowych. Minimalizujemy przestoje systemu grzewczego.",
    },
    {
      icon: "flame",
      title: "Optymalizacja ogrzewania",
      desc: "Regulacja i serwis systemów grzewczych, obniżenie kosztów eksploatacji pompy ciepła.",
    },
  ],
  faqs: [
    {
      q: "Czy serwisujecie pompy ciepła każdej marki?",
      a: `Tak. Naprawiamy i konserwujemy pompy ciepła wszystkich producentów ${cityLocative} i okolicach.`,
    },
    {
      q: "Ile kosztuje serwis pompy ciepła?",
      a: "Koszt zależy od rodzaju usterki i zakresu prac. Dokładną wycenę przedstawimy po diagnostyce lub rozmowie telefonicznej.",
    },
    {
      q: "Czy dajecie gwarancję na naprawę?",
      a: "Po naprawie otrzymujesz 1 rok gwarancji na wykonane usługi.",
    },
    {
      q: "Co obejmuje konserwacja wymienników freonowych?",
      a: "Czyszczenie, kontrola szczelności i konserwacja wymienników, aby pompa pracowała wydajniej i zużywała mniej energii.",
    },
    {
      q: "Czy dojeżdżacie do klienta w Kielcach i okolicach?",
      a: `Tak. Obsługujemy ${siteCity.toLowerCase()}. Przyjeżdżamy na miejsce z pełnym wyposażeniem serwisowym.`,
    },
  ],
  serviceOptionGroups: [
    {
      label: "Pompy ciepła",
      options: [
        "Naprawa pompy ciepła",
        "Diagnostyka i przegląd",
        "Konserwacja wymienników freonowych",
      ],
    },
    {
      label: "Instalacje freonowe",
      options: [
        "Naprawa rurociągów VRF",
        "Twarde lutowanie (srebro, miedź)",
        "Optymalizacja pracy systemu",
      ],
    },
    {
      label: "Pilne zgłoszenia",
      options: ["Awaria pompy ciepła", "Spadek sprawności ogrzewania", "Potrzebuję doradztwa"],
    },
  ],
};
