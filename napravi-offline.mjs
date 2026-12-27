// Pravi jednu HTML datoteku za rad bez interneta iz foldera export-demo.
//
//   node napravi-offline.mjs                                   folder export-demo pored ove skripte
//   node napravi-offline.mjs putanja/do/export-demo            drugi folder
//   node napravi-offline.mjs putanja/do/export-demo ime.html   drugi folder i drugo ime datoteke
//
// Treba samo Node.js 18 ili noviji. Nema dodatnih paketa i ništa se ne preuzima s interneta.
// Izvorni folder se samo čita. Slike, fontovi, stilovi, skripte, PDF i licence ulaze u jednu datoteku.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.resolve(process.argv[2] || path.join(here, 'export-demo'));
const output = path.resolve(process.argv[3] || path.join(here, 'DigitalAdvero-Export-Offline-v2.html'));

const TYPES = { webp: 'image/webp', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2' };
const PDF = 'assets/DA-250-supplier-profile.pdf';

const stop = (message) => { console.error('Nije napravljeno: ' + message); process.exit(1); };
const file = (name) => {
  const full = path.join(source, name);
  if (!fs.existsSync(full)) stop('nedostaje ' + full);
  return fs.readFileSync(full);
};
const text = (name) => file(name).toString('utf8').replace(/^\ufeff/, '').replace(/\r\n/g, '\n');
const inline = (name) => 'data:' + TYPES[name.split('.').pop()] + ';base64,' + file(name).toString('base64');
const hash = (code) => "'sha256-" + crypto.createHash('sha256').update(code, 'utf8').digest('base64') + "'";

let page = text('index.html');
/* Svaka zamjena mora pogoditi tačno jedno mjesto. Ako se index.html promijeni, skripta stane i kaže gdje. */
const swap = (from, to) => {
  const hits = typeof from === 'string' ? page.split(from).length - 1 : (page.match(new RegExp(from.source, from.flags + 'g')) || []).length;
  if (hits !== 1) stop('očekivano jedno mjesto, nađeno ' + hits + ': ' + from);
  page = page.replace(from, () => to);
};

/* ---------- 1. Stilovi: fontovi i slike idu u sam CSS ---------- */
const style = '\n' + text('assets/demo.css').replace(/url\((fonts|img)\/([^)]+)\)/g, (all, folder, name) => 'url(' + inline('assets/' + folder + '/' + name) + ')') + '\n';
swap('<link rel="stylesheet" href="assets/demo.css">', '<style>' + style + '</style>');

/* ---------- 2. Postavke koje se mogu mijenjati u Notepadu ---------- */
const settings = new Function('window', text('assets/config.js') + ';return window.DEMO')({});
delete settings.limits;
const line = (value) => value && typeof value === 'object'
  ? JSON.stringify(value).replace(/":/g, '": ').replace(/,"/g, ', "').replace(/^{/, '{ ').replace(/}$/, ' }')
  : JSON.stringify(value);
const block = `<!-- POSTAVKE PRIKAZA. Otvorite ovu datoteku u Notepadu, promijenite samo tekst između navodnika i sačuvajte.
     supplier: ime fabrike na stranici, na bosanskom i engleskom
     supplierInLetters: ime fabrike u pismima i na profilu dobavljača
     demoUrl i demoUrlApproved: adresa za QR kod na profilu; true tek kada je adresa javna i odobrena
     sample: podaci za dugme Popuni primjer, datum je godina-mjesec-dan
     Ako se ovdje nešto pokvari, prikaz radi s početnim postavkama. Ostatak datoteke ne mijenjajte. -->
<script type="application/json" id="postavke">
{
${Object.entries(settings).map(([name, value]) => '  "' + name + '": ' + line(value)).join(',\n')}
}
</script>
`;
JSON.parse(block.slice(block.indexOf('{\n'), block.lastIndexOf('</script>')));
swap('<link rel="icon"', block + '<link rel="icon"');

/* ---------- 3. Skripte i PDF ---------- */
const readSettings = '(function(){try{var s=JSON.parse(document.getElementById(\'postavke\').textContent);for(var k in s)window.DEMO[k]=s[k]}catch(e){/* neispravne postavke: ostaju početne */}}());';
const code = '\n' + [
  text('assets/config.js'), readSettings, 'window.DEMO_PDF="' + file(PDF).toString('base64') + '";', text('assets/qr.js'), text('assets/demo.js')
].join('\n') + '\n';
if (/<\/script/i.test(code)) stop('u skriptama se nalazi završna oznaka script');
swap(/<script src="assets\/config\.js" defer><\/script>\n<script src="assets\/qr\.js" defer><\/script>\n<script src="assets\/demo\.js" defer><\/script>\n/, '');
swap('href="' + PDF + '"', 'href="#"');

/* ---------- 4. Slike, i dijelovi koji imaju smisla samo na internetu ---------- */
swap(/<!--share-->[\s\S]*?<!--\/share-->\n/, '');
swap(/<link rel="apple-touch-icon"[^>]*>\n/, '');
page = page.replace(/<link rel="preload"[^>]*>\n/g, '');
swap('assets/img/icon.svg', inline('assets/img/icon.svg'));
page = page.replace(/ srcset="[^"]*"( sizes="[^"]*")?/g, '')
  .replace(/src="(assets\/img\/[^"]+)"/g, (all, name) => 'src="' + inline(name.replace('nosac-900', 'nosac-1800')) + '"');

/* ---------- 5. Licence ---------- */
const licences = text('assets/IZVORI-I-LICENCE.txt').trim();
if (/--!?>/.test(licences)) stop('tekst licenci sadrži oznaku kraja HTML komentara');
swap('</body>', '<script>' + code + '</script>\n<!--\n' + licences + '\n-->\n</body>');

/* ---------- 6. Pravila sigurnosti: rade samo ova jedna skripta i ovaj jedan stil ---------- */
swap(/<meta http-equiv="Content-Security-Policy" content="[^"]*">/, '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src ' + hash(code) + '; style-src ' + hash(style) + "; img-src data:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'\">");

if (/(src|href)="assets\//.test(page) || /url\((fonts|img)\//.test(page)) stop('ostala je veza na vanjsku datoteku');
fs.writeFileSync(output, page);

const links = [...new Set((page.replace(/base64,[A-Za-z0-9+/=]+/g, '').replace(/<!--[\s\S]*?-->/g, '').match(/https?:\/\/[^\s"'<>)]+/g) || []))].filter((u) => !u.startsWith('http://www.w3.org/'));
console.log('Napravljeno: ' + output);
console.log('Veličina: ' + (fs.statSync(output).size / 1024 / 1024).toFixed(2) + ' MB');
console.log('Adrese u datoteci (otvaraju se samo na klik): ' + links.join(', '));
