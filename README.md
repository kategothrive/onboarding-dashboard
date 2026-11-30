# Onboarding sustav za freelancere

**Uživo:** [dashboard](https://kategothrive.github.io/onboarding-dashboard/) · [upute](https://kategothrive.github.io/onboarding-dashboard/upute.html)

Sve što freelanceru treba da klijent od prvog upita do zadnjeg računa zna što se događa: dashboard, upitnici za klijente, predlošci mailova i meta promptovi za Claude, kojima cijeli sustav prilagodiš svom poslovanju.

Šablona je napisana za social media freelancera s paušalnim obrtom, hrvatskim klijentima i mjesečnim paketom koji se plaća unaprijed. Ako radiš drukčije, kreni od meta promptova.

## Što je u repozitoriju

| Datoteka | Čemu služi |
| --- | --- |
| `upute.html` | Jednostavne upute: što je dashboard, čemu služi i kako se koristi, korak po korak |
| `index.html` | Dashboard: današnji zadaci, klijenti s koracima onboardinga, naplata s podsjetnicima, 17 predložaka mailova |
| `forms/kreiraj-upitnike.gs` | Skripta koja u tvom Google Driveu izradi dva upitnika: upit za nove klijente i onboarding upitnik |
| `prompts/META-PROMPTOVI.md` | 10 meta promptova kojima Claude prilagodi vodič, mailove, ponudu, ugovor, upitnike i dashboard tvom poslu |
| `docs/vodic.md` | Vodič kroz cijeli flow u 8 faza |

## 1. Pokreni svoj dashboard (10 minuta)

Dashboard je jedna HTML datoteka. Nema prijave, servera ni pretplate, a podaci ostaju u tvom pregledniku.

**Najbrže:** preuzmi `index.html` i otvori ga dvoklikom. Radi odmah.

**Kao vlastita web stranica (GitHub Pages):**

1. Klikni **Fork** gore desno, pa dobiješ svoju kopiju repozitorija.
2. U svojoj kopiji otvori **Settings → Pages**.
3. Pod **Branch** odaberi `main` i mapu `/ (root)`, pa klikni **Save**.
4. Za minutu-dvije dashboard je na adresi `https://<tvoje-korisnicko-ime>.github.io/<naziv-repozitorija>/`.

**Prvi koraci u dashboardu:**

1. **Postavke:** upiši ime, obrt, rok plaćanja, dan izdavanja računa i linkove na upitnik i rezervaciju termina.
2. Klikni **Učitaj primjer** da vidiš kako radi, a zatim **Obriši sve podatke** i upiši stvarne klijente.
3. Svako jutro otvori **Danas**: dashboard sam složi što treba napraviti (odgovori na upite, ponude, follow-upove, račune, podsjetnike za plaćanje, izvještaje, tjedne updateove).

**Važno o podacima:** sve se sprema samo u pregledniku na tom uređaju (localStorage). Ništa se ne šalje na GitHub ni bilo kamo drugdje, pa ni drugi koji otvore tvoj link ne vide tvoje klijente. Zato u **Postavkama** redovito preuzmi kopiju (.json). Ako obrišeš podatke preglednika ili promijeniš računalo, kopijom ih vraćaš.

## 2. Izradi upitnike (5 minuta)

1. Otvori [script.google.com](https://script.google.com) i klikni **Novi projekt**.
2. Obriši postojeći kod i zalijepi sadržaj datoteke `forms/kreiraj-upitnike.gs`.
3. U bloku `POSTAVKE` upiši svoje ime, obrt, e-mail i raspone proračuna.
4. Odaberi funkciju `kreirajUpitnike` i klikni **Pokreni**. Prvi put odobri pristup svom Google računu.
5. U **Zapisniku izvršavanja** dobiješ linkove na oba upitnika i tablice s odgovorima.

Link na prvi upitnik stavi na web, u bio i u potpis maila. Link na onboarding upitnik upiši u Postavke dashboarda, pa se automatski pojavljuje u predlošku 7 (Dobrodošlica).

## 3. Prilagodi sve svom poslu

Otvori `prompts/META-PROMPTOVI.md` i kreni od meta prompta 1. Claude te intervjuira i složi tvoj Profil poslovanja, a ostali promptovi iz njega prilagode vodič, predloške, ponudu, nacrt ugovora, upitnike, dashboard i automatizacije. Zadnji prompt provjeri da se svi dokumenti međusobno slažu.

## Napomene

- Vodič i dashboard nisu porezni ni pravni savjet. Pravila fakturiranja provjeri s knjigovođom, a ugovor s pravnikom.
- Od 1. siječnja 2027. paušalisti izvan sustava PDV-a moraju poslovnim klijentima izdavati eRačune, npr. kroz besplatnu aplikaciju MIKROeRAČUN u ePoreznoj.
- Dashboard radi u svim modernim preglednicima, i na mobitelu.
