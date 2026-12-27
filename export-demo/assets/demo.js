/* DigitalAdvero Export demo. No network requests, no storage, no dependencies.
   Everything the visitor enters lives in the form fields of this page and is gone when the page closes. */
(function () {
  'use strict';
  var C = window.DEMO, doc = document, root = doc.documentElement;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  /* ---------- Text ---------- */
  var T = {
    bs: {
      title: 'Metalni nosač DA-250, prikaz DigitalAdvero Export',
      skip: 'Preskoči na sadržaj', notice: 'Prikaz s izmišljenim podacima. Ništa se ne šalje.', reset: 'Počni ponovo',
      steps: 'Koraci prikaza', step1: 'Proizvod', step2: 'Upit', step3: 'Prodaja',
      profileLink: 'Profil dobavljača', product: 'Metalni nosač', ref: 'Oznaka DA-250',
      callBend: 'pregib', callHoles: 'rupe',
      lead: 'Jedan pregib i četiri montažne rupe, savijeno iz jednog komada lima.',
      finishes: 'Primjeri završne obrade: cinčano, plastificirano ili bez premaza. Potvrđujemo nakon pregleda crteža.',
      cta: 'Zatražite ponudu',
      photoNote: 'Na slici je sličan dio, nije proizvod klijenta.',
      altInside: 'Nov čelični ugaoni nosač srebrne boje, s jednim pregibom i četiri upuštene rupe',
      altOutside: 'Vanjska strana istog tipa nosača, s malim ojačanjem na pregibu',
      altSeries: 'Četiri jednaka srebrna nosača', altPress: 'Nož i matrica apkant prese izbliza',
      altDrawing: 'Tehnička ilustracija nosača: razvijeni oblik s četiri rupe i linijom pregiba, bočni pogled pod 90 stepeni i prostorni prikaz',
      specTitle: 'Šta birate vi, a šta potvrđujemo mi', flat: 'Razvijeni oblik', side: 'Bočni pogled',
      tbName: 'Naziv', tbRef: 'Oznaka', tbStatus: 'Status', tbNot: 'Ilustracija, nije za proizvodnju', tbOpen: 'birate vi',
      youTitle: 'Birate vi', youMat: 'čelik, inox ili aluminij', youThick: 'od 1 do 4 mm', youQty: 'od probnog komada do serije',
      youDest: 'Mjesto i željeni rok isporuke', optionalWord: 'nije obavezno',
      weTitle: 'Potvrđujemo nakon pregleda crteža', weHole: 'Prečnik i upuštanje rupa', wePos: 'Raspored rupa', weRad: 'Radijus pregiba i tolerancije', wePrice: 'Cijena i rok isporuke',
      capOutside: 'Vanjska strana sličnog dijela. Ako vam treba ojačanje na pregibu, ucrtajte ga.',
      capSeries: 'Od probnog komada do serije. Količinu upisujete u upit.',
      againTitle: 'Četiri osnovna podatka, pa još dva pitanja.',
      reqTitle: 'Upit za ponudu', sample: 'Popuni primjer', reqTag: 'Šest kratkih odgovora.',
      reqNote: 'Četiri rupe prate materijal, debljinu, količinu i rok. Uz njih trebaju još mjesto isporuke i odgovor imate li crtež.',
      leftTwo: 'Još dva odgovora: mjesto isporuke i imate li crtež.', leftOne: 'Još jedan odgovor: {what}.', leftDest: 'mjesto isporuke', leftDraw: 'imate li crtež',
      material: 'Materijal', thickness: 'Debljina lima', thicknessShort: 'Debljina', quantity: 'Količina', pcs: 'kom',
      dateLabel: 'Željeni rok isporuke', dateShort: 'Rok', destination: 'Mjesto isporuke', drawingQ: 'Imate li crtež?', drawing: 'Crtež', finish: 'Završna obrada',
      choose: 'Odaberite', help: 'Trebam savjet', helpShort: 'savjet', notStated: 'Nije navedeno',
      steel: 'Čelik', stainless: 'Inox', alu: 'Aluminij', t15: '1,5 mm',
      graz: 'Graz, Austrija', vienna: 'Beč, Austrija', munich: 'München, Njemačka', stuttgart: 'Stuttgart, Njemačka', ljubljana: 'Ljubljana, Slovenija', zagreb: 'Zagreb, Hrvatska', other: 'Drugo mjesto ili još ne znam',
      drawYes: 'Da, imam', drawNo: 'Još nemam',
      drawHint: 'Crtež ne šaljete ovdje. Prodaja s vama prvo dogovara siguran kanal.', drawHintNo: 'Za početak je dovoljna skica. Prodaja s vama prvo dogovara siguran kanal.',
      moreTitle: 'Dodatni zahtjevi', zinc: 'Cinčano', powder: 'Plastificirano', raw: 'Bez premaza, skinut srh',
      first: 'Probni komad prije serije', cert: 'Potvrda o materijalu\u00a03.1 (EN\u00a010204)',
      fictional: 'izmišljen kupac', buyerNote: 'U stvarnoj verziji kupac ovdje upisuje svoje podatke.',
      preview: 'Pregled upita', backProduct: 'Nazad na proizvod', back: 'Nazad',
      e_material: 'Odaberite materijal ili savjet.', e_thickness: 'Odaberite debljinu ili savjet.',
      e_quantity: 'Upišite broj komada.', e_quantityBad: 'Upišite cijeli broj od {min} do {max}.',
      e_date: 'Odaberite željeni rok.', e_dateBad: 'Unesite ispravan datum.', e_datePast: 'Rok mora biti nakon današnjeg dana.', e_dateFar: 'Odaberite rok do {max}',
      e_destination: 'Odaberite mjesto isporuke.', e_drawing: 'Označite imate li crtež.',
      missing: 'Još nedostaje: ', fix: 'Provjerite: ',
      n_material: 'materijal', n_thickness: 'debljina lima', n_quantity: 'količina', n_date: 'željeni rok', n_destination: 'mjesto isporuke', n_drawing: 'odgovor o crtežu',
      salesTitle: 'Ovo vidi vaša prodaja', simulated: 'Simulacija. Upit nije poslan.',
      usualLabel: 'Uobičajeni upit', usualText: '„Koliko košta ovaj nosač?”', catalogLabel: 'Upit iz kataloga', rowsTitle: 'Podaci iz upita',
      nextTitle: 'Predloženi sljedeći korak', openTitle: 'Otvorena pitanja', openWord: 'otvoreno',
      approve: 'Tehnička prodaja odobrava specifikaciju i cijenu. Cijena i rok još nisu potvrđeni.',
      repliesTitle: 'Dva primjera odgovora na engleskom', r1Title: 'Potvrda prijema', r1Gist: 'Potvrđuje prijem. Ne obećava cijenu ni rok.',
      r2Title: 'Zahtjev za crtež', r2Gist: 'Traži crtež tek kada se dogovori siguran kanal.', copy: 'Kopiraj tekst', copied: 'Kopirano',
      own: 'U stvarnoj verziji upit stiže direktno vašem timu. Stranica, inbox i evidencija ostaju vaši.', edit: 'Uredi upit',
      want: 'Želite ovakav upit za svoj proizvod?', agency: 'Razgovarajmo o vašem proizvodu', agencyNote: 'Otvara kontakt DigitalAdvera u novoj kartici. Nije\u00a0dio\u00a0simulacije.',
      profileTitle: 'Profil dobavljača za kupca', profileSub: 'Jedna strana A4, na engleskom.', pdf: 'Preuzmi PDF', print: 'Ispiši', printPdf: 'Ispiši ili sačuvaj PDF', zoomIn: 'Uvećaj', zoomOut: 'Cijela strana',
      credits: 'Fotografije: Fructibus i Contour, Wikimedia Commons, CC0, boja metala prilagođena. Bez kolačića i bez pohrane podataka.',
      rPart: 'Dio', rFinish: 'Završna obrada', rExtra: 'Dodatno', rChannel: 'Kanal', rBuyer: 'Kupac', rPrice: 'Cijena i rok',
      priceOpen: 'Nije potvrđeno', drawHas: 'Postoji, još nije primljen', drawHasNot: 'Kupac još nema crtež', helpRow: 'Kupac traži savjet', destOther: 'Drugo ili još nepoznato mjesto',
      dMat: 'materijal otvoren', dThick: 'debljina otvorena', dBoth: 'materijal i debljina otvoreni', dDest: 'mjesto isporuke otvoreno',
      chNone: 'Nepoznat, link nema oznaku izvora', chUnknown: 'Nepoznata oznaka: ', chExample: ' (primjer)', chTag: 'Oznaka iz linka: ', chBad: 'Neispravna oznaka izvora',
      firstRow: 'probni komad prije serije', certRow: 'potvrda o materijalu\u00a03.1',
      nextYes: 'Dogovorite siguran kanal za dostavu crteža.', nextNo: 'Zatražite skicu i osnovne dimenzije.', nextHelp: 'Prvo provjerite primjenu i opterećenje, pa predložite {what}.',
      wMat: 'materijal', wThick: 'debljinu', and: ' i ',
      oDrawYes: 'Crtež: kupac ga ima, ali nije primljen.', oDrawNo: 'Crtež: još ne postoji. Potrebni su skica i osnovne dimenzije.',
      oSteel: 'Klasa čelika nije navedena, npr. DC01 ili S235.', oStainless: 'Kvalitet inoxa nije naveden, npr. 1.4301 ili 1.4404.', oAlu: 'Legura aluminija nije navedena, npr. EN AW-5754.',
      oMatHelp: 'Kupac traži savjet o materijalu.', oThickHelp: 'Kupac traži savjet o debljini lima.', oFinish: 'Završna obrada nije navedena.', oFinishHelp: 'Kupac traži savjet o završnoj obradi.',
      oDest: 'Mjesto isporuke nije potvrđeno.', oGeo: 'Raspored i prečnik rupa, radijus i tolerancije čekaju crtež.',
      saySample: 'Primjer je popunjen.', sayReset: 'Sve je obrisano. Prikaz počinje ispočetka.', openCount: 'otvorena pitanja'
    },
    en: {
      title: 'Mounting bracket DA-250, DigitalAdvero Export demonstration',
      skip: 'Skip to content', notice: 'Fictional demonstration. Nothing is sent.', reset: 'Start over',
      steps: 'Demonstration steps', step1: 'Product', step2: 'Request', step3: 'Sales',
      profileLink: 'Supplier profile', product: 'Mounting bracket', ref: 'Reference DA-250',
      callBend: 'bend', callHoles: 'holes',
      lead: 'One bend and four mounting holes in one piece of sheet metal.',
      finishes: 'Sample finishes: zinc plated, powder coated or uncoated. Confirmed after we review the drawing.',
      cta: 'Request a quotation',
      photoNote: 'Photo of a similar part, not a client product.',
      altInside: 'New silver-coloured steel angle bracket with one bend and four countersunk holes',
      altOutside: 'Outer side of the same type of bracket, with a small stiffening rib on the bend',
      altSeries: 'Four identical silver-coloured brackets', altPress: 'Close-up of a press brake punch and die',
      altDrawing: 'Technical illustration of the bracket: flat pattern with four holes and a bend line, side view at 90 degrees and a three-dimensional view',
      specTitle: 'What you choose and what we confirm', flat: 'Flat pattern', side: 'Side view',
      tbName: 'Name', tbRef: 'Reference', tbStatus: 'Status', tbNot: 'Illustration, not for production', tbOpen: 'your choice',
      youTitle: 'You choose', youMat: 'steel, stainless steel or aluminium', youThick: '1 to 4 mm', youQty: 'from one sample to a batch',
      youDest: 'Destination and requested delivery date', optionalWord: 'optional',
      weTitle: 'We confirm after reviewing the drawing', weHole: 'Hole diameter and countersink', wePos: 'Hole positions', weRad: 'Bend radius and tolerances', wePrice: 'Price and delivery date',
      capOutside: 'Outer side of a similar part. If you need a stiffening rib on the bend, include it in the drawing.',
      capSeries: 'From one sample to a batch. You enter the quantity in the request.',
      againTitle: 'Four key details, then two more questions.',
      reqTitle: 'Quotation request', sample: 'Use sample', reqTag: 'Six quick answers.',
      reqNote: 'The four holes follow material, thickness, quantity and delivery date. The destination and your answer about the drawing complete the request.',
      leftTwo: 'Two answers left: the destination and whether you have a drawing.', leftOne: 'One answer left: {what}.', leftDest: 'the destination', leftDraw: 'whether you have a drawing',
      material: 'Material', thickness: 'Sheet thickness', thicknessShort: 'Thickness', quantity: 'Quantity', pcs: 'pcs',
      dateLabel: 'Requested delivery', dateShort: 'Delivery', destination: 'Destination', drawingQ: 'Do you have a drawing?', drawing: 'Drawing', finish: 'Finish',
      choose: 'Select', help: 'I need advice', helpShort: 'advice', notStated: 'Not stated',
      steel: 'Mild steel', stainless: 'Stainless steel', alu: 'Aluminium', t15: '1.5 mm',
      graz: 'Graz, Austria', vienna: 'Vienna, Austria', munich: 'Munich, Germany', stuttgart: 'Stuttgart, Germany', ljubljana: 'Ljubljana, Slovenia', zagreb: 'Zagreb, Croatia', other: 'Another place or not sure yet',
      drawYes: 'Yes', drawNo: 'Not yet',
      drawHint: 'Do not send the drawing here. Sales agrees a secure channel with you first.', drawHintNo: 'A sketch is enough to start. Sales agrees a secure channel with you first.',
      moreTitle: 'Further requirements', zinc: 'Zinc plated', powder: 'Powder coated', raw: 'Uncoated, deburred',
      first: 'One sample before the batch', cert: 'Material certificate\u00a03.1 (EN\u00a010204)',
      fictional: 'fictional buyer', buyerNote: 'On the live site the buyer enters their own details here.',
      preview: 'Preview request', backProduct: 'Back to product', back: 'Back',
      e_material: 'Select a material or ask for advice.', e_thickness: 'Select a thickness or ask for advice.',
      e_quantity: 'Enter the number of pieces.', e_quantityBad: 'Enter a whole number from {min} to {max}.',
      e_date: 'Select the requested date.', e_dateBad: 'Enter a valid date.', e_datePast: 'The date must be after today.', e_dateFar: 'Select a date up to {max}',
      e_destination: 'Select a destination.', e_drawing: 'Tell us whether you have a drawing.',
      missing: 'Still missing: ', fix: 'Please check: ',
      n_material: 'material', n_thickness: 'sheet thickness', n_quantity: 'quantity', n_date: 'requested date', n_destination: 'destination', n_drawing: 'your answer about the drawing',
      salesTitle: 'What your sales team sees', simulated: 'Simulation. The request was not sent.',
      usualLabel: 'Typical inquiry', usualText: '“How much is this bracket?”', catalogLabel: 'Catalogue inquiry', rowsTitle: 'Request details',
      nextTitle: 'Suggested next action', openTitle: 'Open questions', openWord: 'open',
      approve: 'Technical sales approves the specification and the price. Price and delivery are not confirmed yet.',
      repliesTitle: 'Two sample replies in English', r1Title: 'Acknowledging receipt', r1Gist: 'Confirms receipt. Promises neither price nor delivery date.',
      r2Title: 'Asking for the drawing', r2Gist: 'Asks for the drawing only once a secure channel is agreed.', copy: 'Copy text', copied: 'Copied',
      own: 'On the live site the request goes directly to your team. The site, inbox and records remain yours.', edit: 'Edit request',
      want: 'Want this for your own product?', agency: 'Discuss your product', agencyNote: 'Opens the DigitalAdvero contact in a new tab. Not\u00a0part of\u00a0the\u00a0simulation.',
      profileTitle: 'Supplier profile for the buyer', profileSub: 'One A4 page, in English.', pdf: 'Download PDF', print: 'Print', printPdf: 'Print or save as PDF', zoomIn: 'Enlarge', zoomOut: 'Whole page',
      credits: 'Photos: Fructibus and Contour, Wikimedia Commons, CC0, metal colour edited. No cookies and no stored data.',
      rPart: 'Part', rFinish: 'Finish', rExtra: 'Also requested', rChannel: 'Channel', rBuyer: 'Buyer', rPrice: 'Price and delivery',
      priceOpen: 'Not confirmed', drawHas: 'Available, not received yet', drawHasNot: 'The buyer has no drawing yet', helpRow: 'Buyer asks for advice', destOther: 'Another place or not known yet',
      dMat: 'material open', dThick: 'thickness open', dBoth: 'material and thickness open', dDest: 'destination open',
      chNone: 'Unknown, the link has no source tag', chUnknown: 'Unknown tag: ', chExample: ' (example)', chTag: 'Tag in the link: ', chBad: 'Invalid source tag',
      firstRow: 'one sample before the batch', certRow: 'material certificate\u00a03.1',
      nextYes: 'Agree a secure channel for the drawing.', nextNo: 'Ask for a sketch and the main dimensions.', nextHelp: 'Check the application and load first, then suggest the {what}.',
      wMat: 'material', wThick: 'thickness', and: ' and ',
      oDrawYes: 'Drawing: the buyer has one, but it has not been received.', oDrawNo: 'Drawing: none yet. A sketch and the main dimensions are needed.',
      oSteel: 'Steel grade not stated, e.g. DC01 or S235.', oStainless: 'Stainless grade not stated, e.g. 1.4301 or 1.4404.', oAlu: 'Aluminium alloy not stated, e.g. EN AW-5754.',
      oMatHelp: 'The buyer asks for advice on the material.', oThickHelp: 'The buyer asks for advice on sheet thickness.', oFinish: 'Finish not stated.', oFinishHelp: 'The buyer asks for advice on the finish.',
      oDest: 'Destination not confirmed.', oGeo: 'Hole positions and diameter, radius and tolerances depend on the drawing.',
      saySample: 'The sample is filled in.', sayReset: 'Everything is cleared. The demonstration starts again.', openCount: 'open questions'
    }
  };
  var MONTHS = {
    bs: ['januara', 'februara', 'marta', 'aprila', 'maja', 'juna', 'jula', 'augusta', 'septembra', 'oktobra', 'novembra', 'decembra'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  var REQUIRED = ['material', 'thickness', 'quantity', 'date', 'destination', 'drawing'];
  var HOLES = ['material', 'thickness', 'quantity', 'date'];

  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') === 'en' ? 'en' : 'bs';
  var form = $('#form');
  var state = { view: 'product', from: 'product', sampled: false, shown: {}, tried: false, timers: [] };
  var t = function (k) { return T[lang][k]; };
  var fill = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); };
  var calm = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var tie = function (s) { return s.replace(/ /g, '\u00a0'); };
  var el = function (tag, cls, text) { var n = doc.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  var put = function (n, text) { if (n.textContent !== text) n.textContent = text; };
  var icon = function (id) { var s = doc.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = doc.createElementNS('http://www.w3.org/2000/svg', 'use'); s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#' + id); s.appendChild(u); return s; };

  /* ---------- Numbers and dates, written out here so both languages look the same on every phone ---------- */
  var num = function (n, l) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, (l || lang) === 'bs' ? '.' : ','); };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var addDays = function (n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  var parts = function (s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return null; var d = new Date(+m[1], +m[2] - 1, +m[3], 12); return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? { y: +m[1], m: +m[2], d: +m[3] } : null; };
  var longDate = function (s, l) { var p = parts(s); l = l || lang; return p ? (l === 'bs' ? p.d + '. ' + MONTHS.bs[p.m - 1] + ' ' + p.y + '.' : p.d + ' ' + MONTHS.en[p.m - 1] + ' ' + p.y) : ''; };
  var shortDate = function (s) { var p = parts(s); return p ? (lang === 'bs' ? p.d + '. ' + p.m + '. ' + p.y + '.' : p.d + ' ' + MONTHS.en[p.m - 1].slice(0, 3) + ' ' + p.y) : ''; };
  var minDate = function () { return iso(addDays(1)); };
  var maxDate = function () { return iso(addDays(C.limits.maxDaysAhead)); };
  /* The date from the settings. Once it has passed: the same day and month in the next year that fits the limits.
     If no such day fits, the middle of the allowed range. Always a local calendar day. */
  var sampleDate = function () {
    var d = C.sample.date, lo = minDate(), hi = maxDate(), fits = function (x) { return !!parts(x) && x >= lo && x <= hi; };
    if (fits(d)) return d;
    if (parts(d)) for (var y = +lo.slice(0, 4); y <= +hi.slice(0, 4); y++) if (fits(y + d.slice(4))) return y + d.slice(4);
    return iso(addDays(Math.max(1, Math.round(C.limits.maxDaysAhead / 2))));
  };
  /* 1250, 1.250, 1,250 and 1 250 are the same quantity. 2.5 is not a quantity. */
  var quantity = function () {
    var s = form.quantity.value.trim();
    if (/^\d{1,3}([.,\s]\d{3})+$/.test(s)) s = s.replace(/\D/g, '');
    if (!/^\d+$/.test(s)) return null;
    var n = parseInt(s, 10);
    return n >= C.limits.minQuantity && n <= C.limits.maxQuantity ? n : null;
  };

  /* ---------- Reading and checking the form ---------- */
  var read = function () {
    var r = form.querySelector('input[name=drawing]:checked');
    return { material: form.material.value, thickness: form.thickness.value, quantity: quantity(), date: form.date.value, destination: form.destination.value, drawing: r ? r.value : '', finish: form.finish.value, first: form.first.checked, cert: form.cert.checked };
  };
  var problem = function (name) {
    var v = read();
    if (name === 'quantity') return v.quantity !== null ? null : form.quantity.value.trim() ? 'e_quantityBad' : 'e_quantity';
    if (name === 'date') {
      if (!v.date) return form.date.validity && form.date.validity.badInput ? 'e_dateBad' : 'e_date';
      return !parts(v.date) ? 'e_dateBad' : v.date < minDate() ? 'e_datePast' : v.date > maxDate() ? 'e_dateFar' : null;
    }
    return v[name] ? null : 'e_' + name;
  };
  var valid = function () { return REQUIRED.every(function (n) { return !problem(n); }); };
  var errorText = function (key) {
    return fill(t(key), { min: num(C.limits.minQuantity), max: key === 'e_dateFar' ? longDate(maxDate()) + (lang === 'en' ? '.' : '') : num(C.limits.maxQuantity) });
  };

  /* ---------- The part itself: four holes, one per detail ---------- */
  var plates = [];
  var buildPlate = function (box, bends) {
    var plate = el('div', 'plate'), fold = el('div', 'fold'), discs = {};
    plate.setAttribute('aria-hidden', 'true');
    if (!bends) fold.appendChild(el('i', 'whole'));
    ['l', 'r'].forEach(function (side, s) {
      var half = el('div', 'half ' + side);
      /* Sheet thickness: thin copies of the outline stacked behind the photo and mitred at the bend. */
      for (var k = bends ? 16 : 0; k > 0; k--) {
        var depth = 2.4 * k / 16, layer = el('i', 'layer');
        layer.style[s ? 'left' : 'right'] = -depth + 'cqw'; layer.style.transform = 'translateZ(' + -depth + 'cqw)'; half.appendChild(layer);
      }
      if (bends) half.appendChild(el('i', 'face'));
      HOLES.slice(s * 2, s * 2 + 2).forEach(function (h) { var d = el('span', 'disc d-' + h); d.appendChild(icon('s-check')); d.appendChild(el('b', '', '?')); half.appendChild(d); discs[h] = d; });
      fold.appendChild(half);
    });
    plate.appendChild(fold); box.appendChild(plate);
    var list = el('ol', 'marks'), items = {};
    HOLES.forEach(function (h) { var li = el('li', 'k-' + h), a = el('span'), b = el('b'); li.appendChild(a); li.appendChild(b); list.appendChild(li); items[h] = [li, a, b]; });
    box.appendChild(list);
    plates.push({ box: box, plate: plate, discs: discs, items: items });
  };
  var paintPlates = function () {
    var v = read();
    plates.forEach(function (p) {
      HOLES.forEach(function (h) {
        var ok = !problem(h), ask = ok && v[h] === 'help';
        p.discs[h].classList.toggle('on', ok); p.discs[h].classList.toggle('ask', ask);
        p.items[h][0].classList.toggle('on', ok);
        p.items[h][1].textContent = t(h === 'thickness' ? 'thicknessShort' : h === 'date' ? 'dateShort' : h);
        p.items[h][2].textContent = !ok ? '' : ask ? t('helpShort') : h === 'material' ? t(v.material) : h === 'thickness' ? thick(v.thickness) : h === 'quantity' ? num(v.quantity) + ' ' + t('pcs') : shortDate(v.date);
      });
    });
  };
  /* 1 komad, 21 komad, 250 komada; 1 piece, 250 pieces. */
  var pieces = function (n) { return num(n) + ' ' + (lang === 'bs' ? (n % 10 === 1 && n % 100 !== 11 ? 'komad' : 'komada') : (n === 1 ? 'piece' : 'pieces')); };
  var thick = function (x, l) { return x.replace('.', (l || lang) === 'bs' ? ',' : '.') + ' mm'; };

  /* ---------- Painting ---------- */
  var paintLive = function () {
    var v = read();
    $('[data-live=material]').textContent = v.material ? (v.material === 'help' ? t('helpShort') : t(v.material)) : t('tbOpen');
    $('[data-live=thickness]').textContent = v.thickness ? (v.thickness === 'help' ? t('helpShort') : thick(v.thickness)) : t('tbOpen');
    $('[data-live=quantity]').textContent = v.quantity !== null ? num(v.quantity) + ' ' + t('pcs') : t('tbOpen');
    $('[data-live=material]').classList.toggle('set', !!v.material);
    $('[data-live=thickness]').classList.toggle('set', !!v.thickness);
    $('[data-live=quantity]').classList.toggle('set', v.quantity !== null);
  };
  var paintMessages = function () {
    var v = read(), missing = [], wrong = [];
    REQUIRED.forEach(function (n) {
      var key = problem(n), show = !!key && !!state.shown[n], box = form.querySelector('[data-field=' + n + ']'), msg = $('#m-' + n);
      box.classList.toggle('bad', show);
      $$('select,input', box).forEach(function (c) { if (show) c.setAttribute('aria-invalid', 'true'); else c.removeAttribute('aria-invalid'); });
      put(msg, show ? errorText(key) : n === 'date' && !key ? longDate(v.date) : n === 'drawing' ? t(v.drawing === 'no' ? 'drawHintNo' : 'drawHint') : '');
      if (key) (key === 'e_' + n ? missing : wrong).push(t('n_' + n));
    });
    var four = HOLES.every(function (n) { return !problem(n); }), noDest = !!problem('destination'), noDraw = !!problem('drawing');
    put($('#left'), state.tried || !four || !(noDest || noDraw) ? '' : noDest && noDraw ? t('leftTwo') : fill(t('leftOne'), { what: t(noDest ? 'leftDest' : 'leftDraw') }));
    put($('#missing'), !state.tried ? '' : [missing.length ? t('missing') + missing.join(', ') + '.' : '', wrong.length ? t('fix') + wrong.join(', ') + '.' : ''].filter(Boolean).join(' '));
  };
  /* A known tag in the link wins over the sample. Without a tag the fair is only an example, and an unknown tag is never shown as a fair. */
  var channel = function () {
    var raw = params.get('src'), known = function (k) { return Object.prototype.hasOwnProperty.call(C.sources, k) ? C.sources[k][lang] : null; };
    if (raw !== null && raw !== '') {
      if (!/^[A-Za-z0-9_-]{1,32}$/.test(raw)) return { text: t('chBad'), open: true };
      return known(raw.toLowerCase()) ? { text: known(raw.toLowerCase()), note: t('chTag') + raw.toLowerCase() } : { text: t('chUnknown') + raw, open: true };
    }
    if (state.sampled && known(C.sample.source)) return { text: known(C.sample.source) + t('chExample') };
    return { text: t('chNone') };
  };
  var paintSales = function () {
    if (!valid()) { ['digest', 'rows', 'next', 'open', 'open-count', 'r1', 'r2'].forEach(function (id) { $('#' + id).textContent = ''; }); return; }
    var v = read(), ch = channel(), matHelp = v.material === 'help', thHelp = v.thickness === 'help', far = v.destination === 'other';
    var mat = matHelp ? '' : t(v.material).toLowerCase(), size = thHelp ? '' : thick(v.thickness);
    /* One line for the whole request. What is still open is said in words and coloured like every other open item. */
    var line = [['DA-250'], [pieces(v.quantity)]].concat(
      matHelp && thHelp ? [[t('dBoth'), 1]] : matHelp ? [[t('dMat'), 1], [size]] : thHelp ? [[mat], [t('dThick'), 1]] : [[mat + ' ' + size]],
      far ? [[t('dDest'), 1]] : [[t(v.destination).split(',')[0]]],
      [[lang === 'bs' ? 'do ' + longDate(v.date) : 'by ' + longDate(v.date) + '.']]);
    var digest = $('#digest'); digest.textContent = '';
    line.forEach(function (x, i) { var bit = el('span', x[1] ? 'o' : ''); if (i) bit.appendChild(el('i', '', ' · ')); bit.appendChild(doc.createTextNode(tie(x[0]))); digest.appendChild(bit); });

    var extra = [v.first ? t('firstRow') : '', v.cert ? t('certRow') : ''].filter(Boolean).join(', ');
    var rows = [
      ['rPart', t('product') + ' DA-250'],
      ['quantity', tie(num(v.quantity) + ' ' + t('pcs'))],
      ['material', matHelp ? t('helpRow') : t(v.material), matHelp],
      ['thickness', thHelp ? t('helpRow') : tie(thick(v.thickness)), thHelp],
      ['rFinish', !v.finish ? t('notStated') : v.finish === 'help' ? t('helpRow') : t(v.finish), !v.finish || v.finish === 'help'],
      ['destination', far ? t('destOther') : t(v.destination), far],
      ['dateLabel', tie(longDate(v.date))],
      ['drawing', v.drawing === 'yes' ? t('drawHas') : t('drawHasNot'), true],
      ['rPrice', t('priceOpen'), true],
      ['rChannel', ch.text, ch.open, ch.note],
      ['rBuyer', 'Beispiel Maschinenbau GmbH', false, 'einkauf@beispiel.example']
    ];
    if (extra) rows.splice(5, 0, ['rExtra', extra.charAt(0).toUpperCase() + extra.slice(1)]);
    var dl = $('#rows'); dl.textContent = '';
    rows.forEach(function (r) {
      var d = el('div', r[2] ? 'is-open' : ''), dd = el('dd', '', r[1]);
      d.appendChild(el('dt', '', t(r[0]))); if (r[3]) dd.appendChild(el('small', '', r[3])); if (r[2]) dd.appendChild(el('em', '', t('openWord')));
      d.appendChild(dd); dl.appendChild(d);
    });

    var ask = [matHelp ? t('wMat') : '', thHelp ? t('wThick') : ''].filter(Boolean).join(t('and'));
    $('#next').textContent = (ask ? fill(t('nextHelp'), { what: ask }) + ' ' : '') + t(v.drawing === 'yes' ? 'nextYes' : 'nextNo');

    var open = [t(v.drawing === 'yes' ? 'oDrawYes' : 'oDrawNo')];
    open.push(matHelp ? t('oMatHelp') : t({ steel: 'oSteel', stainless: 'oStainless', alu: 'oAlu' }[v.material]));
    if (thHelp) open.push(t('oThickHelp'));
    if (!v.finish) open.push(t('oFinish')); else if (v.finish === 'help') open.push(t('oFinishHelp'));
    if (far) open.push(t('oDest'));
    open.push(t('oGeo'));
    var ul = $('#open'); ul.textContent = '';
    open.forEach(function (o) { ul.appendChild(el('li', '', o)); });
    $('#open-count').textContent = open.length;

    /* The two replies stay in English in both languages, because the buyer reads them. */
    var E = T.en, spec = [matHelp ? '' : E[v.material].toLowerCase(), thHelp ? '' : tie(thick(v.thickness, 'en'))].filter(Boolean).join(', ');
    var help = [matHelp ? E.wMat : '', thHelp ? E.wThick : '', v.finish === 'help' ? 'finish' : ''].filter(Boolean).join(', ').replace(/, (?!.*, )/, E.and);
    letter($('#r1'), 'Your request, mounting bracket DA-250', [
      'Hello,',
      'Thank you for your request for ' + num(v.quantity, 'en') + (v.quantity === 1 ? ' mounting bracket' : ' mounting brackets') + ' DA-250' + (spec ? ' (' + spec + ')' : '') + (far ? '' : ' for ' + E[v.destination]) + ', with delivery requested by ' + tie(longDate(v.date, 'en')) + '.',
      (help.length ? 'You asked for advice on the ' + help + '. We will come back to you about that. ' : '') + (far ? 'Please tell us the destination when you know it. ' : '') + 'Our technical sales team is reviewing your request. We confirm the specification, price and delivery date only after we have reviewed ' + (v.drawing === 'yes' ? 'your' : 'a') + ' drawing.'
    ]);
    letter($('#r2'), v.drawing === 'yes' ? 'Your drawing for DA-250' : 'A drawing or sketch for DA-250', v.drawing === 'yes' ? [
      'Hello,',
      'You told us that you have a drawing. Please do not send it by ordinary email. Tell us which secure channel you prefer, or we can suggest one.',
      'Once we have agreed the channel and received the drawing, we will check the hole positions, bend radius and tolerances and come back to you with a quotation or questions.'
    ] : [
      'Hello,',
      'You told us that you do not have a drawing yet. A sketch with the main dimensions is enough to start. Please do not send it by ordinary email. We will first agree a secure channel with you.',
      'It would also help to know what the bracket will hold and how it will be mounted.'
    ]);
  };
  var letter = function (box, subject, lines) {
    box.textContent = '';
    box.appendChild(el('p', 'subject', 'Subject: ' + subject));
    lines.concat(['Kind regards,']).forEach(function (l) { box.appendChild(el('p', '', l)); });
    var last = box.lastChild; last.appendChild(doc.createElement('br')); last.appendChild(doc.createTextNode('Technical sales, ' + C.supplierInLetters));
  };

  var paint = function () { paintPlates(); paintLive(); paintMessages(); paintSales(); };
  var translate = function () {
    root.lang = lang; doc.title = t('title');
    $$('[data-i]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i')); });
    $$('[data-ia]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-ia'))); });
    $$('[data-ialt]').forEach(function (n) { n.alt = t(n.getAttribute('data-ialt')); });
    $$('[data-supplier]').forEach(function (n) { n.textContent = C.supplier[lang]; });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    if (quantity() !== null) form.quantity.value = num(quantity());
    zoomLabel(); paint();
  };
  var say = function (m) { var s = $('#say'); s.textContent = ''; setTimeout(function () { s.textContent = m; }, 60); };

  /* ---------- Moving between the three views ---------- */
  var stop = function () { state.timers.forEach(clearTimeout); state.timers = []; form.classList.remove('fill'); };
  /* The second tap of a double tap must not press whatever the next screen puts under the finger. */
  var tap = { x: 0, y: 0 }, moved = { x: 0, y: 0, at: -1e9 };
  doc.addEventListener('click', function (e) {
    if (e.detail && performance.now() - moved.at < 500 && Math.abs(e.clientX - moved.x) + Math.abs(e.clientY - moved.y) < 48) { e.preventDefault(); e.stopPropagation(); return; }
    tap = { x: e.clientX, y: e.clientY };
  }, true);
  var bend = function () {
    var p = $('#strip-sales .plate'); p.classList.remove('bent', 'press');
    if (calm()) { p.classList.add('bent'); return; }
    void p.offsetWidth;
    state.timers.push(setTimeout(function () { p.classList.add('bent', 'press'); }, 260));
  };
  var show = function (view, opts) {
    opts = opts || {}; stop();
    if (view === 'sales' && !valid()) view = 'request';
    if (view === 'profile' && state.view !== 'profile') state.from = state.view;
    if (view !== state.view && opts.push !== false) moved = { x: tap.x, y: tap.y, at: performance.now() };
    state.view = view; doc.body.setAttribute('data-view', view); root.setAttribute('data-view', view);
    $$('.view').forEach(function (s) { s.hidden = s.id !== 'view-' + view; });
    var step = view === 'profile' ? state.from : view;
    $$('.steps button').forEach(function (b) { if (b.getAttribute('data-go') === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    form.date.min = minDate(); form.date.max = maxDate();
    paint();
    if (view === 'sales') bend();
    if (opts.push !== false) { try { history.pushState({ v: view }, ''); } catch (e) { /* some offline viewers block this */ } }
    if (opts.focus !== false) { window.scrollTo(0, 0); $('#h-' + view).focus({ preventScroll: true }); }
  };
  var submit = function () {
    stop(); state.tried = true; REQUIRED.forEach(function (n) { state.shown[n] = true; });
    var bad = REQUIRED.filter(problem);
    if (!bad.length) { show('sales'); return; }
    if (state.view !== 'request') show('request');
    paint();
    var first = form.querySelector('[data-field=' + bad[0] + ']'), c = $('select,input', first);
    c.focus({ preventScroll: true }); first.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
  };
  var go = function (view) { if (view === 'sales') submit(); else if (view !== state.view) show(view); };
  var clear = function () { form.reset(); state.sampled = false; state.tried = false; state.shown = {}; $('#more').open = false; };

  /* Always the same clean sample: everything is cleared first, optional requirements too. All fields are filled at once and only
     the discs drop in one after another, so there is never a half-filled sample and nothing can overwrite a later entry. */
  var sample = function () {
    stop(); clear(); state.sampled = true;
    var s = C.sample, r = form.querySelector('input[name=drawing][value=' + s.drawing + ']');
    form.material.value = s.material; form.thickness.value = s.thickness; form.quantity.value = num(s.quantity);
    form.date.value = sampleDate(); form.destination.value = s.destination; if (r) r.checked = true;
    if (!calm()) { form.classList.add('fill'); state.timers.push(setTimeout(function () { form.classList.remove('fill'); }, 900)); }
    paint(); say(t('saySample'));
  };

  /* ---------- Supplier profile, QR and PDF ---------- */
  var zoomed = false;
  var zoomLabel = function () { $('#zoom').textContent = t(zoomed ? 'zoomOut' : 'zoomIn'); };
  var paintQr = function () {
    var box = $('#a4-qr'), url = C.demoUrlApproved === true && window.QR ? window.QR.publicUrl(C.demoUrl) : null;
    if (!url) return;
    box.textContent = '';
    var svg = window.QR.svgElement(url, doc); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR code for ' + window.QR.shortUrl(url));
    var address = el('p', 'qr-url');                     /* a long address may only break after a slash, never inside a word */
    window.QR.shortUrl(url).match(/[^\/]+\/?/g).forEach(function (bit) { address.appendChild(el('span', '', bit)); });
    box.appendChild(svg); box.appendChild(address);
  };
  var wirePdf = function () {
    var a = $('#pdf'), made = null;
    /* The ready-made PDF carries the default name and no QR. With other settings the page itself is printed, so the two never disagree. */
    if (C.supplierInLetters !== 'Your company name' || $('#a4-qr svg')) {
      var b = $('#print'), s = doc.createElement('span'); s.setAttribute('data-i', 'printPdf'); s.textContent = t('printPdf');
      b.removeAttribute('data-i'); b.className = 'part'; b.textContent = ''; b.appendChild(s); a.parentNode.removeChild(a); return;
    }
    if (!window.DEMO_PDF) {                             /* only the single-file version carries the PDF inside */
      if (location.protocol === 'file:') a.target = '_blank';   /* browsers open it instead of saving it: keep the demo in its own tab */
      return;
    }
    a.addEventListener('click', function () {
      if (made) return;
      var raw = atob(window.DEMO_PDF), bytes = new Uint8Array(raw.length), i;
      for (i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      made = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.href = made;
    });
  };

  /* ---------- Events ---------- */
  doc.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-go')) go(b.getAttribute('data-go'));
    else if (b.hasAttribute('data-lang')) { lang = b.getAttribute('data-lang'); translate(); if (state.view === 'sales' && !valid()) submit(); }
    else if (b.hasAttribute('data-reset')) { stop(); clear(); show('product'); say(t('sayReset')); }
    else if (b.hasAttribute('data-copy')) copy(b);
  });
  var copy = function (b) {
    var box = $('#' + b.getAttribute('data-copy')), text = $$('p', box).map(function (p) { return p.innerText; }).join('\n\n').replace(/\u00a0/g, ' ');
    var done = function () { b.textContent = t('copied'); say(t('copied')); setTimeout(function () { b.textContent = t('copy'); }, 1600); };
    var old = function () {
      var r = doc.createRange(), s = getSelection(); r.selectNodeContents(box); s.removeAllRanges(); s.addRange(r);
      try { if (doc.execCommand('copy')) { s.removeAllRanges(); done(); } } catch (e) { /* text stays selected so it can be copied by hand */ }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, old); else old();
  };
  form.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
  form.addEventListener('input', function () { paint(); });
  form.addEventListener('change', function (e) {
    var n = e.target.name;
    if ((n === 'quantity' && form.quantity.value.trim()) || (n === 'date' && (form.date.value || (form.date.validity && form.date.validity.badInput)))) state.shown[n] = true;
    if (n === 'quantity' && quantity() !== null) form.quantity.value = num(quantity());
    paint();
  });
  /* A date such as 31 February leaves the field without a value and without a change event, so it is checked when the field is left. */
  form.date.addEventListener('blur', function () { if (form.date.validity && form.date.validity.badInput) { state.shown.date = true; paint(); } });
  $('#sample').addEventListener('click', function () { sample(); });
  $('#print').addEventListener('click', function () { window.print(); });
  $('#profile-back').addEventListener('click', function () { show(state.from); });
  $('#zoom').addEventListener('click', function () { zoomed = !zoomed; $('.a4-stage').classList.toggle('zoomed', zoomed); zoomLabel(); });
  window.addEventListener('popstate', function (e) { if (e.state && e.state.v) show(e.state.v, { push: false }); });
  var online = function () { $('#agency').hidden = navigator.onLine === false || !/^https:\/\/[^\s]+$/.test(C.agencyUrl || ''); };
  window.addEventListener('online', online); window.addEventListener('offline', online);

  /* ---------- Start ---------- */
  clear();
  form.date.min = minDate(); form.date.max = maxDate();
  $('#agency-link').href = C.agencyUrl;
  $$('[data-letter-name]').forEach(function (n) { n.textContent = C.supplierInLetters; });
  buildPlate($('#strip-cta')); buildPlate($('#strip-req')); buildPlate($('#strip-sales'), true);
  translate(); paintQr(); wirePdf(); online();
  try { history.replaceState({ v: 'product' }, ''); } catch (e) { /* see above */ }
  root.classList.add('ready');
}());
