/**
 * Kreira dva Google Forms upitnika za social media freelancera:
 *   1. Upitnik za nove klijente (prvi kontakt, faza 1)
 *   2. Onboarding upitnik (nakon potpisa ugovora, faza 5)
 *
 * Kako pokrenuti:
 *   1. Otvori https://script.google.com i klikni "Novi projekt".
 *   2. Obriši sav postojeći kod, zalijepi ovu datoteku i spremi (Ctrl + S).
 *   3. Gore promijeni vrijednosti u bloku POSTAVKE (ime, obrt, raspon proračuna).
 *   4. U padajućem izborniku odaberi funkciju kreirajUpitnike i klikni "Pokreni".
 *   5. Prvi put Google traži dopuštenje: odobri pristup svom Google računu.
 *   6. U "Zapisniku izvršavanja" (Execution log) dobiješ linkove na oba upitnika i tablice odgovora.
 *
 * Skripta ništa ne šalje i ništa ne briše: samo izrađuje dva nova obrasca i dvije tablice u tvom Driveu.
 */

const POSTAVKE = {
  ime: 'Ana Primjer',                       // tvoje ime, prikazuje se u opisu upitnika
  obrt: 'Primjer Social',                   // naziv obrta
  email: 'ana@primjer.hr',                  // e-mail za pitanja
  rasponiProracuna: [                       // prilagodi svojim paketima
    'do 300 € mjesečno',
    '300 do 600 € mjesečno',
    '600 do 1.000 € mjesečno',
    'više od 1.000 € mjesečno'
  ],
  mreze: ['Instagram', 'Facebook', 'LinkedIn', 'TikTok']
};

function kreirajUpitnike() {
  const upit = kreirajUpitZaNoveKlijente_();
  const onboarding = kreirajOnboardingUpitnik_();

  Logger.log('UPITNIK ZA NOVE KLIJENTE');
  Logger.log('Link za klijente (stavi na web, u bio i u potpis maila): ' + upit.form.getPublishedUrl());
  Logger.log('Uređivanje: ' + upit.form.getEditUrl());
  Logger.log('Tablica odgovora: ' + upit.sheet.getUrl());
  Logger.log('');
  Logger.log('ONBOARDING UPITNIK');
  Logger.log('Link za klijente (šalješ u predlošku 7, Dobrodošlica): ' + onboarding.form.getPublishedUrl());
  Logger.log('Uređivanje: ' + onboarding.form.getEditUrl());
  Logger.log('Tablica odgovora: ' + onboarding.sheet.getUrl());
}

/* ---------- 1. Upitnik za nove klijente ---------- */
function kreirajUpitZaNoveKlijente_() {
  const form = FormApp.create('Upit za vođenje društvenih mreža | ' + POSTAVKE.obrt);
  form.setDescription(
    'Hvala na interesu! Ispunjavanje traje 3 minute. ' +
    'Na temelju odgovora javit ću se u roku od 24 sata s prijedlogom termina za kratki razgovor.\n\n' +
    POSTAVKE.ime + ', ' + POSTAVKE.email
  );
  form.setCollectEmail(true);
  form.setConfirmationMessage('Hvala! Upit je zaprimljen i javit ću Vam se u roku od 24 sata.');
  form.setAllowResponseEdits(false);
  form.setProgressBar(false);

  form.addTextItem().setTitle('Ime i prezime').setRequired(true);
  form.addTextItem().setTitle('Naziv tvrtke ili obrta').setRequired(true);
  form.addTextItem().setTitle('Mobitel').setRequired(false);
  form.addParagraphTextItem()
    .setTitle('Web stranica i linkovi na profile društvenih mreža')
    .setHelpText('Svaki link u novi red.')
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Koje mreže želite voditi?')
    .setChoiceValues(POSTAVKE.mreze)
    .showOtherOption(true)
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Što Vam je glavni cilj u idućih 6 mjeseci?')
    .setChoiceValues(['Više prodaje', 'Više upita', 'Prepoznatljivost brenda', 'Zapošljavanje'])
    .showOtherOption(true)
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Tko trenutno vodi Vaše mreže?')
    .setChoiceValues(['Nitko, krećemo od nule', 'Vodim ih sam/a', 'Netko iz tima', 'Agencija ili freelancer'])
    .showOtherOption(true)
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Koji Vam je okvirni mjesečni proračun?')
    .setChoiceValues(POSTAVKE.rasponiProracuna)
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Kada želite krenuti?')
    .setChoiceValues(['Što prije', 'Za mjesec dana', 'Za 2 do 3 mjeseca', 'Samo istražujem'])
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Kako ste čuli za mene?')
    .setChoiceValues(['Instagram', 'LinkedIn', 'Google', 'Preporuka'])
    .showOtherOption(true)
    .setRequired(false);

  const sheet = SpreadsheetApp.create('Odgovori: upit za nove klijente');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  return { form: form, sheet: sheet };
}

/* ---------- 2. Onboarding upitnik ---------- */
function kreirajOnboardingUpitnik_() {
  const form = FormApp.create('Onboarding upitnik | ' + POSTAVKE.obrt);
  form.setDescription(
    'Dobrodošli! Ovaj upitnik traje oko 15 minuta i iz njega slažem strategiju i prvi plan objava. ' +
    'Što detaljnije odgovorite, to će prvi mjesec biti bolji. Odgovore možete i naknadno urediti.\n\n' +
    POSTAVKE.ime + ', ' + POSTAVKE.email
  );
  form.setCollectEmail(true);
  form.setAllowResponseEdits(true);
  form.setProgressBar(true);
  form.setConfirmationMessage('Hvala! Javljam se s prijedlogom termina za kickoff poziv.');

  // Odjeljak 1: posao
  form.addSectionHeaderItem().setTitle('O Vašem poslu');
  form.addTextItem().setTitle('Naziv tvrtke ili obrta').setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Opišite što prodajete, u 3 do 5 rečenica')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Koji su Vam najprodavaniji proizvodi ili usluge?')
    .setHelpText('Navedite 3 do 5, s cijenom ako želite.')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Tko je Vaš idealni kupac?')
    .setHelpText('Dob, zanimanje, gdje živi, koji problem rješava kod Vas, zašto bira Vas, a ne konkurenciju.')
    .setRequired(true);

  // Odjeljak 2: komunikacija
  form.addPageBreakItem().setTitle('Kako komuniciramo');
  form.addTextItem()
    .setTitle('Opišite ton Vaše komunikacije u 3 pridjeva')
    .setHelpText('Na primjer: topao, stručan, duhovit.')
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Kako se obraćamo pratiteljima?')
    .setChoiceValues(['Na „ti”', 'Na „Vi”', 'Svejedno'])
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('3 profila koja Vam se sviđaju (i zašto)')
    .setHelpText('Mogu biti iz bilo koje branše.')
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('3 profila koja Vam se ne sviđaju (i zašto)')
    .setRequired(false);
  form.addParagraphTextItem()
    .setTitle('Teme, riječi ili prikazi koji se ne smiju pojaviti')
    .setRequired(false);

  // Odjeljak 3: ciljevi i plan
  form.addPageBreakItem().setTitle('Ciljevi i važni datumi');
  form.addMultipleChoiceItem()
    .setTitle('Koji Vam je rezultat najvažniji?')
    .setChoiceValues(['Prodaja', 'Upiti i poruke', 'Rast pratitelja', 'Posjeti na webu', 'Prijave na događaje'])
    .showOtherOption(true)
    .setRequired(true);
  form.addParagraphTextItem()
    .setTitle('Važni datumi u idućih 6 mjeseci')
    .setHelpText('Akcije, sajmovi, otvorenja, sezona, novi proizvodi.')
    .setRequired(false);

  // Odjeljak 4: suradnja
  form.addPageBreakItem().setTitle('Suradnja');
  form.addTextItem().setTitle('Tko odobrava objave? (ime i prezime)').setRequired(true);
  form.addTextItem()
    .setTitle('Na koji e-mail šaljem objave na odobrenje?')
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build())
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Imate li fotografije i videe koje mogu koristiti?')
    .setChoiceValues(['Da, puno', 'Nešto malo', 'Ne, treba ih napraviti'])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Što ste već ubacili u zajedničku mapu?')
    .setChoiceValues(['Logo', 'Fotografije', 'Smjernice brenda (boje, fontovi)', 'Videi', 'Još ništa'])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Jeste li mi dodijelili partnerski pristup?')
    .setChoiceValues(['Meta Business Suite (Instagram i Facebook)', 'LinkedIn stranica', 'TikTok', 'Još nisam, trebam pomoć'])
    .setRequired(true);
  form.addParagraphTextItem().setTitle('Još nešto što trebam znati?').setRequired(false);

  const sheet = SpreadsheetApp.create('Odgovori: onboarding upitnik');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  return { form: form, sheet: sheet };
}
