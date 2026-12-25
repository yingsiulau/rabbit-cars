// Mock-Daten der aktuellen Rabbit-Cars Occasionen (Stand: Scrape von
// autoscout24.ch/de/s/seller-63793, 25.12.2026).
// Später wird dieses Modul durch einen echten Fetch ersetzt (AS24 Händler-Feed / Listing API).
// Struktur bleibt gleich, damit der Umbau nur diese Datei betrifft.

export type VehicleCategory = "auto" | "camper" | "moto";

// The anchor id each category's section on /occasionen (and the homepage,
// for auto/moto) scrolls to. "auto" has none — it's the first section, so
// the page top already lands there.
export const CATEGORY_ANCHOR: Record<VehicleCategory, string | undefined> = {
  auto: undefined,
  camper: "camper",
  moto: "motorraeder",
};

export type Vehicle = {
  id: string;
  name: string;
  highlights: string;
  description?: string; // Longer free-text "Fahrzeugbeschreibung" from the listing
  price: string;
  firstRegistration: string; // MM.YYYY
  fuel: string;
  km: string;
  power: string;
  transmission: string;
  consumption?: string;
  range?: string;
  image: string;
  images?: string[]; // Additional gallery photos beyond the hero `image`
  detailUrl: string;
  category: VehicleCategory;
};

const BASE = "https://www.autoscout24.ch/de/hci/v2/2428/detail";
const IMG = (path: string) => `https://images.autoscout24.ch/public/listing/${path}?w=1920`;
const IMG2 = (path: string) => `https://listing-images.autoscout24.ch/listing/${path}?w=1920`;

const rawVehicles: Omit<Vehicle, "category">[] = [
  {
    id: "21091316",
    name: "Volvo V60 B3 Benzin Mild Hybrid Essential DCT",
    highlights: "CH Fahrzeug · 1. Hand · Seriöser Vorbesitzer · Garantie · Service · Mild Hybrid",
    description: `Schöner Volvo V60 B3 Mild Hybrid
CH Fahrzeug aus Seriöser 1.HAND
Inkl. Garantie
LED Scheinwerfer
Apple Carplay / Android Auto
Navi / Bluetooth / DAB Radio
Virtual Cockpit mit Google Maps
Rückfahrkamera
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 25'900.–",
    firstRegistration: "05.2024",
    fuel: "Mild-Hybrid Benzin/Elektro",
    km: "68'000 km",
    power: "163 PS (120 kW)",
    transmission: "Halbautomatisches Getriebe",
    consumption: "6.8 l/100 km",
    image: IMG("316/21091316/1728784182.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/316/21091316/910719428.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/316/21091316/152118619.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/316/21091316/45823932.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/316/21091316/1597705301.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/316/21091316/1309052426.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/316/21091316/1835243863.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/316/21091316/565338412.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/21091316`,
  },
  {
    id: "21091290",
    name: "Mercedes-Benz C 450 AMG 4Matic 7G-Tronic",
    highlights: "CH Fahrzeug · Garantie · Ab MFK · Ab Service · Burmester Soundsystem · DAB",
    description: `Schöner Mercedes-Benz C450 AMG 4MATIC
CH-Fahrzeug
12 Monate Garantie
Ab MFK 2026
Frisch ab Mercedes-Benz Service
Burmester Soundsystem
DAB+ / Radio / Bluetooth
Navigationssystem
Leder Alcantara Ausstattung
Sitzheizung
LED Scheinwerfer
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 20'900.–",
    firstRegistration: "01.2016",
    fuel: "Benzin",
    km: "144'000 km",
    power: "367 PS (270 kW)",
    transmission: "Automat",
    consumption: "7.9 l/100 km",
    image: IMG("290/21091290/1706870154.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/290/21091290/801505012.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/290/21091290/784923858.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/290/21091290/1138050515.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/290/21091290/1299975567.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/290/21091290/773086322.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/290/21091290/891439496.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/290/21091290/511714425.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/21091290`,
  },
  {
    id: "21056491",
    name: "Mercedes-Benz S 400 Coupé 4Matic 7G-Tronic",
    highlights: "Sehr Gepflegt · Frisch ab Service · Ab MFK · 8FACH Bereift · 12 Monate Garantie · Allrad",
    description: `Wunderschöner Mercedes-Benz S400 mit AMG Line
Sehr Gepflegtes Fahrzeug
Frisch ab Service + ab MFK
8FACH Bereift mit Kompletträder
12 Monate Garantie
Nahezu Vollausstattung Wie:
Burmester Soundsystem
360GRAD Kamera + Rückfahrkamera
Sitzheizung+Sitzkühlung
Keyless Entry+Go
Glasdach
Head-Up Display
Ambientebeleuchtung
Softclose
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 37'900.–",
    firstRegistration: "01.2017",
    fuel: "Benzin",
    km: "144'500 km",
    power: "367 PS (270 kW)",
    transmission: "Automat",
    consumption: "8.9 l/100 km",
    image: IMG("491/21056491/1414542491.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/491/21056491/239748858.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/491/21056491/204670045.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/491/21056491/1618462859.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/491/21056491/275609059.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/491/21056491/1626641630.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/491/21056491/1579286145.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/491/21056491/1907556016.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/21056491`,
  },
  {
    id: "21055755",
    name: "BMW 435i Cabriolet xDrive Steptronic",
    highlights: "Top Ausstattung · Keyless Entry+Go · Harman Kardon Soundsystem · Head-Up Display · Servicegepflegt · 12 Monate Garantie",
    description: `WUNDERSCHÖNER BMW 435i CABRIOLET XDRIVE
M-Packet
Servicegepflegt
Frisch ab MFK
12 Monate Garantie
Tolle Aussatttung Wie:
Harman Kardon Soundsystem
Nackenwärmer
Rückfahrkamera
LED Scheinwerfer
Keyless Entry + Go
DAB+ / Bluetooth / Navi
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 17'900.–",
    firstRegistration: "11.2014",
    fuel: "Benzin",
    km: "149'900 km",
    power: "306 PS (225 kW)",
    transmission: "Automat",
    consumption: "8.1 l/100 km",
    image: IMG("755/21055755/967345622.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/755/21055755/1514076567.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/755/21055755/1878423504.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/755/21055755/1742197023.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/755/21055755/303850493.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/755/21055755/1775474694.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/755/21055755/353307783.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/755/21055755/1402146611.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/21055755`,
  },
  {
    id: "21055793",
    name: "Maserati GranCabrio Sport Automatica",
    highlights: "Sehr Gepflegt · Frisch ab MFK · Frisch ab Maserati Service · H&R Tieferlegungsfedern · Tolle Farbkombination",
    description: `Wunderschöner Grancabrio Sport
Sehr Gepflegtes Fahrzeug
Frisch ab Maserati Service
Frisch ab MFK
H&R Tieferlegungsfedern
Tolle Farbkombination
UVM!!!

Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 44'900.–",
    firstRegistration: "03.2012",
    fuel: "Benzin",
    km: "94'500 km",
    power: "450 PS (331 kW)",
    transmission: "Automat",
    consumption: "14.5 l/100 km",
    image: IMG("793/21055793/228627860.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/793/21055793/1682338972.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/793/21055793/507545749.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/793/21055793/2133300541.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/793/21055793/2073924106.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/793/21055793/226900021.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/793/21055793/1847675842.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/793/21055793/299274823.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/21055793`,
  },
  {
    id: "21002092",
    name: "Lamborghini Urus E-Gear",
    highlights: "CH-Fahrzeug · Ab Service · Neue Reifen · Mattschwarz Foliert · Original Marrone Alcestis · Nahezu Vollausstattung",
    description: `Wunderschöner Urus in Seltener Farbkombination
CH-Fahrzeug
Professionell Matt Schwarz Foliert
Originalfarbe Marrone Alcestis (Braun/Gold)
Ab Service / ab MFK
Neue Reifen
Nahezu Vollausstattung Wie:
Head-Up Display
B&O 3D Soundsystem
Glasdach Inkl. Sonnenrollo
Q-Citura Ledersitze
23" Felgen
Massagesitze
Sitzheizung + Sitzkühlung
Elekt. Anhängerkupplung
Carbon Packet
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 184'900.–",
    firstRegistration: "01.2022",
    fuel: "Benzin",
    km: "106'000 km",
    power: "650 PS (478 kW)",
    transmission: "Halbautomatisches Getriebe",
    consumption: "12.7 l/100 km",
    image: IMG("92/21002092/507943622.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/92/21002092/1836444679.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/92/21002092/1195716376.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/92/21002092/1484634965.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/92/21002092/318431318.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/92/21002092/1931610678.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/92/21002092/365499956.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/92/21002092/2087527824.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/21002092`,
  },
  {
    id: "20992076",
    name: "BMW M3 DSG Limousine",
    highlights: "Grail Auspuffanlage · Titan Forged Felgen · KW Tieferlegung · Eventuri Ansaugung",
    description: `Wunderschöne und Sehr Gepflegte BMW M3 Limousine
Diverses Tuning Eingetragen
Wird Frisch ab MFK Verkauft
19" Titan Forged Felgen (Eingetragen)
Originalfelgen Vorhanden
KW Tieferlegung (Eingetragen)
Grail Auspuffanlage (Inkl. Gutachten)
Eventuri Ansaugung (Eingetragen)
Drosselklappensteller Ersetzt
DKG Komplettservice Inkl. Getriebe Neu Angelernt
Koppelstangen Vorne Ersetzt
Neue Starterbatterie
UVM!!!

Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 49'900.–",
    firstRegistration: "05.2011",
    fuel: "Benzin",
    km: "158'000 km",
    power: "420 PS (309 kW)",
    transmission: "Halbautomatisches Getriebe",
    consumption: "11.2 l/100 km",
    image: IMG("76/20992076/42420974.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/76/20992076/182860383.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/76/20992076/186766412.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/76/20992076/2086823846.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/76/20992076/1683383161.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/76/20992076/1898348946.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/76/20992076/1375263753.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/76/20992076/1063029426.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20992076`,
  },
  {
    id: "20966820",
    name: "Porsche Macan Turbo Performance PDK",
    highlights: "12 Monate Garantie · Zusätzlich Sommerreifen · Top Ausstattung · Gepflegter Zustand · Turbo Performance",
    description: `Schöner Porsche Turbo Performance
12 Monate Garantie
4 Zusätzliche Sommerreifen
Tolle Ausstattung Wie:
Keyless Entry+Drive
Panoramadach
Alcantara Dachhimmel
BOSE Soundsystem
Elekt. Sitze 18 Weg + Memory
Luftfahrwerk
21" Felgen
360GRAD Kamera + Rückfahrkamera
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf vorbehalten`,
    price: "CHF 39'900.–",
    firstRegistration: "04.2018",
    fuel: "Benzin",
    km: "104'000 km",
    power: "440 PS (324 kW)",
    transmission: "Halbautomatisches Getriebe",
    consumption: "9.7 l/100 km",
    image: IMG("820/20966820/741153067.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/820/20966820/1787140749.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/820/20966820/1451314423.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/820/20966820/881510420.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/820/20966820/832096038.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/820/20966820/1195480818.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/820/20966820/43094343.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/820/20966820/2050232782.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20966820`,
  },
  {
    id: "20923459",
    name: "VW T6 Multivan 2.0 TDI Trendline 4Motion DSG Bulli",
    highlights: "Anhängerkupplung · DSG · 4Motion Allrad · Rückfahrkamera · 12 Monate Garantie",
    description: `VW T6 Bulli 4MOTION
Ab Service
12MONATE Garantie
8FACH Bereift
DSG Automatik Getriebe
4MOTION Allrad
DAB+ Radio
Bluetooth
Rückfahrkamera
Anhängerkupplung
PDC
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 32'900.–",
    firstRegistration: "05.2019",
    fuel: "Diesel",
    km: "122'000 km",
    power: "150 PS (110 kW)",
    transmission: "Halbautomatisches Getriebe",
    consumption: "10.8 l/100 km",
    image: IMG("459/20923459/1687770564.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/459/20923459/674439932.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/459/20923459/1627858950.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/459/20923459/36768458.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/459/20923459/2045860561.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/459/20923459/316808466.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/459/20923459/1617542599.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/459/20923459/467433650.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20923459`,
  },
  {
    id: "20923273",
    name: "Jeep Grand Cherokee 6.4 V8 HEMI SRT8 Automatic",
    highlights: "Sehr gepflegt · 8-fach bereift · Garantie · Frisch ab Service · Frisch ab MFK",
    description: `All Black
Sehr Gepflegtes Fahrzeug
Frisch ab Service
Frisch ab MFK
12MONATE Garantie
Spezial Auspuffanlage mit Beiblatt
Trittbretter
Tolle Ausstattung wie:
Glas-Schiebedach
Carbon Applikationen
Sitzheizung + Sitzkühlung
Lenkradheizung
Keyless Entry+go
Rückfahrkamera
Harman Kardon Soundsystem
Alcantara Dachhimmel
Anhängerkupplung
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 32'900.–",
    firstRegistration: "01.2017",
    fuel: "Benzin",
    km: "129'000 km",
    power: "468 PS (344 kW)",
    transmission: "Automat",
    consumption: "13.5 l/100 km",
    image: IMG("273/20923273/606205843.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/273/20923273/790710474.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/273/20923273/1349479004.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/273/20923273/1902825883.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/273/20923273/875561538.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/273/20923273/1753238349.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/273/20923273/1244187646.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/273/20923273/1615773211.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20923273`,
  },
  {
    id: "20922097",
    name: "Audi Q5 40 TDI sport quattro S-tronic",
    highlights: "Tolle Ausstattung · Gepflegter Zustand · 360° Kamera · Glas-Schiebedach · S-Line",
    description: `Wunderschöner Audi Q5 40TDI
Gepflegter Zustand
Ab MFK + ab Service
12MONATE Garantie
Tolle Ausstattung wie:
Nappa Leder mit Rautensteppung
360GRAD Kamera + Rückfahrkamera
S-Line Interieur+exterieur
Panorama-Glasdach
Elekt. Sitze + Memory
Sitzheizung
LED Matrix Scheinwerfer
Totwinkelassistent + Laneassist
Abstandsregeltempomat
Keyless Entry+go
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 28'900.–",
    firstRegistration: "01.2020",
    fuel: "Diesel",
    km: "131'000 km",
    power: "190 PS (140 kW)",
    transmission: "Halbautomatisches Getriebe",
    consumption: "5.4 l/100 km",
    image: IMG("97/20922097/439536409.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/97/20922097/1492837560.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/97/20922097/906064450.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/97/20922097/739384842.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/97/20922097/1620303129.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/97/20922097/184384172.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/97/20922097/508234955.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/97/20922097/714067311.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20922097`,
  },
  {
    id: "20866980",
    name: "Volvo XC60 T6 AWD Summum Geartronic",
    highlights: "Frisch ab MFK · Ab Service · 8-fach bereift · Neue Reifen · Nahezu Vollausstattung",
    description: `Gepflegtes Fahrzeug
Ab MFK + ab Service
8FACH Bereift
Neue Reifen
Nahezu Vollausstattung wie:
BLIS
Harman Kardon Soundsystem
Lane Assist
Rückfahrkamera
Glasdach
Leder
Sitzheizung
UVM!!!

Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 14'900.–",
    firstRegistration: "06.2016",
    fuel: "Benzin",
    km: "192'000 km",
    power: "306 PS (225 kW)",
    transmission: "Automat",
    consumption: "7.7 l/100 km",
    image: IMG("980/20866980/923986757.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/980/20866980/1463781477.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/980/20866980/1813722161.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/980/20866980/1674925690.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/980/20866980/273536179.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/980/20866980/376775143.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/980/20866980/1553395312.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/980/20866980/1202890584.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20866980`,
  },
  {
    id: "20864046",
    name: "VW Golf R32 4Motion",
    highlights: "Wenig Kilometer · Nahezu Neuzustand · KW Fahrwerk · R8 Schalensitze · DSG Automatik",
    description: `Wunderschöner R32 mit Wenig Kilometer
Nahezu Neuzustand
Ab MFK + ab Service
Servicegepflegt Stets bei VW Vertretung
KW Fahrwerk (Eingetragen)
Spezial Felgen (Eingetragen)
R8 Schalensitze
DSG Automatikgetriebe
Blau/Violet Metallic
Schiebedach
Sitzheizung
Multifunktionslenkrad
Grosses Navi
UVM!!!

Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 29'900.–",
    firstRegistration: "03.2006",
    fuel: "Benzin",
    km: "88'000 km",
    power: "250 PS (184 kW)",
    transmission: "Automat",
    consumption: "9.8 l/100 km",
    image: IMG("46/20864046/678861958.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/46/20864046/761229262.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/46/20864046/1946318872.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/46/20864046/679206467.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/46/20864046/806529818.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/46/20864046/516574316.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/46/20864046/778555730.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/46/20864046/1915065617.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20864046`,
  },
  {
    id: "20820531",
    name: "VW Golf 2.0 TSI R 4Motion DSG",
    highlights: "8-fach bereift · Top gepflegt · Akrapovič Auspuffanlage · Facelift · Garantie",
    description: `Sehr Gepflegter VW Golf R Facelift
8FACH Bereift
AKRAPOVIC Auspuffanlage
12MONATE Garantie
Top Ausstattung wie:
Keyless Entry + Go
Abstandsregeltempomat
LED Scheinwerfer
Carbonleder
DAB+ / Navi / Bluetooth
Sportbremse RS3
Rückfahrkamera
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 23'500.–",
    firstRegistration: "07.2020",
    fuel: "Benzin",
    km: "137'000 km",
    power: "301 PS (221 kW)",
    transmission: "Halbautomatisches Getriebe",
    consumption: "7.2 l/100 km",
    image: IMG("531/20820531/1281094270.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/531/20820531/569062064.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/531/20820531/419675847.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/531/20820531/883329417.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/531/20820531/625634990.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/531/20820531/200686711.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/531/20820531/1275928789.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/531/20820531/528413564.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20820531`,
  },
  {
    id: "20801939",
    name: "Maserati Ghibli S Q4 3.0 V6 Automatica",
    highlights: "1. Hand · CH-Fahrzeug · Servicegepflegt immer bei Maserati · Frisch ab Service · Garantie",
    description: `Wunderschöner Maserati Ghibli SQ4
Tolle Farbkombination Perlmutweiss Metallic / Rot
Aus Seriöser 1.HAND
Wenig Kilometer
CH-Fahrzeug
Stets bei der Gleichen Maserati Garage Gewartet
Frisch ab Maserati Service
Ab MFK
12MONATE Garantie
Neue Sommerreifen
Inkl. Car-Cover + Batterie Ladegerät
Top Ausstattung wie:
Carbon Applikationen
21" Sport Felgen
Schiebedach
Sitzheizung
Rückfahrkamera
PDC
Navigation / DAB / Bluetooth
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 37'900.–",
    firstRegistration: "05.2014",
    fuel: "Benzin",
    km: "39'000 km",
    power: "411 PS (302 kW)",
    transmission: "Automat",
    consumption: "10.5 l/100 km",
    image: IMG2("939/20801939/1520143139.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/939/20801939/851443439.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/939/20801939/566551134.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/939/20801939/1932392902.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/939/20801939/1268569740.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/939/20801939/2076935919.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/939/20801939/1065740249.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/939/20801939/1404839535.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20801939`,
  },
  {
    id: "20748960",
    name: "VW Golf 2.0 TDI GTD DSG",
    highlights: "Tolle Ausstattung · Gepflegter Zustand · 12 Monate Garantie · Apple CarPlay · Rückfahrkamera",
    description: `Wunderschöner GTD mit DSG Automatikgetriebe
Sehr Gepflegter Zustand
Frisch ab MFK
12MONATE Garantie
Tolle Ausstattung wie:
Rückfahrkamera
IQ LED Scheinwerfer
Sitzheizung
Lenkradheizung
Abstandsregeltempomat
Apple Carplay
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 22'900.–",
    firstRegistration: "05.2022",
    fuel: "Diesel",
    km: "138'000 km",
    power: "200 PS (147 kW)",
    transmission: "Halbautomat",
    image: IMG2("960/20748960/2083298473.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/960/20748960/798244571.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/960/20748960/1026675963.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/960/20748960/933178948.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/960/20748960/2128003480.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/960/20748960/488133029.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/960/20748960/1948996438.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/960/20748960/1337363232.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20748960`,
  },
  {
    id: "20749056",
    name: "Mercedes-Benz G 500 AMG Line 9G-Tronic",
    highlights: "Emerald Green · 22\" Vossen Räder · Frisch ab MFK · 12 Monate Garantie · Burmester Soundsystem · AMG Line",
    description: `Wunderschöner G500 mit AMG Line
Emerald Green Metallic
8FACH mit 22" Vossen Räder
Frisch ab MFK
12MONATE Garantie
Tolle Ausstattung wie:
Schiebedach
Burmester Soundsystem
Sitzheizung + Sitzkühlung
360GRAD Kamera + Rückfahrkamera
LED Scheinwerfer
Sitzheizung Hinten
Abstandsregeltempomat
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 93'900.–",
    firstRegistration: "11.2018",
    fuel: "Benzin",
    km: "117'000 km",
    power: "422 PS (310 kW)",
    transmission: "Automat",
    image: IMG2("56/20749056/615285988.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/56/20749056/1733519985.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/56/20749056/1146465162.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/56/20749056/401121156.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/56/20749056/618446851.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/56/20749056/1662079554.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/56/20749056/1183098013.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/56/20749056/1167286194.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20749056`,
  },
  {
    id: "20722738",
    name: "Porsche Cayenne Turbo",
    highlights: "Top gepflegt · Nahezu Vollausstattung · 8-fach bereift · Frisch ab Service · Burmester Sound",
    description: `Wunderschöner Porsche Cayenne Turbo
Sehr Gepflegter Zustand
8FACH Bereift mit Komplettfelgen
12MONATE Garantie
Frisch ab Service
Top Ausstattung wie:
Burmester Soundsystem
Glasdach
18WEG Elekt. Sitze + Memory
LED Scheinwerfer
Abstandsregeltempomat
Elekt. Anhängerkupplung
360GRAD Kamera + Rückfahrkamera
Sport Chrono Packet
Sitzheizung + Sitzkühlung
4ZONEN Klimaanlage
Luftfahrwerk
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 44'900.–",
    firstRegistration: "04.2015",
    fuel: "Benzin",
    km: "72'000 km",
    power: "520 PS (382 kW)",
    transmission: "Automat",
    consumption: "11.5 l/100 km",
    image: IMG2("738/20722738/497442583.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/738/20722738/1131893514.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/738/20722738/982613693.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/738/20722738/516426698.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/738/20722738/1988045111.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/738/20722738/260626868.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/738/20722738/2074910458.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/738/20722738/1945040328.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20722738`,
  },
  {
    id: "20676398",
    name: "Mercedes-Benz AMG GT 4 53 4Matic+ Speedshift TCT Special Edition",
    highlights: "Special Edition · Facelift · Sehr gepflegt · Frisch ab MFK · Garantie · Frisch ab Mercedes Service",
    description: `Einzigartiger Mercedes-Benz GT4 53AMG Facelift
Wunderschöne Farbkombination
Sehr Gepflegt
Special Edition
Frisch ab MFK + Frisch ab Service
12MONATE Garantie
Nahezu Vollausgestattet mit:
Special Edition Packet
Premium Packet
Burmester Soundsystem
Glas-Schiebedach
Alcantara Dachhimmel
Multibeam LED Scheinwerfer
Sitzheizung + Sitzkühlung
Elekt. Sitze + Memory
360GRAD Kamera + Rückfahrkamera
Matt-Carbon Applikationen
Ambiente Beleuchtung
AMG Ride Control+
21"AMG Felgen
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 74'900.–",
    firstRegistration: "03.2022",
    fuel: "Mild-Hybrid Benzin/Elektro",
    km: "103'000 km",
    power: "435 PS (320 kW)",
    transmission: "Halbautomat",
    image: "https://listing-images.autoscout24.ch/listing/398/20676398/466432289.jpeg?w=1920",
    images: [
      "https://images.autoscout24.ch/public/listing/398/20676398/1128293285.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/398/20676398/1361042441.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/398/20676398/493445207.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/398/20676398/184647691.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/398/20676398/206073418.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/398/20676398/707143367.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/398/20676398/403718148.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20676398`,
  },
  {
    id: "20583360",
    name: "Mercedes-Benz E 220 d Coupé Avantgarde 9G-Tronic",
    highlights: "H&R Tieferlegung · JP Racing Felgen 20\" · Facelift · 8-fach bereift",
    description: `Wunderschöner E220D Facelift Modell
Sehr Gepflegtes Fahrzeug
H&R Tieferlegung (Eingetragen)
JP Racing Felgen 20" (Eingetragen)
8FACH Bereift
Neue Sommerreifen
Frisch ab Mercedes Service
Ambiente Beleuchtung
Rückfahrkamera
LED Scheinwerfer
Glas-Schiebedach
Diamond Grill
Sitzheizung
Virtual Cockpit
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 39'900.–",
    firstRegistration: "10.2020",
    fuel: "Diesel",
    km: "57'000 km",
    power: "194 PS (143 kW)",
    transmission: "Automat",
    image: IMG("360/20583360/706348760.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/360/20583360/2017606194.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/360/20583360/669010697.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/360/20583360/1053051880.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/360/20583360/100106805.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/360/20583360/858292151.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/360/20583360/385874359.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/360/20583360/1133874133.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20583360`,
  },
  {
    id: "20555312",
    name: "Porsche Taycan 4 Cross Turismo",
    highlights: "Garantie · CH-Fahrzeug · Panoramadach · 360°-Kamera · 21\" Felgen",
    description: `Wunderschöner Cross Turismo Taycan 4
CH-Fahrzeug mit Porsche Werksgarantie
4 Zusätzliche Winterreifen
Tolle Ausstattung wie:
21" Felgen
Panoramadach
Sitzheizung Vorne+hinten
Vollleder Ausstattung
Ambientebeleuchtung
Abstandsregeltempomat
360GRAD Kamera + Rückfahrkamera
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 59'900.–",
    firstRegistration: "04.2023",
    fuel: "Elektro",
    km: "38'000 km",
    power: "476 PS (350 kW)",
    transmission: "Automat",
    range: "389 km",
    image: IMG("312/20555312/935917962.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/312/20555312/1981943221.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/312/20555312/259404451.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/312/20555312/1523932959.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/312/20555312/611465120.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/312/20555312/165198901.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/312/20555312/1271097380.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/312/20555312/1587072198.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20555312`,
  },
  {
    id: "20488047",
    name: "Lamborghini Revuelto Verde Citrea",
    highlights: "Verde Citrea · Vor-OPF · Komplett PPF · Nahezu Vollausstattung · Top Spec",
    description: `Wunderschöner Revuelto in Verde Citrea Sonderlackierung
Komplett in PPF Schutzfolie Foliert (bei 0KM)
Vor OPF Modell Inkl. Auspuff Klappensteuerung
Nahezu Vollausstattung
High Assistant
Fully Electric and Heated Seats
Inverted Stitching
Headlamps Package
Rear View Camera
Windscreen Frame of Front Bonnet in Shy Black
Passenger Display
Contrast Color Trim
Floor Mats With Leader Border
Smartphone Interface (Apple Car Play)
Stitching Inverted
Carpets Bicolor
Embroidered Lamborghini Logo on Headrest
Interior Details Carbon Package
Q-Citura on Roof, + Door Panel
Steering Wheel Carbon Package Corsa Tex
Rims Alanero 21/22 Shiny Black
Cupholder on Dashborder
Nero Lucido CCB Brak Calipers
Eninge Frame Inserts on Cofango in Shiny Black
Style Package-High Gloss Black
Verde Citrea

(Professional Pictures by Phpics Photography)

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 484'900.–",
    firstRegistration: "05.2025",
    fuel: "Plug-in Hybrid",
    km: "5'800 km",
    power: "1'015 PS (747 kW)",
    transmission: "Halbautomat",
    image: IMG("47/20488047/1662266596.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/47/20488047/43658829.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/47/20488047/1453178145.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/47/20488047/615358280.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/47/20488047/713581413.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/47/20488047/263868363.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/47/20488047/28221245.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/47/20488047/496841587.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/20488047`,
  },
  {
    id: "12846160",
    name: "Porsche Cayenne Turbo",
    highlights: "Frisch ab MFK & Service · Garantie · 21\" Felgen · Burmester Sound",
    description: `Sehr Gepflegter Porsche Cayenne Turbo
CH-Fahrzeug
Frisch ab MFK + Frisch ab Service
12MONATE Garantie
4 Sommerreifen Zusätzlich
Top Ausstattung wie:
Apple Carplay / Android Auto Nachrüstung
Spezial Heckleuchten
21" Turbo Felgen
Burmester Soundsystem
Alcantara Dachhimmel
Schiebedach
Rückfahrkamera
Elektl. Heckklappe
Elekt. Sitze
Luftfahrwerk
UVM!!!

Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 18'900.–",
    firstRegistration: "09.2010",
    fuel: "Benzin",
    km: "174'000 km",
    power: "500 PS (368 kW)",
    transmission: "Automat",
    consumption: "11.5 l/100 km",
    image: IMG("160/12846160/278466803.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/160/12846160/292816304.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/160/12846160/563964044.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/160/12846160/1751561310.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/160/12846160/166298443.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/160/12846160/353693877.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/160/12846160/1508821242.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/160/12846160/838232053.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/12846160`,
  },
  {
    id: "12834833",
    name: "Ford Mustang Fastback 5.0 V8 GT Automat",
    highlights: "12 Monate Garantie · Frisch ab Service · Neue Reifen · Rückfahrkamera",
    description: `Wunderschöner Ford Mustang 5.0 GT
Frisch ab Service + ab MFK
12MONATE QUALITY1 Garantie
Neue Bremsen Vorne+hinten
Nahezu Neue Reifen
Frontspoiler
Distanzscheiben
Tolle Ausstattung wie:
Rückfahrkamera
Sitzheizung+sitzkühlung
Navigationssystem
Tempomat
Keyless Entry + Go
UVM!!!

Leasing/Kredit/Eintausch Möglich
!!!Bei Uns Bezahlen Sie Keinerlei Ablieferungskosten!!!
Wir Sind Momentan auf der Suche nach Geprüften und Gepflegten Fahrzeugen!!!
Irrtümer und Zwischenverkauf Vorbehalten`,
    price: "CHF 38'900.–",
    firstRegistration: "12.2018",
    fuel: "Benzin",
    km: "76'000 km",
    power: "422 PS (310 kW)",
    transmission: "Automat",
    consumption: "12 l/100 km",
    image: IMG("833/12834833/1912336995.jpeg"),
    images: [
      "https://images.autoscout24.ch/public/listing/833/12834833/776131779.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/833/12834833/793227852.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/833/12834833/906946375.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/833/12834833/816094222.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/833/12834833/769955749.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/833/12834833/1547249321.jpeg?w=1920",
      "https://images.autoscout24.ch/public/listing/833/12834833/1356329611.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/12834833`,
  },
];

export const vehicles: Vehicle[] = rawVehicles.map((v) => ({ ...v, category: "auto" }));
