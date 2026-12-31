export const company = {
  liveLeadsEnabled: import.meta.env.PUBLIC_LIVE_LEADS === 'true',
  "name": "Seghers Elektricien",
  "domain": "https://www.segherselektricien.nl",
  "skin": 1,
  "mapSide": "left",
  "clientId": "segherselektricien",
  "phone": "+31 85 212 4690",
  "phoneLink": "tel:+31852124690",
  "whatsapp": "https://wa.me/31852124690",
  "email": "info@segherselektricien.nl",
  "leadEmail": "info@segherselektricien.nl",
  "telegramChatId": "",
  "portalUrl": "https://segherselektricien.leadswebdashagency.nl/api/leads",
  "reviewUrl": "https://www.segherselektricien.nl/review",
  "googleReviewUrl": "https://g.page/r/CbIT6CN7firHEBM/review",
  "webhook": "https://webdash-lead-router.little-king-94cc.workers.dev",
  "address": "Wethouder Van Wellaan 115",
  "postalCode": "5701 CD",
  "city": "Helmond",
  "region": "Noord-Brabant",
  "geo": {
    "lat": 51.48359646,
    "lng": 5.67556185
  },
  "kvk": "",
  "openingHours": [
    {
      "day": "Maandag",
      "hours": "24/7 spoed"
    },
    {
      "day": "Dinsdag",
      "hours": "24/7 spoed"
    },
    {
      "day": "Woensdag",
      "hours": "24/7 spoed"
    },
    {
      "day": "Donderdag",
      "hours": "24/7 spoed"
    },
    {
      "day": "Vrijdag",
      "hours": "24/7 spoed"
    },
    {
      "day": "Zaterdag",
      "hours": "24/7 spoed"
    },
    {
      "day": "Zondag",
      "hours": "24/7 spoed"
    }
  ],
  "defaultKeywords": "elektricien Helmond, laadpaal, meterkast, stroomstoring, thuisbatterij",
  "showConfiguratorPrices": false,
  "enableLaadpaalFlow": true
};
export const serviceCategories = [
  {
    "name": "Groepenkast & Meterkast",
    "slug": "groepenkast-meterkast",
    "icon": "panel"
  },
  {
    "name": "Storingen & Spoedservice",
    "slug": "storingen-spoedservice",
    "icon": "bolt"
  },
  {
    "name": "Laadpalen, Zonnepanelen & Verduurzaming",
    "slug": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "evCharger"
  },
  {
    "name": "Elektra aanleggen & Renoveren",
    "slug": "elektra-aanleggen-renoveren",
    "icon": "plug"
  },
  {
    "name": "Verlichting, Domotica & Beveiliging",
    "slug": "verlichting-domotica-beveiliging",
    "icon": "sun"
  },
  {
    "name": "Keuringen & Aarding",
    "slug": "keuringen-aarding",
    "icon": "shield"
  }
];
export const services = [
  {
    "name": "Groepenkast vervangen",
    "slug": "groepenkast-vervangen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Van stoppen naar automaten"
  },
  {
    "name": "Groepenkast uitbreiden",
    "slug": "groepenkast-uitbreiden",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Ruimte voor nieuwe apparaten"
  },
  {
    "name": "Meterkast vervangen",
    "slug": "meterkast-vervangen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Meer dan de verdeelkast alleen"
  },
  {
    "name": "Extra groep aanleggen",
    "slug": "extra-groep-aanleggen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Een eigen circuit voor één toestel"
  },
  {
    "name": "3-fase aansluiting aanleggen",
    "slug": "3-fase-aansluiting-aanleggen",
    "category": "groepenkast-meterkast",
    "icon": "gauge",
    "shortDesc": "Van één naar drie fasen"
  },
  {
    "name": "Krachtstroom aanleggen",
    "slug": "krachtstroom-aanleggen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Voeding voor machines en werkplaats"
  },
  {
    "name": "Perilex aansluiting aanleggen",
    "slug": "perilex-aansluiting-aanleggen",
    "category": "groepenkast-meterkast",
    "icon": "plug",
    "shortDesc": "De juiste aansluiting voor inductie"
  },
  {
    "name": "Aardlekschakelaar vervangen",
    "slug": "aardlekschakelaar-vervangen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Als de beveiliging niet reageert"
  },
  {
    "name": "Hoofdschakelaar plaatsen",
    "slug": "hoofdschakelaar-plaatsen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "De installatie centraal uitschakelen"
  },
  {
    "name": "Overspanningsbeveiliging plaatsen",
    "slug": "overspanningsbeveiliging-plaatsen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Bescherming tegen spanningspieken"
  },
  {
    "name": "Stroomstoring verhelpen",
    "slug": "stroomstoring-verhelpen",
    "category": "storingen-spoedservice",
    "icon": "bolt",
    "shortDesc": "Een deel van het huis zit zonder stroom"
  },
  {
    "name": "Kortsluiting oplossen",
    "slug": "kortsluiting-oplossen",
    "category": "storingen-spoedservice",
    "icon": "bolt",
    "shortDesc": "Direct uitval bij inschakelen"
  },
  {
    "name": "Aardlekstoring verhelpen",
    "slug": "aardlekstoring-verhelpen",
    "category": "storingen-spoedservice",
    "icon": "bolt",
    "shortDesc": "Een aardlek dat steeds terugkomt"
  },
  {
    "name": "Elektricien spoed 24/7",
    "slug": "elektricien-spoed-24-7",
    "category": "storingen-spoedservice",
    "icon": "bolt",
    "shortDesc": "Spoedhulp bij elektrische uitval"
  },
  {
    "name": "Laadpaal installeren",
    "slug": "laadpaal-installeren",
    "category": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "evCharger",
    "shortDesc": "Laden op je eigen oprit"
  },
  {
    "name": "Zakelijke laadpaal installeren",
    "slug": "zakelijke-laadpaal-installeren",
    "category": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "car",
    "shortDesc": "Laden voor personeel en bezoekers"
  },
  {
    "name": "Zonnepanelen aansluiten",
    "slug": "zonnepanelen-aansluiten",
    "category": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "sun",
    "shortDesc": "Zonnestroom naar de verdeler"
  },
  {
    "name": "Thuisbatterij installeren",
    "slug": "thuisbatterij-installeren",
    "category": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "battery",
    "shortDesc": "Zonnestroom bewaren voor de avond"
  },
  {
    "name": "Omvormer aansluiten",
    "slug": "omvormer-aansluiten",
    "category": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "evCharger",
    "shortDesc": "De schakel tussen opwek en woning"
  },
  {
    "name": "Warmtepomp aansluiten op meterkast",
    "slug": "warmtepomp-aansluiten-op-meterkast",
    "category": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "evCharger",
    "shortDesc": "Stroom voor binnen- en buitenunit"
  },
  {
    "name": "Elektra aanleggen",
    "slug": "elektra-aanleggen",
    "category": "elektra-aanleggen-renoveren",
    "icon": "home",
    "shortDesc": "Van plattegrond naar stroompunten"
  },
  {
    "name": "Elektra renoveren",
    "slug": "elektra-renoveren",
    "category": "elektra-aanleggen-renoveren",
    "icon": "plug",
    "shortDesc": "De woning per ruimte vernieuwen"
  },
  {
    "name": "Elektra keuken aanleggen",
    "slug": "elektra-keuken-aanleggen",
    "category": "elektra-aanleggen-renoveren",
    "icon": "plug",
    "shortDesc": "De keuken klaar voor montage"
  },
  {
    "name": "Elektra badkamer aanleggen",
    "slug": "elektra-badkamer-aanleggen",
    "category": "elektra-aanleggen-renoveren",
    "icon": "plug",
    "shortDesc": "Stroompunten rond bad en douche"
  },
  {
    "name": "Stopcontact aanleggen",
    "slug": "stopcontact-aanleggen",
    "category": "elektra-aanleggen-renoveren",
    "icon": "plug",
    "shortDesc": "Stroom waar je het gebruikt"
  },
  {
    "name": "Lichtschakelaar plaatsen",
    "slug": "lichtschakelaar-plaatsen",
    "category": "elektra-aanleggen-renoveren",
    "icon": "plug",
    "shortDesc": "Licht bedienen vanaf de juiste plek"
  },
  {
    "name": "Elektriciteitsdraden trekken",
    "slug": "elektriciteitsdraden-trekken",
    "category": "elektra-aanleggen-renoveren",
    "icon": "plug",
    "shortDesc": "Nieuwe bedrading in bestaande buizen"
  },
  {
    "name": "Buitenstopcontact aanleggen",
    "slug": "buitenstopcontact-aanleggen",
    "category": "elektra-aanleggen-renoveren",
    "icon": "plug",
    "shortDesc": "Buiten stroom voor tuin en terras"
  },
  {
    "name": "Verlichting installeren",
    "slug": "verlichting-installeren",
    "category": "verlichting-domotica-beveiliging",
    "icon": "sun",
    "shortDesc": "Een lichtplan per activiteit"
  },
  {
    "name": "Inbouwspots plaatsen",
    "slug": "inbouwspots-plaatsen",
    "category": "verlichting-domotica-beveiliging",
    "icon": "sun",
    "shortDesc": "Spots op de juiste afstand"
  },
  {
    "name": "Tuinverlichting aanleggen",
    "slug": "tuinverlichting-aanleggen",
    "category": "verlichting-domotica-beveiliging",
    "icon": "sun",
    "shortDesc": "Een verlicht pad zonder verblinding"
  },
  {
    "name": "Domotica installeren",
    "slug": "domotica-installeren",
    "category": "verlichting-domotica-beveiliging",
    "icon": "sun",
    "shortDesc": "Slim wonen met gewone knoppen"
  },
  {
    "name": "Rookmelders plaatsen",
    "slug": "rookmelders-plaatsen",
    "category": "verlichting-domotica-beveiliging",
    "icon": "sun",
    "shortDesc": "Een alarm dat je ook boven hoort"
  },
  {
    "name": "Intercom installeren",
    "slug": "intercom-installeren",
    "category": "verlichting-domotica-beveiliging",
    "icon": "sun",
    "shortDesc": "Spreken met bezoekers aan de deur"
  },
  {
    "name": "Slimme deurbel aansluiten",
    "slug": "slimme-deurbel-aansluiten",
    "category": "verlichting-domotica-beveiliging",
    "icon": "sun",
    "shortDesc": "Beeld en geluid bij de voordeur"
  },
  {
    "name": "Camerabeveiliging installeren",
    "slug": "camerabeveiliging-installeren",
    "category": "verlichting-domotica-beveiliging",
    "icon": "camera",
    "shortDesc": "Zicht op je eigen terrein"
  },
  {
    "name": "UTP-kabel trekken",
    "slug": "utp-kabel-trekken",
    "category": "verlichting-domotica-beveiliging",
    "icon": "cpu",
    "shortDesc": "Een vaste verbinding naar je werkplek"
  },
  {
    "name": "NEN 1010 keuring",
    "slug": "nen-1010-keuring",
    "category": "keuringen-aarding",
    "icon": "shield",
    "shortDesc": "Controle bij oplevering of wijziging"
  },
  {
    "name": "NEN 3140 keuring",
    "slug": "nen-3140-keuring",
    "category": "keuringen-aarding",
    "icon": "shield",
    "shortDesc": "Veilig gebruik op de werkvloer"
  },
  {
    "name": "Scope 10 keuring",
    "slug": "scope-10-keuring",
    "category": "keuringen-aarding",
    "icon": "shield",
    "shortDesc": "Brandrisico en de verzekeringsvraag"
  },
  {
    "name": "Aardpen slaan",
    "slug": "aardpen-slaan",
    "category": "keuringen-aarding",
    "icon": "shield",
    "shortDesc": "Een aardelektrode voor je pand"
  },
  {
    "name": "Aarding controleren",
    "slug": "aarding-controleren",
    "category": "keuringen-aarding",
    "icon": "shield",
    "shortDesc": "Aarding laten doormeten"
  }
];
export const locations = [
  {
    "name": "Helmond",
    "slug": "helmond",
    "lat": 51.479,
    "lng": 5.658
  },
  {
    "name": "Deurne",
    "slug": "deurne",
    "lat": 51.464,
    "lng": 5.796
  },
  {
    "name": "Asten",
    "slug": "asten",
    "lat": 51.405,
    "lng": 5.748
  },
  {
    "name": "Someren",
    "slug": "someren",
    "lat": 51.385,
    "lng": 5.711
  },
  {
    "name": "Bakel",
    "slug": "bakel",
    "lat": 51.503,
    "lng": 5.741
  },
  {
    "name": "Liessel",
    "slug": "liessel",
    "lat": 51.413,
    "lng": 5.82
  },
  {
    "name": "Vlierden",
    "slug": "vlierden",
    "lat": 51.445,
    "lng": 5.758
  },
  {
    "name": "Mierlo",
    "slug": "mierlo",
    "lat": 51.44,
    "lng": 5.619
  },
  {
    "name": "Geldrop",
    "slug": "geldrop",
    "lat": 51.422,
    "lng": 5.559
  },
  {
    "name": "Nuenen",
    "slug": "nuenen",
    "lat": 51.47,
    "lng": 5.552
  },
  {
    "name": "Eindhoven",
    "slug": "eindhoven",
    "lat": 51.441,
    "lng": 5.48
  },
  {
    "name": "Beek en Donk",
    "slug": "beek-en-donk",
    "lat": 51.535,
    "lng": 5.63
  },
  {
    "name": "Aarle-Rixtel",
    "slug": "aarle-rixtel",
    "lat": 51.51,
    "lng": 5.638
  },
  {
    "name": "Lieshout",
    "slug": "lieshout",
    "lat": 51.52,
    "lng": 5.595
  },
  {
    "name": "Mariahout",
    "slug": "mariahout",
    "lat": 51.54,
    "lng": 5.572
  },
  {
    "name": "Gemert",
    "slug": "gemert",
    "lat": 51.555,
    "lng": 5.69
  }
];
export const specializations = [
  {
    "name": "Stroomstoring verhelpen",
    "slug": "stroomstoring-verhelpen",
    "category": "storingen-spoedservice",
    "icon": "bolt",
    "shortDesc": "Een deel van het huis zit zonder stroom",
    "image": "/spoedservice.webp",
    "imageAlt": "Stroomstoring verhelpen",
    "desc": "Een donkere kamer of uitval in de hele woning? Bespreek de storing direct."
  },
  {
    "name": "Groepenkast vervangen",
    "slug": "groepenkast-vervangen",
    "category": "groepenkast-meterkast",
    "icon": "panel",
    "shortDesc": "Van stoppen naar automaten",
    "image": "/groepenkast.webp",
    "imageAlt": "Groepenkast vervangen",
    "desc": "Vervang een oude stoppenkast en maak ruimte voor nieuwe apparaten."
  },
  {
    "name": "Laadpaal installeren",
    "slug": "laadpaal-installeren",
    "category": "laadpalen-zonnepanelen-verduurzaming",
    "icon": "evCharger",
    "shortDesc": "Laden op je eigen oprit",
    "image": "/laadpalen.webp",
    "imageAlt": "Laadpaal installeren",
    "desc": "Kies een laadpunt dat past bij je auto, oprit en stroomverbruik."
  },
  {
    "name": "Elektra aanleggen",
    "slug": "elektra-aanleggen",
    "category": "elektra-aanleggen-renoveren",
    "icon": "home",
    "shortDesc": "Van plattegrond naar stroompunten",
    "image": "/elektrische-installaties.webp",
    "imageAlt": "Elektra aanleggen",
    "desc": "Plan stopcontacten, schakelaars en groepen vóór de afwerking."
  },
  {
    "name": "3-fase aansluiting aanleggen",
    "slug": "3-fase-aansluiting-aanleggen",
    "category": "groepenkast-meterkast",
    "icon": "gauge",
    "shortDesc": "Van één naar drie fasen",
    "image": "/industriele-elektra.webp",
    "imageAlt": "3-fase aansluiting aanleggen",
    "desc": "Bereid je installatie voor op de overstap met de netbeheerder."
  },
  {
    "name": "Perilex aansluiting aanleggen",
    "slug": "perilex-aansluiting-aanleggen",
    "category": "groepenkast-meterkast",
    "icon": "plug",
    "shortDesc": "De juiste aansluiting voor inductie",
    "image": "/krachtstroom-kookplaat.webp",
    "imageAlt": "Perilex aansluiting aanleggen",
    "desc": "Stem de aansluiting voor inductie af op de kookplaat en de keuken."
  }
];
export const usps = [
  {
    "icon": "phone",
    "title": "24/7 spoed",
    "subtext": "Direct telefonisch overleg"
  },
  {
    "icon": "mapPin",
    "title": "Uit Helmond",
    "subtext": "Ook in omliggende plaatsen"
  },
  {
    "icon": "panel",
    "title": "Zelf samenstellen",
    "subtext": "Groepenkast of laadpaal"
  },
  {
    "icon": "calculator",
    "title": "Besparingscheck",
    "subtext": "Reken met je eigen tarieven"
  }
];
export const galleryImages = [
  {
    "src": "/verlichting.webp",
    "alt": "Verlichting in huis"
  },
  {
    "src": "/zonnepanelen.webp",
    "alt": "Zonnepanelen"
  },
  {
    "src": "/thuisbatterij.webp",
    "alt": "Thuisbatterij"
  },
  {
    "src": "/verbouwing-renovatie.webp",
    "alt": "Renovatie"
  },
  {
    "src": "/groepenkast.webp",
    "alt": "Groepenkast"
  },
  {
    "src": "/laadpalen.webp",
    "alt": "Thuisladen"
  }
];
