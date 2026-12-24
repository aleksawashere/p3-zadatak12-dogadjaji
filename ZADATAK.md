# Događaji – rezervacija mesta

Vežba za P3: Docker 5, Next.js 15, Git 5 · Vreme za izradu: 60 minuta

## Preduslovi

1. `username` je u formatu xyaaaabbbb (x – prvo slovo imena, y – prvo slovo prezimena, aaaa – godina upisa, bbbb – broj indeksa). Primer: **pg20220043**. Gde god u tekstu piše **username**, uneti svoj.
2. Sa udaljenog repozitorijuma klonirati strukturu projekta:

   ```bash
   git clone https://github.com/aleksawashere/p3-zadatak12-dogadjaji.git
   ```

3. Pre bilo kakve izmene kreirati granu **username-resenje**. Na svom GitHub nalogu kreirati **prazan javni** repozitorijum **dogadjaji-username**.
4. Potrebne informacije:
   1. Port kontejnera aplikacije: 3000
   2. Port na lokalnoj mašini: 4000
   3. Mesta i događaji već rade. GET /api/events/[id] vraća jedan događaj. Seed ubacuje 3 događaja.
   4. Adresa API_URL ostaje localhost:3000, jer se koristi unutar kontejnera. Tip SeatsDto je u `src/shared/types.ts`.
5. **NAPOMENE:** Ako aplikacija nije pokrenuta u trenutku provere, zahtevi 4–8 nose 0 poena.
6. **Uspešno urađen zadatak će imati: 1 imidž, 2 kontejnera, 1 imenovani volumen i 1 mrežu**
7. **Nakon završenog zadatka:**
   1. Pokrenuti skriptu checkit-dogadjaji.sh komandom

      ```bash
      chmod +x checkit-dogadjaji.sh
      sudo ./checkit-dogadjaji.sh username
      ```

   2. Primer: **sudo ./checkit-dogadjaji.sh pg20220043**

## Zahtevi

### Docker (5 poena)

**Zahtev 1** (1 p.) Dopuniti **Dockerfile**: prvo paketi (package.json i package-lock.json), pa ostatak projekta. Dokumentovati port. Za pokretanje koristiti **npm run dev** (oblik niza).

**Zahtev 2** (3 p.) Kreirati **compose.yaml**. Naziv aplikacije je **username-dogadjaji**, a servisi su web i database.

1. Servis **web**:
   1. imidž **username-web** iz Dockerfile-a, kontejner **username-app**
   2. env fajl `./env/web.env`, port iz preduslova
   3. volumeni: projekat na `/app`, i posebno `/app/node_modules` i `/app/.next`
   4. pokreće se tek kada je baza **zdrava**
2. Servis **database**:
   1. imidž **postgres:17**, kontejner **username-baza**, env fajl `./env/database.env`
   2. volumen username-pgdata:/var/lib/postgresql/data
   3. provera: pg_isready -U student -d dogadjaji
3. Oba servisa su na mreži čiji je naziv eksplicitno definisan u formatu **username-mreza**.
4. U `env/web.env` (DATABASE_URL) za host postaviti ime kontejnera baze.

**Zahtev 3** (1 p.) Pokrenuti aplikaciju Docker Compose-om u **detached** modu. U kontejneru web izvršiti npm skripte **db:migrate** i **db:seed**.

### Next.js (15 poena)

**Zahtev 4** (3 p.) U `src/db/schema.ts` kreirati tabelu **reservations**, pa generisati i primeniti migraciju.

| Polje | Kolona | Tip i pravila |
|---|---|---|
| id | id | uuid, primarni ključ, generiše se automatski |
| eventId | event_id | uuid, obavezno, spoljni ključ ka events |
| name | name | tekst do 100 znakova, obavezno |
| seats | seats | ceo broj, obavezno (broj mesta) |
| createdAt | created_at | datum i vreme, podrazumevano trenutno vreme |

**Zahtev 5** (3 p.) Kreirati **GET /api/events/[id]/reservations** (`src/app/api/events/[id]/reservations/route.ts`).

1. Vraća capacity (kapacitet), reserved (**zbir** rezervisanih mesta) i free (slobodna mesta).
2. Događaj ne postoji: **404** i { error: "Događaj ne postoji" }.

**Zahtev 6** (3 p.) U istom fajlu kreirati **POST**, koji prima name i seats. Provere idu ovim redom:

1. ime je prazno ili seats nije ceo broj od 1 do 10: **400** i poruka u polju error
2. događaj ne postoji: **404** i { error: "Događaj ne postoji" }
3. nema dovoljno mesta: **409** i { error: "Nema dovoljno slobodnih mesta" }
4. inače upis: **201** i nova rezervacija

**Zahtev 7** (3 p.) Dopuniti stranicu **/dogadjaji/[id]** (`src/app/dogadjaji/[id]/page.tsx`).

1. Broj mesta učitava sa rute iz zahteva 5 (adresa u API_URL, bez keširanja).
2. Ispod događaja prikazuje slobodna mesta i formu za rezervaciju.
3. Kada slobodnih mesta nema, formu **ne prikazuje**.

**Zahtev 8** (3 p.) Kreirati komponente u `src/components`:

1. **SeatsInfo** (free, capacity): prikazuje **Slobodno mesta: 3 od 12**, a kada je free 0 tekst **Rasprodato**.
2. **ReservationForm** (eventId): klijentska forma sa imenom, brojem mesta i dugmetom **Rezerviši**. Šalje POST (seats kao broj). Neuspeh: prikazuje error. Uspeh: prazni polja i poziva router.refresh().

### Git (5 poena)

**Zahtev 9** (2 p.) Sav rad sačuvati na grani **username-resenje**, u **najmanje 3 commit-a**.

**Zahtev 10** (3 p.) Remote **origin** podesiti na svoj repozitorijum dogadjaji-username i uraditi **push** grane. Poslednji commit mora biti isti lokalno i na GitHub-u.

