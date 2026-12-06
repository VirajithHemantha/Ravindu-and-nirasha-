// Sends form data to the Google Apps Script web app (google-apps-script/code.ts),
// which writes it into the "RSVP" and "Wishes" tabs of the wedding spreadsheet.

export type SheetName = 'rsvp' | 'wish';
type SheetPayload = Record<string, string | number>;

// Apps Script web app deployment (google-apps-script/code.ts) for this wedding's spreadsheet.
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwbjOssHNRcTkcHxxSuITeW4wrIBtDuVfGTmwXIOO7Cx-gKIEUaKdsnU5KQ9fyPV3fGUQ/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing GOOGLE_SCRIPT_URL');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify(payload));

  // Apps Script web apps don't send CORS headers, so the request goes out as
  // "no-cors": it still reaches the script, but the response can't be read.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
    body: body.toString(),
  });
}
