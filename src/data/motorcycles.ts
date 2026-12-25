// Mock-Daten der aktuellen Rabbit-Cars Motorräder (Stand: Scrape von
// motoscout24.ch/de/s/seller-63793, 25.12.2026).
// Später wird dieses Modul durch einen echten Fetch ersetzt (AS24 Händler-Feed / Listing API).

import type { Vehicle } from "./vehicles";

const BASE = "https://www.motoscout24.ch/de/d";
const IMG = (path: string) => `https://listing-images.motoscout24.ch/listing/${path}?w=1920`;

const rawMotorcycles: Omit<Vehicle, "category">[] = [
  {
    id: "20520504",
    name: "Ducati Streetfighter V2",
    highlights: "Carbon Felgen · Diverse Carbon Applikationen · QD Komplettauspuffanlage · Spezial Fussraster · Kurzheck · Offenes Kupplungsgehäuse",
    description: `Wunderschöne Streetfighter V2 aus 1.HAND
Bis 3.2028 Werksgarantie
QD Komplett-Auspuffanlage (mit Gutachten)
Carbon Felgen (Original Felgen Vorhanden Inkl. Pneu)
Andere Übersetzung + Motoren Mapping von DUCATI
Neue Pirelli Rosso Iv Reifen
Spezial Fussraster Anlage
Spezial Verstellbare Kupplungs und Bremshebel
Kurzheck Inkl. Spezial Blinker
Offenes Kupplungsgehäuse
Diverse Carbon Applikationen wie:
Carbon Winglets
Carbon Heckabdeckung
Carbon Lampenabdeckung Oben + Unten
Carbon Seitenabdeckungen
Carbon Schutzblech Vorne + Hinten
Carbon Kettenschutz
UVM!!`,
    price: "CHF 26'900.–",
    firstRegistration: "03.2024",
    fuel: "Benzin",
    km: "7'200 km",
    power: "152 PS (112 kW)",
    transmission: "Schaltgetriebe manuell",
    image: IMG("504/20520504/643795038.jpeg"),
    images: [
      "https://listing-images.motoscout24.ch/listing/504/20520504/1806612306.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/504/20520504/475336875.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/504/20520504/2017906016.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/504/20520504/1011829580.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/504/20520504/1500708936.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/504/20520504/867881729.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/504/20520504/1885693260.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/ducati-streetfighter-v2-20520504`,
  },
  {
    id: "12632297",
    name: "Harley-Davidson FLSS Softail Bündnerbike Custom",
    highlights: "Alles geprüft · Bündnerbike · Komplettumbau · 300er Reifen · Brembo Bremsen",
    description: `Bündnerbike Komplettumbau
Einer der Schönsten Custombikes der Schweiz
Muss in Echt Gesehen Werden, Unglaublich
Brutaler Sound (Legal!)
Alles Eingetragen und Geprüft
300ER Reifen Hinten
Brembo Bremsanlage
OEHLINS Gabel
Luftfahrwerk Hinterachs
Kesstech Komplettanlage mit Klappensteuerung
Midland Luftfilter
Spezial Lackierung
Spezial Felgen
Heckumbau Komplett Bündnerbike
Rahmenumbau Bike Factory Graubünden
Fustrasteranlage PM
Spezial Tacho Integriert
Blinker Integriert im Lenker und Heckschürze
Sattel mit Rautensteppung
UVM!!!

Leasing/Kredit Möglich`,
    price: "CHF 79'900.–",
    firstRegistration: "08.2017",
    fuel: "Benzin",
    km: "2'500 km",
    power: "92 PS (68 kW)",
    transmission: "Schaltgetriebe manuell",
    image: IMG("297/12632297/1376986824.jpeg"),
    images: [
      "https://listing-images.motoscout24.ch/listing/297/12632297/442145226.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/297/12632297/896543476.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/297/12632297/1857980701.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/297/12632297/1833721975.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/297/12632297/26587959.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/297/12632297/1331627460.jpeg?w=1920",
      "https://listing-images.motoscout24.ch/listing/297/12632297/190571295.jpeg?w=1920",
    ],
    detailUrl: `${BASE}/harley-davidson-flss-softail-bundnerbike-custom-12632297`,
  },
];

export const motorcycles: Vehicle[] = rawMotorcycles.map((v) => ({ ...v, category: "moto" }));
