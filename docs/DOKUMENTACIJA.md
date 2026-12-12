# ORP – Organizator računovodstvenih poslova: dokumentacija

Web-aplikacija za računovodstvene urede koja na jednom mjestu drži klijente, zadatke i bilješke, sama generira ponavljajuće zakonske obveze i podsjeća na rokove.

## 1. Funkcionalnosti

| Područje | Što aplikacija radi |
|---|---|
| Prijava i uloge | Prijava e-mailom i lozinkom (Firebase Authentication). Dvije uloge: `RACUNOVODJA` i `VODITELJ`. |
| Klijenti | Popis s pretragom i filtriranjem po vrsti (d.o.o., j.d.o.o., obrt, udruga). Unos i uređivanje s validacijom OIB-a (ISO 7064). Detalji klijenta sa zadacima i bilješkama. |
| Zadaci | Ručni unos, status, prioritet, odgovorna osoba, rok. Filtri i tablica. Zadatak kojem je prošao rok automatski se prikazuje kao „Kasni“. |
| Bilješke | Slobodne bilješke uz klijenta. |
| Predlošci obveza | Samo `VODITELJ`: uređuje predloške (naziv, vrste klijenata, učestalost, dan i mjesec roka, dani podsjetnika, prioritet). |
| Automatsko generiranje | Iz predložaka i podataka o klijentu (npr. PDV obveznik, ima zaposlenike, paušalist) stvara zadatke za idućih nekoliko mjeseci i preskače već postojeće. |
| Obavijesti | Računaju se iz zadataka pri prikazu (kasne li ili im se bliži rok), ne pohranjuju se u bazu. |
| Nadzorna ploča | Statistika zadataka, nadolazeći rokovi i obavijesti. |

## 2. Arhitektura

Slojevita podjela, tako da poslovna logika ne ovisi o Vueu ni Firebaseu:

- `src/domain/` – čista logika (validacija OIB-a, rokovi, generiranje zadataka, obavijesti, efektivni status). Najviše testirani dio.
- `src/services/` – jedini sloj koji poznaje Firebase SDK (`auth.js`, `db.js`, `generation.js`).
- `src/stores/` – Pinia spremnici (autentikacija, klijenti, zadaci, bilješke, predlošci, korisnici).
- `src/views/`, `src/components/` – sučelje.
- `src/router/` – rute i zaštita po ulozi (`requiresAuth`, `requiresVoditelj`).

Tehnologije: Vue 3 (Composition API), Vite, Tailwind CSS 4, Pinia, Vue Router, Firebase (Authentication + Firestore), Vitest, GitHub Actions.

### Model podataka (Firestore kolekcije)
`korisnici`, `klijenti`, `zadaci`, `biljeske`, `predlosci`. Pravila pristupa nalaze se u `firestore.rules`: prijavljeni korisnici čitaju i pišu klijente, zadatke i bilješke, a predloške mijenja samo `VODITELJ`.

### Odstupanje od klasnog dijagrama
Klasa *Obavijest* iz dijagrama nije posebna kolekcija: obavijesti se izvode iz zadataka u trenutku prikaza.

## 3. Dijagrami
- Dijagram slučajeva korištenja: `docs/diagrams/use_case.png`
- Klasni dijagram: `docs/diagrams/class.png`

## 4. Prototip
Javni Figma prototip povezan je u `README.md`.

## 5. Zaslonske snimke
Snimke ključnih ekrana nalaze se u `docs/screenshots/`.

## 6. Pokretanje i objava
```
npm install
npm run dev        # razvoj, http://localhost:5173
npm test           # testovi (Vitest)
npm run build      # produkcijski build u dist/
npm run deploy     # build + Firebase Hosting + Firestore pravila
```
Konfiguracija Firebasea ide u `.env` (vidi `.env.example`). Prije prvog `npm run deploy` potrebno je jednom pokrenuti `npx firebase-tools login`.

## 7. Testiranje
`npm test` pokreće 26 testova: validacija OIB-a, generiranje zadataka, obavijesti, status zadataka, spremnik klijenata, zaštita ruta i komponenta statusa. GitHub Actions (`.github/workflows/ci.yml`) pokreće testove i build pri svakom pushu.

## 8. Ograničenja
- Zadani zakonski rokovi u predlošcima su primjeri i treba ih provjeriti prije stvarne uporabe.
- Obavijesti se prikazuju samo u aplikaciji (nema slanja e-pošte).
- Nova prijava dobiva ulogu `RACUNOVODJA`; ulogu `VODITELJ` postavlja se ručno u Firestoreu.
