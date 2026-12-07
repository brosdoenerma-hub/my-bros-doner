// TV-Steuerung aus BRO’S-OS. Online über das bestehende Publish Center veröffentlichen.
window.BROS_TV_NOTICES={
  "productOrder": {
    "drinks": [
      "redbull",
      "softdrink",
      "artikel-b303302c",
      "salgam",
      "kaffee",
      "wasser",
      "fruchtsaft",
      "ayran",
      "softdrink-1l"
    ]
  },
  "version": 1,
  "intervalMs": 3000,
  "slides": [
    {
      "id": "soup-2",
      "type": "soup",
      "enabled": false,
      "title": "Tagessuppe",
      "message": "„Täglich frisch – nur solange der Vorrat reicht.“\nMercimek (LInsen)c- oder Yayla Çorbası (Joghurt) nach Tagesangebot. Mit Dönerbrot, Brot inklusive.",
      "image": "assets/products/neue-produkte/tagessuppe-linsen.jpg"
    },
    {
      "id": "upcoming-3",
      "type": "upcoming",
      "enabled": true,
      "kicker": "Freut euch – demnächst bei BRO’S",
      "title": "Mini-Hähnchenschnitzel",
      "message": "Mit Mini-Kartoffeln und Kräuterjoghurtsoße mit Dill.",
      "image": "assets/products/mini-haehnchenschnitzel-vorschau.jpg"
    },
    {
      "id": "falafel",
      "type": "upcoming",
      "enabled": false,
      "kicker": "Freut euch – demnächst bei BRO’S",
      "title": "Falafel",
      "message": "Bald neu in unserem Sortiment.",
      "image": "assets/products/falafel-vorschau.jpg"
    },
    {
      "id": "suesskartoffeln",
      "type": "upcoming",
      "enabled": false,
      "kicker": "Freut euch – demnächst bei BRO’S",
      "title": "Süßkartoffeln",
      "message": "Eine neue Beilage – demnächst im Sortiment.",
      "image": "assets/products/suesskartoffeln-vorschau.jpg"
    },
    {
      "id": "lahmacun",
      "type": "upcoming",
      "enabled": true,
      "kicker": "Freut euch – demnächst bei BRO’S",
      "title": "Lahmacun",
      "message": "Demnächst im Sortiment.",
      "image": "assets/products/lahmacun-vorschau.jpg"
    },
    {
      "id": "configure-4",
      "type": "configure",
      "enabled": true
    },
    {
      "id": "mitteilung-5853bddc",
      "type": "logo",
      "enabled": true,
      "kicker": "Aktuelle Mitteilung",
      "title": "Neue Mitteilung",
      "message": ""
    },
    {
      "id": "tortilla-launch",
      "type": "announcement",
      "enabled": true,
      "kicker": "Neu bei Bro’s",
      "title": "Tortilla Döner",
      "message": "Mexiko trifft Türkei!\nMit unserer geheimen Rezeptur.",
      "image": "assets/products/bros-catalog-9457c49b-1fd8-4df3-8b4e-682764771fdb.png"
    }
  ],
  "playlists": [
    {
      "id": "tv-order",
      "name": "Bestellen & Menüs",
      "entries": [
        {
          "type": "board",
          "board": 3,
          "seconds": 5
        },
        {
          "type": "notice",
          "slideId": "tortilla-launch",
          "seconds": 10
        }
      ]
    },
    {
      "id": "tv-deals",
      "name": "Sparangebote & Mitteilungen",
      "entries": [
        {
          "type": "board",
          "board": 4,
          "seconds": 24
        },
        {
          "type": "notice",
          "slideId": "lahmacun",
          "seconds": 4
        },
        {
          "type": "notice",
          "slideId": "upcoming-3",
          "seconds": 4
        }
      ]
    }
  ]
};
