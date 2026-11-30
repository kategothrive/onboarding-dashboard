# Onboarding flow za social media freelancera: vodič

## Kako koristiti ovu šablonu

Ovo je cijeli put klijenta kod social media freelancera, od prvog upita do otkaza suradnje, u 8 faza. Sve osim e-potpisa radi na besplatnim alatima: Google Workspace (Forms, Sheets, Drive, Gmail, Kalendar), Claude i, samo gdje je nužno, besplatni plan Make.com.

```
1 Upit → 2 Uvodni poziv → 3 Ponuda → 4 Ugovor → 5 Kickoff
                                                    ↓
                    ┌──── Mjesečni ciklus ────┐
                    │ 6 Tekuća suradnja ⇄ 7 Naplata │ → 8 Završetak
                    └─────────────────────────┘
```

Šablona je pisana za **paušalni obrt bez PDV-a**, **hrvatske klijente** i **mjesečni paket koji se plaća unaprijed**, bez minimalnog trajanja i s otkaznim rokom od 30 dana. Ako ti se model razlikuje, mijenjaju se samo faze 4 i 7, a meta promptovi u `prompts/META-PROMPTOVI.md` prilagode sve umjesto tebe.

**Kako krenuti:**

1. Pročitaj faze 1 do 8 i zapiši gdje tvoj način rada odstupa.
2. Otvori dashboard (`index.html`) i u Postavkama upiši svoje podatke.
3. Pokreni skriptu `forms/kreiraj-upitnike.gs` i dobit ćeš oba upitnika.
4. Prilagodi predloške mailova svom glasu i spremi ih kao Gmail predloške.
5. Prođi checklistu na kraju dokumenta. Postavljanje traje 1 do 2 radna dana.

**Alati i čemu služe:**

| Alat | Uloga u flowu | Cijena |
| --- | --- | --- |
| Onboarding dashboard | Današnji zadaci, klijenti, koraci onboardinga, naplata, predlošci | Besplatno |
| Google Forms | Upitnik za nove klijente i onboarding upitnik | Besplatno |
| Google Sheets | Content kalendar s odobravanjem (i po želji CRM) | Besplatno |
| Google Drive | Mapa po klijentu (ugovor, materijali brenda, izvještaji) | Besplatno do 15 GB |
| Google Kalendar | Rezervacijska stranica za uvodni poziv | Besplatno |
| Gmail predlošci | Gotovi mailovi za svaki korak | Besplatno |
| DocuSign | Elektronički potpis ugovora | Paket Personal, oko 10 do 15 USD mjesečno |
| MIKROeRAČUN (ePorezna) | Izdavanje eRačuna poslovnim klijentima od 1. 1. 2027. | Besplatno |
| Claude | Ponude, izvještaji, tjedni update, podsjetnici, odgovori | Postojeća pretplata |
| Google Apps Script | Automatizacije (skice mailova, mape, računi); kod piše Claude | Besplatno |
| Make.com | Samo ako ne želiš Apps Script ili trebaš alat izvan Googlea | Besplatni plan |

Pravilo cijele šablone: **Claude priprema, ti šalješ.** Sve što ide klijentu prolazi tvoje oči, a automatizacije uvodiš tek kad flow ručno odradiš s barem 2 klijenta.

## Faze 1 do 3: od upita do ponude

Cilj ovih faza: klijent u roku od **24 sata** od upita ima tvoj odgovor i termin poziva, a u roku od **24 sata nakon poziva** ponudu. Brzina je prvi dojam profesionalnosti.

### Faza 1: Upit preko web obrasca (dan 0)

Na web, u bio na Instagramu i u potpis maila stavljaš isti link na Google Forms upitnik. Obrazac filtrira klijente prije nego što potrošiš vrijeme na poziv.

**Pitanja u upitniku (najviše 8, inače ga ne ispune):**

1. Ime i prezime, naziv tvrtke ili obrta, e-mail, mobitel
2. Web stranica i linkovi na profile društvenih mreža
3. Koje mreže želite voditi? (Instagram, Facebook, LinkedIn, TikTok)
4. Što Vam je glavni cilj u idućih 6 mjeseci? (prodaja, upiti, prepoznatljivost, zapošljavanje)
5. Tko trenutno vodi Vaše mreže?
6. Koji Vam je okvirni mjesečni proračun? (3 do 4 raspona u eurima)
7. Kada želite krenuti?
8. Kako ste čuli za mene?

Skripta `forms/kreiraj-upitnike.gs` izrađuje ovaj upitnik umjesto tebe.

**Što se događa nakon slanja:**

- Odgovor se upisuje u tablicu odgovora, a klijenta dodaješ u dashboard sa statusom **Novi upit**.
- Klijent odmah dobiva potvrdu (poruka u obrascu + tvoj automatski odgovor iz Gmaila, predložak 1).
- Ti u roku od 24 sata šalješ predložak 2 s linkom na rezervaciju termina. Ako proračun očito ne odgovara, šalješ predložak 2b (ljubazno odbijanje s preporukom).

### Faza 2: Uvodni poziv (dan 1 do 5)

Poziv traje 30 minuta, preko Google Meeta. Termin klijent sam bira na tvojoj rezervacijskoj stranici u Google kalendaru, pa nema dopisivanja oko termina.

**Prije poziva (10 minuta):** zalijepi odgovore iz upitnika i linkove profila u Claude (prompt 1) i dobit ćeš sažetak klijenta, 3 brza uvida o njihovim profilima i 5 pitanja za poziv.

**Struktura poziva:**

1. Njihov posao i ciljevi (10 min): ti slušaš
2. Stanje profila i što bi ti promijenio (10 min): dokaži stručnost s 2 do 3 konkretna uvida
3. Kako izgleda suradnja (5 min): ukratko objasni ovaj flow (ponuda, ugovor, kickoff, kalendar, izvještaji)
4. Dogovor o sljedećem koraku (5 min): „Ponudu ćete dobiti do [datum].”

Nakon poziva upiši bilješke i promijeni status u **Poziv održan**.

### Faza 3: Ponuda (najkasnije 24 sata nakon poziva)

Ponuda je jedna stranica, nastala iz Google Docs predloška, poslana kao PDF. Bilješke s poziva ubaci u Claude (prompt 2) i dobiješ nacrt koji samo provjeriš.

**Ponuda uvijek sadrži:**

- Sažetak njihova cilja njihovim riječima (dokaz da si slušao)
- Paket: broj objava, karusela i reelova mjesečno, mreže, broj krugova izmjena (preporuka: 2)
- Što **nije** uključeno (npr. plaćeni oglasi, snimanje na lokaciji, odgovaranje na poruke)
- Mjesečnu cijenu i napomenu da obrt nije u sustavu PDV-a
- Način plaćanja: unaprijed, račun 1. u mjesecu, rok 8 dana
- Trajanje: mjesečno, otkazni rok 30 dana
- Valjanost ponude: 14 dana
- Jasan sljedeći korak: „Odgovorite s PRIHVAĆAM i šaljem ugovor na potpis.”

**Ako nema odgovora:** follow-up 3. dan (predložak 4), drugi follow-up 7. dan (predložak 5). Nakon toga status **Izgubljen**, s razlogom ako ga znaš. Te bilješke nakon 10 izgubljenih ponuda pokažu što treba popraviti.

## Faze 4 i 5: ugovor, prvi račun i kickoff

Od klijentova „prihvaćam” do prve objave prolazi najviše **10 radnih dana**. Rad ne počinje dok nisu ispunjena tri uvjeta: potpisan ugovor, plaćen prvi račun i predan onboarding upitnik.

### Faza 4: Ugovor i prvi račun (dan 1 do 3 nakon prihvaćanja)

Ugovor radiš iz Google Docs predloška (podaci klijenta, paket i cijena iz ponude) i šalješ ga na potpis.

**Elektronički potpis: DocuSign**

- Klijent potpisuje u pregledniku ili na mobitelu, bez registracije, a ti dobiješ potpisani PDF s revizijskim tragom.
- Paket **Personal** (jedan korisnik) dovoljan je za većinu freelancera: uključuje 5 omotnica mjesečno, a svaka poslana omotnica se broji, potpisana ili ne. Uz godišnje plaćanje stoji oko 10 do 11 USD mjesečno, a uz mjesečno oko 15 USD. Provjeri aktualnu cijenu na docusign.com.
- Ugovor spremi kao **predložak** u DocuSignu, s poljima za potpis i datum, pa svaki novi ugovor šalješ u minuti.
- Ako šalješ više od 5 dokumenata mjesečno (ugovori, aneksi, primopredaje), trebat će ti veći paket.

**Ključne odredbe ugovora:**

| Odredba | Preporuka za šablonu |
| --- | --- |
| Opseg | Paket iz ponude; sve izvan njega naplativo po cjeniku |
| Trajanje | Mjesečno, bez minimalnog trajanja |
| Otkaz | Pisanim putem (mail je dovoljan), otkazni rok 30 dana |
| Plaćanje | Unaprijed, račun 1. u mjesecu, rok plaćanja 8 dana |
| Kašnjenje s plaćanjem | Nakon 15 dana kašnjenja rad se pauzira do uplate; zakonska zatezna kamata |
| Odobravanje sadržaja | Klijent odobrava u roku od 2 radna dana; bez odobrenja nema objave, a kašnjenje ne pomiče obveze klijenta |
| Izmjene | 2 kruga izmjena po objavi uključena |
| Pristupi | Partnerski pristup preko Meta Business Suitea, nikad lozinke |
| Autorska prava | Prelaze na klijenta nakon plaćanja; freelancer smije koristiti radove u portfelju |
| Povjerljivost | Obje strane čuvaju poslovne podatke druge strane |

Nakon potpisa: ugovor spremaš u klijentovu mapu na Driveu, a status mijenjaš u **Ugovor potpisan**.

**Prvi račun** šalješ isti dan kad je ugovor potpisan (ne čekaš 1. u mjesecu). Za prvi mjesec koji ne počinje 1. dogovori puni iznos s početkom od kickoffa ili razmjerni iznos. Pravila izdavanja računa su u fazi 7.

### Faza 5: Kickoff (dan 3 do 10)

**Odmah nakon potpisa šalješ dobrodošlicu (predložak 7)** s tri stvari:

1. Link na onboarding upitnik (Google Forms)
2. Link na zajedničku mapu na Driveu, u koju klijent ubacuje logo, fotografije, smjernice brenda
3. Upute za partnerski pristup u Meta Business Suiteu (i LinkedInu ili TikToku, ako ih vodiš)

**Onboarding upitnik pita:** opis ponude i najprodavanijih proizvoda ili usluga, idealnog kupca, ton komunikacije (3 pridjeva), 3 profila koje klijent voli i 3 koja ne voli, teme koje se ne smiju spominjati, važne datume (akcije, sajmovi, sezona), tko odobrava objave i na koji mail, KPI koji klijentu najviše znači.

**Mapa na Driveu po klijentu (uvijek ista struktura):**

- 01 Ugovor i ponuda
- 02 Materijali brenda (klijent puni)
- 03 Sadržaj u izradi
- 04 Objavljeno
- 05 Izvještaji
- 06 Računi

**Kickoff poziv (45 minuta)** zakaži kad je upitnik predan. Prije poziva zalijepi odgovore u Claude (prompt 3) i dobiješ nacrt komunikacijske strategije na jednoj stranici: stupove sadržaja, ton, omjer formata i prijedlog prvog mjeseca. Na pozivu je zajedno potvrdite.

Nakon kickoffa šalješ sažetak poziva i datume (predložak 8): kad stiže prvi kalendar na odobrenje i kad kreće prva objava. Status: **Aktivan**.

## Faza 6: tekuća suradnja

Klijent se osjeća informirano kad informacije stižu u **istom ritmu, istim kanalom, u istom formatu**. Zato svaki mjesec ima isti raspored i klijent ga nauči nakon prvog ciklusa.

### Mjesečni ritam

| Kada | Što radiš | Što klijent dobiva |
| --- | --- | --- |
| 1. u mjesecu | Izdaješ račun za tekući mjesec | Račun mailom (predložak 10) |
| Do 5. u mjesecu | Radiš izvještaj za prošli mjesec | Mjesečni izvještaj (predložak 12) |
| Do 20. u mjesecu | Planiraš sadržaj za idući mjesec | Content kalendar na odobrenje (predložak 9) |
| Svaki petak | Sažimaš tjedan | Tjedni update (predložak 11) |
| Kontinuirano | Izrađuješ objave tjedan ili dva unaprijed | Objave na odobrenje u kalendaru |

Dashboard te svaki dan podsjeća na ove korake u kartici **Danas**.

### Content kalendar i odobravanje u Sheetsu

Klijent dobiva link na **svoju karticu** content kalendara (ne na cijelu tablicu s drugim klijentima). Svaki red je jedna objava: datum, mreža, format (objava, karusel, reel, story), tema, tekst objave, link na vizual u Canvi ili na Driveu, status i komentar klijenta.

**Statusi objave (padajući izbornik):**

1. **U izradi**: ti radiš
2. **Na odobrenju**: klijent ima 2 radna dana
3. **Izmjene**: klijent upisuje što promijeniti u stupac Komentar klijenta
4. **Odobreno**: ide u raspored objava
5. **Objavljeno**: upisuješ link na objavu

Uvjetno oblikovanje boji red po statusu, pa klijent na prvi pogled vidi što čeka njega. Kad objave prebaciš u **Na odobrenju**, šalješ kratku poruku s linkom. Ako je objava na odobrenju dulje od 2 radna dana, šalješ podsjetnik (predložak 9b).

**Raspored objava:** odobrene objave zakaži u Meta Business Suiteu (besplatno, Instagram i Facebook) ili izvornom planeru druge mreže.

### Tjedni update (svaki petak, 5 minuta)

Kratak mail ili poruka, uvijek ista četiri dijela:

- **Objavljeno ovaj tjedan**: broj objava + jedna koja se istaknula
- **Na odobrenju**: što čeka klijenta i do kada
- **Sljedeći tjedan**: što izlazi
- **Trebam od Vas**: fotografije, informacije, odobrenja (ili „ništa, sve teče”)

Kopiraj tjedne redove iz content kalendara u Claude (prompt 4) i nacrt je gotov.

### Mjesečni izvještaj (do 5. u mjesecu)

Podatke izvezi iz Meta Business Suitea (Statistika → izvoz) i s ostalih mreža, a CSV ili snimke zaslona daj Claudeu (prompt 5). Izvještaj je dokument od 1 do 2 stranice u klijentovoj mapi 05 Izvještaji, a mailom šalješ sažetak i link.

**Izvještaj uvijek ima istu strukturu:**

1. Sažetak u 3 rečenice: što je išlo dobro, što nije, što mijenjamo
2. Ključne brojke u usporedbi s prošlim mjesecom: doseg, interakcije, stopa interakcije, novi pratitelji, klikovi na link, upiti ili poruke
3. Top 3 objave i zašto su uspjele
4. Objava koja nije uspjela i što iz nje učimo
5. Plan za idući mjesec: 2 do 3 konkretne promjene

Brojke uvijek poveži s ciljem iz onboarding upitnika. Klijentu nije važan doseg nego koliko ga je doseg približio cilju.

**Svaka 3 mjeseca** uz izvještaj ponudi 30-minutni poziv za pregled smjera. Tada najprirodnije otvaraš razgovor o većem paketu.

## Faza 7: fakturiranje i praćenje naplate

Račun za mjesec izlazi **1. u mjesecu**, s rokom plaćanja **8 dana**, i svaki račun upisuješ u karticu **Naplata** u dashboardu. Tako u svakom trenutku znaš tko je platio, tko kasni i koliko.

### Što se mijenja 1. siječnja 2027.

Paušalisti koji nisu u sustavu PDV-a od 1. siječnja 2026. eRačune samo zaprimaju, a **od 1. siječnja 2027. ih moraju i izdavati poslovnim subjektima** (B2B). Za to Porezna uprava nudi besplatnu aplikaciju [MIKROeRAČUN](https://porezna-uprava.gov.hr/hr/mikroeracun/8190) u ePoreznoj, a možeš odabrati i drugog informacijskog posrednika ([Porezna uprava](https://porezna-uprava.gov.hr/hr/nadogradnja-mikroeracuna-besplatno-i-jednostavno-rjesenje-za-izdavanje-eracuna/8911)).

| Razdoblje | Klijent je tvrtka ili obrt (B2B) |
| --- | --- |
| Do 31. 12. 2026. | Račun kao dosad (PDF iz alata za račune ili predloška), mailom |
| Od 1. 1. 2027. | eRačun kroz MIKROeRAČUN ili drugog informacijskog posrednika, uz fiskalizaciju izdavanja |

Ako je klijent fizička osoba ili nisi siguran koja pravila vrijede za tvoj slučaj, provjeri s knjigovođom prije prvog računa. Ova šablona nije porezni savjet.

**Na svakom računu paušalista:** broj računa, datum i vrijeme izdavanja, razdoblje usluge (npr. „Upravljanje društvenim mrežama, siječanj 2027.”), tvoji podaci i OIB, podaci i OIB klijenta, iznos, napomena „Porezni obveznik nije u sustavu PDV-a, PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u”, IBAN, poziv na broj (preporuka: broj računa) i rok plaćanja.

Kad uplata sjedne, upiši je u **knjigu prometa (KPR)** i u dashboard. Dashboard zbraja godišnje primitke, pa vidiš koliko si daleko od praga za paušalno oporezivanje i ulazak u PDV (60.000 eura, provjeri aktualni iznos s knjigovođom).

### Tijek naplate

| Dan | Događaj | Akcija |
| --- | --- | --- |
| 1. u mjesecu | Račun izdan | Mail s računom (predložak 10) |
| Dan 8 | Dospijeće | Ako je plaćeno: upiši datum uplate |
| Dan 11 (3 dana kašnjenja) | Prvi podsjetnik | Ljubazan mail s računom u privitku (predložak 13) |
| Dan 18 (10 dana kašnjenja) | Drugi podsjetnik | Mail i poziv, najava pauze prema ugovoru (predložak 14) |
| Dan 23 (15 dana kašnjenja) | Pauza rada | Obavijest o pauzi objava do uplate (predložak 15) |
| Dan 38 (30 dana kašnjenja) | Opomena pred ovrhu | Pisana opomena s novim rokom od 8 dana; nakon toga ovrha na temelju vjerodostojne isprave preko javnog bilježnika |

Dashboard sam računa **dane kašnjenja**, boji račun (žuto od 1. dana kašnjenja, narančasto od 10., crveno od 15.) i u kartici Danas predlaže pravi predložak.

**Pravilo tona:** prvi podsjetnik pretpostavlja previd („možda je promaknuo”), drugi je izravan, a pauza i opomena su činjenične i pozivaju se na ugovor. Nikad ne pišeš ljutito i nikad ne prijetiš nečim što ugovor ne predviđa.

## Faza 8: završetak suradnje

Klijent koji ode uredno ostaje izvor preporuka, zato je kraj suradnje jednako strukturiran kao početak. Otkaz je pisan (mail je dovoljan), a otkazni rok od 30 dana teče od dana primitka.

**Koraci nakon primljenog otkaza:**

1. U roku od 24 sata potvrdi primitak i zadnji dan suradnje (predložak 16). Bez nagovaranja; jedno pitanje „što smo mogli bolje” je dovoljno.
2. Postavi status **Otkaz u tijeku** i upiši zadnji dan.
3. Račun za otkazni rok izdaješ prema ugovoru (ako rok pokriva dio mjeseca, razmjerni iznos).
4. Sve objave iz otkaznog roka isporuči do kraja, s istom kvalitetom.
5. Zadnji tjedan: završni izvještaj za cijelo razdoblje suradnje (prompt 5, s cijelim razdobljem).
6. Primopredaja: link na mapu s izvornim datotekama i popis zakazanih objava.
7. Ukloni svoj partnerski pristup na mrežama i zamoli klijenta da to potvrdi.
8. Status **Završen**, a za 2 tjedna kratki mail sa zahvalom i molbom za preporuku ili recenziju (predložak 17).

Isti postupak vrijedi kad ti otkazuješ suradnju, uz jasno naveden razlog u prvom mailu.

## Predlošci mailova i poruka

Svih 17 predložaka nalazi se u dashboardu (kartica **Predlošci**), gdje se ime klijenta, iznosi, brojevi računa i rokovi upisuju sami. Ako ih želiš i u Gmailu, spremi ih kao Gmail predloške (Postavke → Napredno → Predlošci) pod imenom s brojem, npr. „07 Dobrodošlica”.

| Broj | Predložak | Kada |
| --- | --- | --- |
| 1 | Automatski odgovor na upit | Odmah nakon upita |
| 2 | Poziv na uvodni razgovor | U 24 h od upita |
| 2b | Ljubazno odbijanje | Kad klijent nije za tebe |
| 3 | Slanje ponude | U 24 h nakon poziva |
| 4 | Follow-up ponude | 3. dan bez odgovora |
| 5 | Zadnji follow-up | 7. dan bez odgovora |
| 6 | Ugovor na potpis | Nakon „prihvaćam” |
| 7 | Dobrodošlica | Odmah nakon potpisa |
| 8 | Sažetak kickoffa | Nakon kickoff poziva |
| 9 | Content kalendar na odobrenje | Do 20. u mjesecu |
| 9b | Podsjetnik za odobrenje | Nakon 2 radna dana bez odobrenja |
| 10 | Račun | 1. u mjesecu |
| 11 | Tjedni update | Svaki petak |
| 12 | Mjesečni izvještaj | Do 5. u mjesecu |
| 13 | Prvi podsjetnik za plaćanje | 3 dana kašnjenja |
| 14 | Drugi podsjetnik za plaćanje | 10 dana kašnjenja |
| 15 | Pauza rada | 15 dana kašnjenja |
| 16 | Potvrda otkaza | U 24 h od otkaza |
| 17 | Molba za preporuku | 2 tjedna nakon kraja |

Pisanu opomenu pred ovrhu (30 dana kašnjenja) ne piši iz predloška: dogovori formulaciju jednom s knjigovođom ili odvjetnikom i spremi je kao zaseban dokument.

## Claude promptovi i automatizacije

Najveći dio flowa automatiziraš bez novih pretplata: Claude piše nacrte, a Google Apps Script (besplatan, ugrađen u Google Sheets) obavlja ponavljajuće radnje. Kod skripti ne pišeš sam, nego ga napiše Claude (prompt 7).

### Postavi Claude projekt jednom

U Claudeu otvori projekt **Klijenti** i u upute projekta upiši:

```
Ja sam [ime], freelancer za društvene mreže (paušalni obrt, Hrvatska). Radim objave, karusele, reelove i tekstove za klijente.
Piši na standardnom hrvatskom, gramatički i pravopisno točno, toplo i profesionalno, obraćanje s "Vi".
Kratke rečenice, bez pretjerivanja i bez praznih fraza. Nikad ne izmišljaj brojke: ako podatak nedostaje, napiši [NEDOSTAJE].
Uvijek mi daj nacrt koji ću ja provjeriti i poslati.
```

U projekt dodaj ponudu, cjenik i ovaj vodič, da Claude zna tvoje pakete i pravila.

### Prompt 1: priprema za uvodni poziv

```
Klijent je ispunio upitnik (zalijepljen ispod) i ovo su linkovi na njegove profile: [linkovi].
Napravi: 1) sažetak klijenta u 3 rečenice, 2) 3 konkretna uvida o njihovim profilima koje mogu spomenuti na pozivu,
3) 5 pitanja koja će mi pomoći da složim pravu ponudu, 4) koji od mojih paketa najviše odgovara i zašto.
[odgovori iz upitnika]
```

### Prompt 2: ponuda iz bilježaka

```
Iz bilježaka s poziva (ispod) napiši ponudu na jednoj stranici po mojoj strukturi:
cilj klijenta njegovim riječima, paket, što nije uključeno, cijena (obrt nije u sustavu PDV-a),
plaćanje unaprijed 1. u mjesecu s rokom od 8 dana, mjesečno trajanje s otkaznim rokom od 30 dana, valjanost 14 dana, sljedeći korak.
[bilješke]
```

### Prompt 3: strategija za kickoff

```
Iz onboarding upitnika (ispod) napravi komunikacijsku strategiju na jednoj stranici:
3 do 4 stupa sadržaja s primjerima tema, ton u 3 pridjeva s primjerom rečenice, omjer formata (objava, karusel, reel, story),
prijedlog prva 4 tjedna objava i 3 pitanja koja trebam postaviti na kickoffu.
[odgovori iz upitnika]
```

### Prompt 4: tjedni update

```
Iz redova content kalendara za ovaj tjedan (ispod) napiši tjedni update za [klijent] u 4 dijela:
Objavljeno, Na odobrenju, Sljedeći tjedan, Trebam od Vas. Najviše 80 riječi.
[redovi iz kalendara]
```

### Prompt 5: mjesečni izvještaj

```
U prilogu su statistike za [mjesec] i [prošli mjesec] (CSV ili snimke zaslona). Cilj klijenta je [cilj iz upitnika].
Napravi izvještaj: sažetak u 3 rečenice, tablicu ključnih brojki s promjenom u postocima, top 3 objave i zašto su uspjele,
objavu koja nije uspjela i pouku, 2 do 3 promjene za idući mjesec. Svaku brojku poveži s ciljem klijenta.
Izračunaj postotke iz podataka, ne procjenjuj.
```

### Prompt 6: podsjetnik za naplatu

```
Klijent [ime] kasni [broj] dana s računom [broj] od [iznos] EUR. Odnos s klijentom je [dobar / napet / novi klijent].
Prilagodi moj predložak [13 / 14 / 15] tako da bude ljubazan, ali jasan, i zadrži poziv na ugovor.
```

### Prompt 7: automatizacije u Google Apps Scriptu

Ovaj prompt daj Claudeu jednom za svaku automatizaciju, zajedno s nazivima kartica i stupaca iz svoje tablice:

```
Napiši mi Google Apps Script za moju Google Sheets tablicu [nazivi kartica i stupaca]. Skripta treba: [opis iz tablice ispod].
Objasni mi korak po korak kako je zalijepiti (Proširenja → Apps Script), kako postaviti okidač i kako je testirati na probnom redu.
Mailove neka sprema kao skice u Gmailu, ne neka ih šalje.
```

| Automatizacija | Okidač | Što radi |
| --- | --- | --- |
| Novi upit | Slanje Google Forms obrasca | Šalje predložak 1 i tebi obavijest |
| Novi klijent | Status promijenjen u Ugovor potpisan | Kopira predložak mape na Driveu (6 podmapa) |
| Računi 1. u mjesecu | Vremenski, 1. u mjesecu u 8:00 | Za svakog aktivnog klijenta sprema skicu predloška 10 |
| Praćenje naplate | Vremenski, svaki dan u 8:00 | Za račune koji kasne 3, 10 ili 15 dana sprema skicu predloška 13, 14 ili 15 |
| Odobravanje | Vremenski, svaki dan u 9:00 | Za objave Na odobrenju dulje od 2 radna dana sprema skicu predloška 9b |
| Tjedni podsjetnik | Vremenski, petak u 13:00 | Šalje tebi popis klijenata kojima treba tjedni update |

Skripte spremaju **skice**, ne šalju mailove same: ujutro otvoriš Gmail, pregledaš skice i pošalješ. Kad nakon 2 mjeseca vidiš da su skice uvijek točne, možeš pojedine prebaciti na izravno slanje.

**Kada ipak Make.com:** ako ti se ne da raditi sa skriptama ili trebaš povezati alat izvan Googlea (npr. alat za račune s API-jem). Besplatni plan dovoljan je za ove scenarije kod do desetak klijenata.

## Checklista za postavljanje sustava

Sustav postaviš u 1 do 2 radna dana. Automatizacije (zadnji blok) uvedi tek nakon što flow ručno odradiš s 2 klijenta.

**Dokumenti**

- [ ] Predložak ponude u Google Docsu (jedna stranica, tvoji paketi i cijene)
- [ ] Predložak ugovora u Google Docsu, pregledan s pravnikom ili knjigovođom
- [ ] Predložak računa ili alat za račune; za 2027. aktiviran MIKROeRAČUN u ePoreznoj
- [ ] Upute za dodjelu partnerskog pristupa (Meta Business Suite, po potrebi LinkedIn i TikTok)

**Alati**

- [ ] Dashboard otvoren (lokalno ili na GitHub Pagesu) i Postavke ispunjene
- [ ] Oba upitnika izrađena skriptom `forms/kreiraj-upitnike.gs`
- [ ] Content kalendar u Google Sheetsu
- [ ] Predložak mape klijenta na Driveu sa 6 podmapa
- [ ] Rezervacijska stranica u Google kalendaru (uvodni poziv 30 min, kickoff 45 min)
- [ ] Link na upitnik na webu, u biu i u potpisu maila

**Potpis i Claude**

- [ ] DocuSign račun (Personal) i ugovor spremljen kao predložak
- [ ] Claude projekt Klijenti s uputama, ponudom, cjenikom i ovim vodičem

**Probni krug**

- [ ] Ispuni upitnik kao izmišljeni klijent i prođi faze 1 do 5 na sebi
- [ ] U dashboardu provjeri da se zadaci u kartici Danas pojavljuju kad treba

**Automatizacije (nakon 2 stvarna klijenta)**

- [ ] Apps Script: novi upit
- [ ] Apps Script: mapa za novog klijenta
- [ ] Apps Script: računi 1. u mjesecu i praćenje naplate
- [ ] Apps Script: podsjetnik za odobrenje i tjedni podsjetnik

**Izvori:** [MIKROeRAČUN, Porezna uprava](https://porezna-uprava.gov.hr/hr/mikroeracun/8190) · [Nadogradnja MIKROeRAČUNA, Porezna uprava](https://porezna-uprava.gov.hr/hr/nadogradnja-mikroeracuna-besplatno-i-jednostavno-rjesenje-za-izdavanje-eracuna/8911) · [Vodič kroz Fiskalizaciju 2.0](https://porezna-uprava.gov.hr/hr/vodic-kroz-fiskalizaciju-2-0-8151/8151)
