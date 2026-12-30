/**
 * Lamsa Glow — SpaceSeller Orders webhook
 *
 * Onglet attendu : Orders
 * Colonnes, dans cet ordre :
 * date_order, full_name, phone, address, sku, qte, price, note, delivery_note
 *
 * date_order : YYYY-MM-DD HH:mm:ss, fuseau Africa/Casablanca
 * phone      : 06XXXXXXXX / 07XXXXXXXX
 * price      : montant COD en DH (MAD), sans symbole
 *
 * SETUP
 * 1) Ouvrir la feuille Orders et copier l'ID depuis l'URL.
 * 2) Coller l'ID dans SPREADSHEET_ID.
 * 3) Partager la feuille en édition avec :
 *    drop-spaceseller@drop-spaceseller.iam.gserviceaccount.com
 * 4) Déployer en application Web, accès : Tout le monde.
 * 5) Coller l'URL /exec dans GOOGLE_SHEETS_WEBHOOK_URL.
 * 6) Après chaque modification : Gérer les déploiements → Nouvelle version.
 */

var SPREADSHEET_ID = 'PASTE_YOUR_SPREADSHEET_ID_HERE';
var SHARED_SECRET = '';
var SHEET_NAME = 'Orders';

var HEADERS = [
  'date_order',
  'full_name',
  'phone',
  'address',
  'sku',
  'qte',
  'price',
  'note',
  'delivery_note'
];

function getSpreadsheet_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID.indexOf('PASTE_') === 0) {
    var active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
    throw new Error('Set SPREADSHEET_ID in the script.');
  }
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function ensureHeaders_(sh) {
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  var lastCol = Math.max(sh.getLastColumn(), HEADERS.length);
  if (lastCol > HEADERS.length) {
    sh.getRange(1, HEADERS.length + 1, 1, lastCol - HEADERS.length).clearContent();
  }
  sh.setFrozenRows(1);
}

function getSheet_() {
  var ss = getSpreadsheet_();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.getSheets()[0];
    if (sh && SHEET_NAME && sh.getName() !== SHEET_NAME) {
      sh.setName(SHEET_NAME);
    }
  }
  if (!sh) throw new Error('No sheet tab found');
  ensureHeaders_(sh);
  sh.getRange('A:A').setNumberFormat('@');
  sh.getRange('C:C').setNumberFormat('@');
  return sh;
}

function setupHeader() {
  ensureHeaders_(getSheet_());
}

function localMaPhone_(raw) {
  var d = String(raw || '').replace(/\D+/g, '');
  if (d.indexOf('00212') === 0) d = d.substring(2);
  if (d.indexOf('212') === 0) d = d.substring(3);
  else if (d.indexOf('0') === 0) d = d.substring(1);
  if (d.length === 9 && (d.charAt(0) === '6' || d.charAt(0) === '7')) {
    return '0' + d;
  }
  return String(raw || '');
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: 'no body' });
    }
    var body = JSON.parse(e.postData.contents);
    if (SHARED_SECRET && body.secret !== SHARED_SECRET) {
      return json_({ ok: false, error: 'unauthorized' });
    }

    var o = body.order || {};
    var row = body.row;
    if (!row || !row.length) {
      row = [
        o.date_order || '',
        o.full_name || '',
        o.phone || '',
        o.address || '',
        o.sku || '',
        o.qte != null ? o.qte : '',
        o.price != null ? o.price : '',
        o.note || '',
        o.delivery_note || ''
      ];
    }

    row[2] = localMaPhone_(row[2]);
    if (row[6] !== '' && row[6] != null) {
      row[6] = Number(row[6]);
    }
    if (row[5] !== '' && row[5] != null) {
      row[5] = Number(row[5]);
    }

    var sh = getSheet_();
    sh.appendRow(row);
    var last = sh.getLastRow();
    sh.getRange(last, 1).setNumberFormat('@').setValue(String(row[0] || ''));
    sh.getRange(last, 3).setNumberFormat('@').setValue(String(row[2] || ''));
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  try {
    var sh = getSheet_();
    return json_({
      ok: true,
      service: 'lamsa-glow-spaceseller',
      sheet: sh.getName(),
      spreadsheet: getSpreadsheet_().getName(),
      columns: HEADERS,
      currency: 'MAD',
      country: 'MA',
      timezone: 'Africa/Casablanca'
    });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
