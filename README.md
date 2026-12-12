# ORP – Organizator računovodstvenih poslova

## Tim
- Josip Orešković
- _(drugi član tima, ako postoji – upisati ime)_

## Podaci o kolegiju
- **Fakultet:** [Fakultet informatike u Puli](https://fipu.unipu.hr)
- **Kolegij:** Programsko inženjerstvo – [ntankovic.unipu.hr/pi](http://ntankovic.unipu.hr/pi)
- **Mentor:** doc. dr. sc. [Nikola Tanković](https://ntankovic.unipu.hr)
- **Akademska godina:** 2025/2026

## Opis funkcionalnosti
ORP je web aplikacija za računovodstvene urede koja olakšava organizaciju svakodnevnih poslova:
- evidencija klijenata (trgovačka društva d.o.o./j.d.o.o., obrtnici, udruge),
- ručno dodavanje zadataka i bilješki uz klijente,
- automatsko generiranje ponavljajućih zadataka prema vrsti klijenta i zakonskim rokovima,
- podsjetnici na rokove i obavijesti o zadacima koji kasne,
- praćenje statusa, prioriteta i odgovorne osobe za svaki zadatak,
- uloge: voditelj servisa (uređuje predloške obveza) i računovođa.

## Prototip
Javni prototip sučelja (Figma): [ORP – prototip sučelja](https://www.figma.com/proto/IvPiuyVyFozpWyYUkFZp8T/ORP-%E2%80%93-prototip-su%C4%8Delja?node-id=2-17&starting-point-node-id=2%3A17&t=vlALxpDAO4zLkHze-1)
Dijagrami se nalaze u `docs/diagrams/`.

## Zaduženja po članu tima (planirano)
Svaki član tima ovaj dio uređuje i commita za sebe.

| Član | Planirana zaduženja |
|------|---------------------|
| Josip Orešković | _upisati zaduženja_ |

## Tehnologije
Vue 3 (Composition API), Vite, Tailwind CSS, Pinia, Vue Router, Firebase (Auth + Firestore), Vitest.

## Pokretanje
```bash
npm install
cp .env.example .env   # upiši Firebase postavke
npm run dev
npm test
```

## Dokumentacija
Cjelovita dokumentacija: [`docs/DOKUMENTACIJA.md`](docs/DOKUMENTACIJA.md). Dijagrami (use case i klasni) nalaze se u `docs/diagrams/`.

## Status razvoja
Razvoj ide u fazama (svaka faza je jedan commit): 1) struktura projekta, 2) prijava i raspored,
3) klijenti, 4) zadaci i bilješke, 5) predlošci, automatsko generiranje i obavijesti, 6) testovi, CI i dokumentacija.

## Postavljanje Firebasea
1. U [Firebase konzoli](https://console.firebase.google.com) napravi projekt, uključi **Authentication → Email/Password** i **Firestore**.
2. Kopiraj konfiguraciju web aplikacije u `.env` (vidi `.env.example`).
3. Postavi pravila iz `firestore.rules` (Firestore → Rules).
4. Napravi korisnike u Authentication. Prvi unos u kolekciji `korisnici` nastaje pri prvoj prijavi s ulogom `RACUNOVODJA`;
   voditelju servisa ručno promijeni polje `uloga` u `VODITELJ` (voditelj uređuje predloške obveza).

## Arhitektura
- `src/domain/` – čista poslovna logika bez ovisnosti o Vueu/Firebaseu (validacija OIB-a, rokovi, generiranje zadataka, obavijesti). Najviše testirani dio.
- `src/services/` – jedini sloj koji poznaje Firebase SDK (`db.js`, `auth.js`).
- `src/stores/` – Pinia spremnici (klijenti, zadaci, bilješke, predlošci, korisnici, autentikacija).
- `src/views/`, `src/components/` – sučelje; rute i zaštita po ulozi u `src/router/`.

Obavijesti (kasne li zadaci ili im se bliži rok) izvode se iz zadataka u trenutku prikaza, pa se ne pohranjuju zasebno u bazu.
Zadani predlošci obveza su primjeri; zakonske rokove treba provjeriti prije stvarne uporabe.

## Testovi i CI
`npm test` pokreće Vitest (domena, spremnici, zaštita ruta, komponente). GitHub Actions (`.github/workflows/ci.yml`)
pri svakom pushu pokreće testove i build.

## Objava (Firebase Hosting)
`npx firebase-tools login` (jednom), zatim `npm run deploy` gradi aplikaciju i objavljuje je zajedno s Firestore pravilima. Projekt je zadan u `.firebaserc`.
