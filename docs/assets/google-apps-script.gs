/**
 * Lamsa Glow — SpaceSeller Orders webhook
 *
 * Onglet attendu : Orders
 * Colonnes, dans cet ordre :
 * date_order, full_name, phone, address, sku, qte, price, note, delivery_note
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

function getSheet_() {
  var ss = getSpreadsheet_();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (!sh) throw new Error('No sheet tab found');
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function setupHeader() {
  var sh = getSheet_();
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sh.setFrozenRows(1);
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

    getSheet_().appendRow(row);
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
      columns: HEADERS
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
