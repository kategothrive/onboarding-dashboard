# Meta promptovi: prilagodi onboarding flow svom poslovanju

Ova šablona napisana je za social media freelancera s paušalnim obrtom, hrvatskim klijentima i mjesečnim paketom koji se plaća unaprijed. Tvoje poslovanje je vjerojatno barem malo drukčije. Ovi promptovi vode Claudea da cijeli sustav (vodič, predloške mailova, ponudu, ugovor, upitnike, dashboard i automatizacije) prilagodi tebi.

## Kako ih koristiti

1. U Claudeu otvori novi projekt, npr. **Moj onboarding**.
2. U projekt dodaj datoteke iz ovog repozitorija: vodič (izvezen kao PDF ili Markdown), `index.html`, `forms/kreiraj-upitnike.gs` i ovu datoteku.
3. Kreni od **meta prompta 1**. On izrađuje tvoj **Profil poslovanja**, a svi ostali promptovi rade iz njega.
4. Profil spremi u projekt kao datoteku `profil-poslovanja.md`, pa redom pokreni promptove 2 do 9. Svaki u novom razgovoru unutar istog projekta.
5. Na kraju pokreni **meta prompt 10** za provjeru da se svi dokumenti slažu.

Dijelove u [uglatim zagradama] zamijeni svojim podacima prije slanja.

---

## Meta prompt 1: Intervju i profil poslovanja

Pokreni prvi. Claude ti postavlja pitanja jedno po jedno i na kraju slaže profil.

```
Ti si iskusni operativni konzultant koji freelancerima postavlja procese rada s klijentima.
U projektu je šablona onboarding flowa za social media freelancera. Želim je prilagoditi svom poslovanju.

Napravi sa mnom intervju. Pravila:
- Postavljaj JEDNO pitanje odjednom i čekaj moj odgovor.
- Uz pitanje gdje ima smisla ponudi 3 do 4 tipična odgovora, a ja mogu napisati i svoj.
- Ako je odgovor nejasan, postavi jedno potpitanje.
- Ukupno najviše 20 pitanja. Preskoči pitanja na koja sam već odgovorio/la.

Pokrij ove teme:
1. Specijalizacija i usluge (što točno radim, za koga, što ne radim)
2. Idealni klijent (branša, veličina, Hrvatska ili inozemstvo, B2B ili fizičke osobe)
3. Paketi i cijene (nazivi, što uključuju, broj izmjena, što se naplaćuje dodatno)
4. Oblik poslovanja (paušalni obrt, obrt na dohodak, d.o.o., u sustavu PDV-a ili ne, alat za račune)
5. Naplata (unaprijed ili nakon mjeseca, dan izdavanja računa, rok plaćanja, valuta)
6. Trajanje i otkaz (minimalno trajanje, otkazni rok)
7. Odakle dolaze upiti (web obrazac, DM, preporuke, LinkedIn)
8. Alati koje koristim ili želim koristiti (CRM, e-potpis, kalendar, planer objava)
9. Ritam izvještavanja (tjedno, mjesečno, kvartalno) i što klijenta najviše zanima
10. Kako se obraćam klijentima (ti ili Vi) i 3 pridjeva koja opisuju moj ton
11. Koliko klijenata imam sada i koliko želim za 6 mjeseci

Kad završimo, napravi dokument "Profil poslovanja" u Markdownu s ovim naslovima:
Usluge i specijalizacija · Idealni klijent · Paketi i cijene · Oblik poslovanja i fakturiranje ·
Naplata i rokovi · Trajanje i otkaz · Kanali upita · Alati · Izvještavanje · Ton komunikacije · Ciljevi.
Na kraju dodaj popis "Razlike u odnosu na šablonu": svaku točku gdje se moje poslovanje razlikuje od šablone,
s fazom vodiča na koju utječe.

Ne izmišljaj podatke. Što ne znam, označi s [ODLUČITI].
```

---

## Meta prompt 2: Prilagodi cijeli flow (vodič)

```
U projektu su moj "Profil poslovanja" i vodič "Onboarding flow za social media freelancera".
Napiši novu verziju vodiča prilagođenu mom poslovanju.

Pravila:
- Zadrži strukturu od 8 faza i logiku: brz odgovor, ponuda u 24 sata, ništa ne počinje bez potpisa,
  plaćanja i onboarding upitnika, stalni mjesečni ritam, uredan završetak.
- Promijeni sve što se razlikuje prema profilu: usluge, rokove, način i dan naplate, trajanje i otkaz,
  alate, ritam izvještavanja, oblik poslovanja i pravila fakturiranja.
- Ako moja specijalizacija nije vođenje društvenih mreža (npr. dizajn, copywriting, administrativna podrška,
  automatizacije), prilagodi faze 5 i 6 tako da opisuju kako isporučujem i odobravam SVOJ rad.
- Za porezna i pravna pravila ne izmišljaj: ako nisi siguran/na što vrijedi za moj oblik poslovanja,
  napiši [PROVJERITI S KNJIGOVOĐOM] i objasni što točno treba provjeriti.
- Brojevi predložaka mailova moraju se slagati s popisom predložaka na kraju vodiča.
- Piši na standardnom hrvatskom, kratkim rečenicama, bez praznih fraza.

Na kraju dodaj tablicu "Što sam promijenio/la" s tri stupca: dio vodiča, šablona, moja verzija.
```

---

## Meta prompt 3: Predlošci mailova u mom glasu

Prije slanja zalijepi 3 do 5 mailova ili poruka koje si stvarno poslao/la klijentima.

```
U projektu su moj "Profil poslovanja" i vodič s 17 predložaka mailova.
Ispod su primjeri kako stvarno pišem klijentima.

[ZALIJEPI 3 DO 5 SVOJIH MAILOVA ILI PORUKA]

Zadatak:
1. Analiziraj moj stil: duljina rečenica, obraćanje (ti ili Vi), pozdrav i potpis, koliko sam direktan/na,
   tipične riječi i izrazi. Sažmi ga u 5 pravila.
2. Prepiši svih 17 predložaka (1, 2, 2b, 3 do 9, 9b, 10 do 17) prema tim pravilima i mom profilu
   (moje usluge, rokovi, uvjeti plaćanja, alati).
3. Zadrži iste brojeve predložaka i isti cilj svakog maila.
4. Polja koja se mijenjaju svaki put označi vitičastim zagradama: {ime}, {klijent}, {moje_ime}, {broj},
   {iznos}, {rok}, {razdoblje}, {dana_kasni}, {mapa}, {link_termin}, {link_upitnik}, {zadnji_dan},
   {prosli_mjesec}, {ovaj_mjesec}, {sljedeci_mjesec}, {danas}. Ostalo što treba dopuniti ručno označi [uglatim zagradama].
5. Podsjetnici za plaćanje moraju ostati ljubazni, ali jasni: prvi pretpostavlja previd, drugi je izravan,
   a pauza se poziva na ugovor. Nikad ne prijeti nečim što ugovor ne predviđa.

Svaki predložak daj kao: broj, naziv, naslov, tekst.
```

---

## Meta prompt 4: Ponuda i paketi

```
Iz mog "Profila poslovanja" napravi predložak ponude na jednoj stranici.

Ponuda mora imati:
- sažetak cilja klijenta (polje koje popunjavam iz bilješki s poziva)
- moje pakete u tablici: naziv, što uključuje (količine), broj krugova izmjena, mjesečna cijena
- jasno "Što nije uključeno"
- uvjete plaćanja, trajanje i otkazni rok iz profila
- napomenu o PDV-u u skladu s mojim oblikom poslovanja
- valjanost ponude (14 dana, osim ako u profilu piše drugačije)
- jedan jasan sljedeći korak za klijenta

Nakon toga mi kao iskusni konzultant za cijene daj kratku povratnu informaciju:
jesu li razlike između paketa dovoljno jasne, postoji li paket koji "kanibalizira" drugi
i što bi klijentu olakšalo odluku. Ne mijenjaj cijene bez mog pristanka, samo predloži.
```

---

## Meta prompt 5: Ugovor (nacrt za pravnika)

```
Iz mog "Profila poslovanja" i tablice ključnih odredbi u fazi 4 vodiča napiši nacrt ugovora
o pružanju usluga između mene i klijenta.

- Uključi: strane, predmet i opseg, trajanje, otkaz, cijenu i plaćanje, kašnjenje s plaćanjem i pauzu rada,
  odobravanje i izmjene, pristupe (bez lozinki), autorska prava i portfelj, povjerljivost,
  zaštitu osobnih podataka ako obrađujem podatke klijentovih kupaca, rješavanje sporova.
- Sve vrijednosti (rokovi, broj izmjena, otkazni rok) uzmi iz profila. Što nedostaje, označi [ODLUČITI].
- Piši jasno, bez nepotrebnog pravnog žargona.
- Na vrhu dokumenta napiši: "NACRT: prije korištenja pregledati s pravnikom."

Na kraju navedi 5 odredbi koje bi pravnik trebao posebno pogledati za moj slučaj i zašto.
```

---

## Meta prompt 6: Upitnici (Google Forms)

```
U projektu je skripta forms/kreiraj-upitnike.gs koja izrađuje dva Google Forms upitnika:
upit za nove klijente i onboarding upitnik.

Prilagodi skriptu mom "Profilu poslovanja":
1. Popuni blok POSTAVKE (ime, obrt, e-mail, rasponi proračuna prema mojim paketima, kanali ili usluge).
2. Upit za nove klijente: najviše 8 pitanja, koja mi pomažu odlučiti je li klijent za mene
   (usluga koju treba, cilj, proračun, rok početka, odakle je došao).
3. Onboarding upitnik: pitanja koja trebam da bih isporučio/la prvi mjesec rada BEZ dodatnog dopisivanja.
   Grupiraj ih u 3 do 5 odjeljaka.
4. Zadrži strukturu koda, nazive funkcija i to da skripta samo izrađuje nove obrasce i ništa ne briše.
5. Na kraju mi daj cijelu skriptu u jednom bloku koda i upute u 5 koraka kako je pokrenuti.

Prije koda napiši popis pitanja koja si dodao/la, maknuo/la ili promijenio/la, i zašto.
```

---

## Meta prompt 7: Dashboard

```
U projektu je index.html, onboarding dashboard koji radi u pregledniku i sprema podatke lokalno.
Prilagodi ga mom "Profilu poslovanja" i mojim novim predlošcima mailova.

Mijenjaj SAMO ove dijelove koda:
- STATUSES: statusi klijenta u mom procesu
- PHASES: faze i zadaci onboardinga (s brojevima predložaka)
- TEMPLATES: moji predlošci (broj, naziv, naslov, tekst, ista polja u vitičastim zagradama)
- defaultState().settings: moj rok plaćanja, dan izdavanja računa, valuta i godišnji prag
- tekst u kartici "Fakturiranje" (renderNaplata) prema mom obliku poslovanja
- mjesečni ritam u buildTasks() i renderDanas() ako izvještavam drugačije

Ne mijenjaj spremanje podataka (STORAGE_KEY, localStorage), izvoz i uvoz kopije ni izgled.
Vrati mi cijelu izmijenjenu datoteku i popis izmjena. Ako mijenjaš STATUSES, napiši kako će se ponašati
klijenti koje sam već upisao/la sa starim statusom.
```

---

## Meta prompt 8: Automatizacije (Google Apps Script)

```
Imam Google Sheets tablicu s karticama [NAZIVI KARTICA] i stupcima [NAZIVI STUPACA].
U fazi "Claude promptovi i automatizacije" vodiča je tablica od 6 automatizacija.

1. Prema mom "Profilu poslovanja" reci mi koje od tih 6 automatizacija mi stvarno trebaju sada,
   a koje tek kad budem imao/la više od 5 klijenata. Obrazloži u jednoj rečenici svaku.
2. Za one koje trebam odmah napiši Google Apps Script.
   - Mailove neka sprema kao SKICE u Gmailu, nikad ne neka ih šalje sam.
   - Tekstove mailova uzmi iz mojih predložaka.
   - Datumi neka rade u vremenskoj zoni Europe/Zagreb.
3. Za svaku daj upute: gdje zalijepiti kod, kako postaviti okidač, kako testirati na probnom redu
   i kako je isključiti.
```

---

## Meta prompt 9: Upute za Claude projekt

```
Iz mog "Profila poslovanja" napiši upute (custom instructions) za moj Claude projekt "Klijenti",
u kojem ću svaki dan pripremati ponude, izvještaje, tjedne updateove i podsjetnike.

Upute neka budu kraće od 250 riječi i neka sadrže:
- tko sam i što radim, u 2 rečenice
- moje pakete i uvjete (sažeto)
- pravila pisanja: jezik, obraćanje, ton, duljina, bez izmišljenih brojki ([NEDOSTAJE] za sve što fali)
- pravilo da je sve nacrt koji ja provjeravam i šaljem
- koje datoteke iz projekta treba koristiti za što
```

---

## Meta prompt 10: Provjera dosljednosti

Pokreni na kraju, kad su svi dokumenti prilagođeni.

```
U projektu su moji prilagođeni dokumenti: vodič, predlošci mailova, ponuda, nacrt ugovora,
skripta za upitnike i dashboard. Ponašaj se kao strog recenzent koji nije sudjelovao u izradi.

Provjeri i napiši tablicu svih neslaganja (dokument, mjesto, što piše, što bi trebalo pisati):
1. Rokovi: odgovor na upit, ponuda, odobravanje, plaćanje, otkaz. Jesu li isti posvuda?
2. Cijene i paketi: isti nazivi i iznosi u ponudi, ugovoru, upitniku i dashboardu?
3. Brojevi predložaka: pokazuje li svaki korak u vodiču i dashboardu na pravi predložak?
4. Uvjeti plaćanja i pauza rada: slažu li se vodič, predlošci 13 do 15 i ugovor?
5. Pravopis i gramatika: standardni hrvatski, dosljedno obraćanje (ti ili Vi).
6. Sve oznake [ODLUČITI], [PROVJERITI S KNJIGOVOĐOM] i [NEDOSTAJE] koje su ostale otvorene.

Na kraju daj popis od najviše 5 stvari koje moram riješiti prije prvog stvarnog klijenta, po važnosti.
```
