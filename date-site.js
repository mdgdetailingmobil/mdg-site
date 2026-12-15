/* =====================================================================
   DATE SITE MDG DETAILING INTERIOR MOBIL
   Aici schimbi prețurile, taxele și calendarul. Restul site-ului
   se actualizează singur din acest fișier.

   REGULI SIMPLE, ca să nu se strice nimic:
   - Datele se scriu așa: '2026-12-16'  (an-lună-zi, cu apostrofuri)
   - Orele se scriu așa:  '11:00'       (cu apostrofuri)
   - Prețurile se scriu doar cu cifre:  350   (fără „lei”, fără apostrofuri)
   - Între elemente pui virgulă. După ultimul element dintr-o listă NU pui virgulă.
   - Nu șterge parantezele [ ] { } și nici rândurile care încep cu //
     (rândurile cu // sunt doar explicații, site-ul le ignoră).
   ===================================================================== */

window.MDG = {

  /* ---------------------------------------------------------------
     1. PROGRAM ȘI CALENDAR
     --------------------------------------------------------------- */

  // Prima zi din care se pot face rezervări (zilele dinainte apar tăiate).
  PRIMA_ZI_DE_LUCRU: '2026-12-12',

  // Ultima zi care se poate rezerva (calendarul nu merge mai departe de luna ei)
  ULTIMA_ZI_DE_LUCRU: '2027-02-28',

  // Programul zilnic.
  ORA_INCEPUT: '09:00',
  ORA_SFARSIT: '22:00',

  // Ziua de azi apare roșie (ocupat) de la ora asta, apoi tăiată după ORA_SFARSIT.
  AZI_OCUPAT_DE_LA: '18:00',

  // Pauza minimă între două programări (drum și pregătire), în minute.
  // Coșul nu lasă clientul să aleagă o oră la care serviciul nu încape cu tot cu pauza.
  PAUZA_INTRE_PROGRAMARI_MIN: 20,
  // Pauza când clientul e în afara Clujului (Florești, Apahida, Baciu, Feleacu), în minute.
  PAUZA_AFARA_CLUJ_MIN: 30,

  // Orele de facultate, care se repetă în fiecare săptămână.
  // Zile posibile: luni, marti, miercuri, joi, vineri, sambata, duminica
  FACULTATE: {
    marti:    [['08:30', '11:45']],
    miercuri: [['13:45', '17:00']],
    vineri:   [['08:30', '13:30']]
  },

  // REZERVĂRI (roșu): ziua și intervalul orar.
  // Exemplu: '2026-12-16': [['11:00', '15:30']],
  // Două rezervări în aceeași zi: '2026-12-16': [['09:00', '12:30'], ['14:00', '18:00']],
  REZERVARI: {
    '2026-12-16': [['12:00', '16:30']],
    '2026-12-17': [['12:00', '16:50']],
    '2026-12-19': [['11:00', '15:00'], ['18:00', '22:00']]
  },

  // Zile sau perioade OCUPATE toată ziua (roșu): [prima zi, ultima zi]
  // O singură zi: ['2026-12-28', '2026-12-28']
  OCUPAT_TOATA_ZIUA: [
    ['2026-12-18', '2026-12-18'],
    ['2026-12-20', '2026-12-23'],
    ['2026-12-24', '2027-01-02'],
    ['2027-01-04', '2027-01-08'],
    ['2027-01-18', '2027-01-19'],
    ['2027-01-21', '2027-01-21'],
    ['2027-01-27', '2027-01-28'],
    ['2027-02-03', '2027-02-04'],
    ['2027-02-15', '2027-02-15'],
    ['2027-02-19', '2027-02-19']
  ],

  // Zile LIBERE toată ziua (verde), chiar dacă în ziua aceea ai facultate.
  LIBER_TOATA_ZIUA: ['2026-12-16', '2027-01-03', '2027-01-09', '2027-01-10',
                     '2027-01-20', '2027-01-22', '2027-01-26', '2027-01-29',
                     '2027-02-02', '2027-02-05', '2027-02-09', '2027-02-10',
                     '2027-02-12', '2027-02-16', '2027-02-17'],

  // Zile INDISPONIBILE (gri), de exemplu sărbători.
  INDISPONIBIL: ['2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26',
                 '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02'],


  /* ---------------------------------------------------------------
     2. PREȚURI (în lei)
     La listele cu 5 prețuri, ordinea este mereu:
     [Compactă / Sedan, Break / CUV, SUV, Mașină 7 locuri, Mașină 9 locuri]
     --------------------------------------------------------------- */

  DETAILING_COMPLET:      [350, 380, 400, 450, 550],
  // Durata detailingului, în minute (210 = 3,5 h)
  DETAILING_DURATA_MIN:   [210, 240, 270, 300, 360],

  PACHET_INTRETINERE:     [225, 235, 255, 275, 325],
  INTRETINERE_DURATA_MIN: [120, 135, 150, 165, 180],

  // SERVICII OPȚIONALE — apar în coș în ordinea de aici.
  // Pentru fiecare serviciu:
  //   cod:          un cuvânt scurt, fără spații și diacritice (folosit și în pagină)
  //   nume:         cum apare în coș și în mesajul de WhatsApp
  //   pret:         5 prețuri [Compactă, Break, SUV, 7 locuri, 9 locuri] SAU un singur preț pentru toate
  //   durata_min:   durata în minute: [minimă, maximă] sau, pe tipuri de mașină,
  //                 [compactă/sedan, break/CUV, SUV, 7 locuri, 9 locuri]
  //   cu_reducere:  true = intră la reducerea de −10% / −15% (pune-l înaintea celor fără reducere)
  //   nota:         (opțional) un text mic sub nume, în coș
  SERVICII_OPTIONALE: [
    { cod: 'piele',    nume: 'Curățare scaune din piele',
      pret: [195, 205, 225, 245, 275], durata_min: [90, 90, 105, 120, 150], cu_reducere: true },

    { cod: 'pachet',   nume: 'Pachet tratament hidrofob (parbriz + laterale + lunetă)',
      pret: [160, 165, 170, 175, 195], durata_min: [60, 60, 75, 75, 90], cu_reducere: true },

    { cod: 'ceara',    nume: 'Ceară ceramică pentru caroserie',
      pret: [195, 205, 225, 245, 275], durata_min: [60, 60, 75, 75, 90], cu_reducere: true,
      nota: 'doar pentru mașina spălată la exterior în ziua respectivă sau în ziua anterioară' },

    // Centurile au preț pe bucată (clientul alege câte). Doar acest serviciu funcționează așa.
    { cod: 'centuri',  nume: 'Curățare centuri de siguranță',
      pret_pe_bucata: 15, durata_min: [10, 10] },

    { cod: 'anvelope', nume: 'Luciu pentru anvelope',
      pret: 40, durata_min: [15, 15], nota: 'doar pentru mașina spălată la exterior' },

    { cod: 'parbriz',  nume: 'Tratament hidrofob parbriz',
      pret: [95, 95, 100, 105, 120], durata_min: [30, 30, 35, 35, 40] },

    { cod: 'laterale', nume: 'Tratament hidrofob: geamuri laterale + lunetă',
      pret: [100, 105, 110, 120, 140], durata_min: [30, 30, 40, 40, 50] }
  ],

  DEGRESARE_PARBRIZ:      90,   // serviciul „În curând”


  /* ---------------------------------------------------------------
     3. TAXE ȘI SUPLIMENTE (în lei)
     --------------------------------------------------------------- */

  TAXA_DEPLASARE:          25,   // în afara Clujului
  TAXA_DOAR_OPTIONALE:     50,   // când se aleg doar servicii opționale
  SUPLIMENT_PORTBAGAJ:     50,   // portbagaj plin
  PAR_ANIMALE:             [25, 50, 75],   // puțin / mediu / mult păr


  /* ---------------------------------------------------------------
     4. CONTACT
     --------------------------------------------------------------- */

  // Numărul de WhatsApp, cu 40 în față și fără 0: 0748 584 521 -> 40748584521
  WHATSAPP: '40748584521'

};
