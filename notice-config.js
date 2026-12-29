// Aktuelle Öffnungszeiten für den heutigen Tag ermitteln
function getTodayClosingTime() {
  const today = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Berlin",
    weekday: "short"
  }).format(new Date());

  const days = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6
  };

  const dayNumber = days[today];
  const hours = shopHours.weekly[dayNumber];

  if (!hours || hours[0]?.closed) {
    return "Heute geschlossen";
  }

  return `Heute bis ${hours[0].close} Uhr`;
}

// Mitteilung
const shopNotice = {
  "enabled": true,
  "eyebrow": "Aktuelle Mitteilung",
  "title": "NEU! Treue Bonuskarte & Digitale Stempel für Kunden mit Anmeldung erhältlich, freu dich auf deinen 11. Gratis Döner !",
  "message": "Für digitale Stempelkarten und Bonuskarten gilt: Deinen Gratis-Döner kannst du ab dem nächsten Werktag nach dem Erreichen von zehn Stempeln einlösen.",
  "cta": "",
  "tone": "gold",
  "showOnWebsite": true,
  "eventBanner": {
    "enabled": false,
    "label": "Veranstaltung · unser Koorpertaionspartner",
    "title": "Mannheimer Weihnachtscircus",
    "details": "18.12.2026 – 06.01.2027 · Neuer Messplatz Mannheim",
    "link": "https://mannheimer-weihnachtscircus.de/",
    "linkText": "Programm & Termine"
  },
  "additional": [
    {
      "id": "hinweis-f2f8103a",
      "enabled": true,
      "eyebrow": "",
      "title": "2 Basissoßen gratis",
      "message": "",
      "cta": "",
      "tone": "gold",
      "showOnWebsite": true
    }
  ]
};