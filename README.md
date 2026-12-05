# ORP – Organizator računovodstvenih poslova

Web aplikacija za računovodstvene urede: evidencija klijenata (d.o.o./j.d.o.o., obrtnici, udruge),
zadaci i bilješke, automatski generirani ponavljajući zadaci prema vrsti klijenta i zakonskim rokovima,
podsjetnici te praćenje statusa, prioriteta i odgovorne osobe.

Projekt na kolegiju *Programsko inženjerstvo* (FIPU, 2025/2026).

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
Dijagrami (use case, klasni, sekvencijski, stanja, korisnički tok) nalaze se u `docs/diagrams/`,
a prototip sučelja u `docs/ORP_prototip_sucelja.pdf`.

## Status razvoja
Razvoj ide u fazama (svaka faza je jedan commit): 1) struktura projekta, 2) prijava i raspored,
3) klijenti, 4) zadaci i bilješke, 5) predlošci, automatsko generiranje i obavijesti, 6) testovi, CI i dokumentacija.
