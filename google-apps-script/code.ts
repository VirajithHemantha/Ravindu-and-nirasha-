// @ts-nocheck
/**
 * Ravindu & Nirasha – Wedding RSVP + Wishes → Google Sheets
 *
 * Paste this whole file into the Apps Script editor (Code.gs) and deploy it as a Web App.
 * It is written as plain JavaScript so it runs unchanged in Apps Script.
 *
 * The first time a submission arrives (or when you run `setup` once by hand), the script
 * creates two tabs with formatted header rows:
 *   • RSVP   – Timestamp | Full Name | Attendance | Guests | Dietary Notes | Invited As | Invite Link | Submitted At (ISO)
 *   • Wishes – Timestamp | Name | Wish | Invited As | Submitted At (ISO)
 *
 * The website sends:  POST  sheet=rsvp|wish  payload=<JSON>   (application/x-www-form-urlencoded)
 */

const SPREADSHEET_ID = '1V-TkAY4L25bMDofQIjshcUwAtg4zMmQC6LRo5HJ6A4g';
const TIME_ZONE = 'Asia/Colombo';
const MAX_FIELD_LENGTH = 1000;

/**
 * One entry per form. `key` is what the website sends as `sheet`.
 * Each column says which payload field fills it.
 */
const SHEETS = {
  rsvp: {
    title: 'RSVP',
    headerColor: '#8F9779',
    columns: [
      { header: 'Timestamp', width: 170, value: function () { return nowText(); } },
      { header: 'Full Name', width: 220, field: 'fullName' },
      { header: 'Attendance', width: 160, field: 'attendance' },
      { header: 'Guests', width: 80, field: 'guests', type: 'number' },
      { header: 'Dietary Notes', width: 280, field: 'dietaryNotes', wrap: true },
      { header: 'Invited As', width: 200, field: 'invitedAs' },
      { header: 'Invite Link', width: 260, field: 'inviteLink' },
      { header: 'Submitted At (ISO)', width: 200, field: 'submittedAt' },
    ],
  },
  wish: {
    title: 'Wishes',
    headerColor: '#6B7258',
    columns: [
      { header: 'Timestamp', width: 170, value: function () { return nowText(); } },
      { header: 'Name', width: 220, field: 'name' },
      { header: 'Wish', width: 420, field: 'message', wrap: true },
      { header: 'Invited As', width: 200, field: 'invitedAs' },
      { header: 'Submitted At (ISO)', width: 200, field: 'submittedAt' },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Web App entry points                                                */
/* ------------------------------------------------------------------ */

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const params = (e && e.parameter) || {};
    const sheetKey = String(params.sheet || '').toLowerCase().trim();
    const config = SHEETS[sheetKey];

    if (!config) {
      return jsonResponse({ ok: false, error: 'Invalid sheet. Use "rsvp" or "wish".' });
    }

    let payload;
    try {
      payload = JSON.parse(params.payload || '{}');
    } catch (parseError) {
      return jsonResponse({ ok: false, error: 'Payload is not valid JSON.' });
    }

    const validationError = validate(sheetKey, payload);
    if (validationError) {
      return jsonResponse({ ok: false, error: validationError });
    }

    // Serialize writes so simultaneous submissions never overwrite each other.
    lock.waitLock(20000);

    const sheet = getOrCreateSheet(config);
    const row = config.columns.map(function (col) {
      if (col.value) return col.value(payload);
      const raw = payload[col.field];
      if (col.type === 'number') {
        const n = Number(raw);
        return isFinite(n) ? n : '';
      }
      return sanitize(raw);
    });

    sheet.appendRow(row);

    return jsonResponse({ ok: true, sheet: config.title, row: sheet.getLastRow() });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignored) {}
  }
}

function doGet(e) {
  const action = String((e && e.parameter && e.parameter.action) || '').toLowerCase();

  if (action === 'health') {
    return jsonResponse({ ok: true, service: 'ravindu-nirasha-wedding', time: nowText() });
  }

  if (action === 'setup') {
    setup();
    return jsonResponse({ ok: true, message: 'RSVP and Wishes sheets are ready.' });
  }

  return jsonResponse({ ok: true, message: 'POST sheet=rsvp|wish with payload=<json>. GET ?action=health or ?action=setup.' });
}

/**
 * Run this once from the editor (select "setup" → Run) to create both tabs with
 * headers straight away. It is safe to run again: existing data is never touched.
 */
function setup() {
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet(SHEETS[key]);
  });
}

/* ------------------------------------------------------------------ */
/* Sheet helpers                                                       */
/* ------------------------------------------------------------------ */

function getOrCreateSheet(config) {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(config.title);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(config.title);
  }

  ensureHeaders(sheet, config);
  return sheet;
}

function ensureHeaders(sheet, config) {
  const headers = config.columns.map(function (c) { return c.header; });
  const width = headers.length;

  // Only write headers into an empty first row, so existing data is never overwritten.
  const firstRow = sheet.getLastRow() > 0
    ? sheet.getRange(1, 1, 1, Math.max(width, sheet.getLastColumn())).getValues()[0]
    : [];
  const firstRowEmpty = firstRow.every(function (v) { return v === '' || v === null; });

  if (sheet.getLastRow() === 0 || firstRowEmpty) {
    sheet.getRange(1, 1, 1, width).setValues([headers]);
    formatSheet(sheet, config);
  } else if (sheet.getFrozenRows() === 0) {
    // Headers exist (maybe typed by hand) but the sheet was never formatted.
    formatSheet(sheet, config);
  }
}

function formatSheet(sheet, config) {
  const width = config.columns.length;
  const headerRange = sheet.getRange(1, 1, 1, width);

  headerRange
    .setFontWeight('bold')
    .setFontColor('#FFFFFF')
    .setBackground(config.headerColor)
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle');

  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 34);

  config.columns.forEach(function (col, i) {
    if (col.width) sheet.setColumnWidth(i + 1, col.width);
    if (col.wrap && sheet.getMaxRows() > 1) sheet.getRange(2, i + 1, sheet.getMaxRows() - 1, 1).setWrap(true);
  });

  // Remove extra empty columns to keep the tab tidy.
  const maxCols = sheet.getMaxColumns();
  if (maxCols > width) {
    sheet.deleteColumns(width + 1, maxCols - width);
  }
}

/* ------------------------------------------------------------------ */
/* Validation & utilities                                              */
/* ------------------------------------------------------------------ */

function validate(sheetKey, payload) {
  if (!payload || typeof payload !== 'object') return 'Missing payload.';

  if (sheetKey === 'rsvp') {
    if (!sanitize(payload.fullName)) return 'Full name is required.';
  }

  if (sheetKey === 'wish') {
    if (!sanitize(payload.name)) return 'Name is required.';
    if (!sanitize(payload.message)) return 'Wish message is required.';
  }

  return '';
}

/**
 * Trim, cap the length, and neutralise spreadsheet formulas
 * (a value starting with = + - @ would otherwise run as a formula).
 */
function sanitize(value) {
  if (value === null || value === undefined) return '';
  let text = String(value).trim();
  if (text.length > MAX_FIELD_LENGTH) text = text.slice(0, MAX_FIELD_LENGTH);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}

function nowText() {
  return Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
