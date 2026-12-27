/* DigitalAdvero Export, postavke prikaza.
   Ovo je jedina datoteka koju treba mijenjati prije sastanka. Bez cijena i bez stvarnih podataka kupaca. */
window.DEMO = {
  /* Ime dobavljača na stranici. Za sastanak se može upisati ime fabrike, uz njenu saglasnost. */
  supplier: { bs: 'Vaša fabrika', en: 'Your factory' },
  supplierInLetters: 'Your company name',

  /* QR kod na profilu: ostaje skriven dok ovdje nije upisana javna HTTPS adresa i dok je ne odobrite (true).
     Adrese kao što su localhost, IP ili datoteka na računaru odbijaju se. Nakon odobrenja isti kod i ista adresa
     stoje na ekranu i na ispisu, a gotovi PDF bez koda se više ne nudi. */
  demoUrl: '',
  demoUrlApproved: false,

  /* Pravi kontakt agencije. Prikazuje se samo na kraju ekrana prodaje i samo kada uređaj ima internet. */
  agencyUrl: 'https://digitaladvero.com/#kontakt',

  /* Oznaka izvora iz adrese, npr. ?src=mostar2027. Nikada ne stavljati podatke kupca u adresu. */
  sources: {
    mostar2027: { bs: 'Sajam u Mostaru 2027.', en: 'Mostar trade fair 2027' },
    katalog: { bs: 'Štampani katalog', en: 'Printed catalogue' }
  },

  /* Dugme "Popuni primjer". Datum je godina-mjesec-dan. Kada prođe, prikaz uzima isti dan i mjesec
     u prvoj narednoj godini koja staje u ograničenja ispod. */
  sample: { material: 'steel', thickness: '2', quantity: 250, date: '2027-05-20', destination: 'graz', drawing: 'yes', source: 'mostar2027' },

  limits: { minQuantity: 1, maxQuantity: 50000, maxDaysAhead: 730 }
};
