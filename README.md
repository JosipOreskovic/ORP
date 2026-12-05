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
Dijagrami (use case i klasni) nalaze se u `docs/diagrams/`.

## Status razvoja
Razvoj ide u fazama (svaka faza je jedan commit): 1) struktura projekta, 2) prijava i raspored,
3) klijenti, 4) zadaci i bilješke, 5) predlošci, automatsko generiranje i obavijesti, 6) testovi, CI i dokumentacija.
