# Ravindu & Nirasha Wedding Invitation

All wedding details (names, parents, date, church, reception, RSVP phone numbers) live in
`src/weddingConfig.ts` — edit them there and every section updates.

## Personalised links — `/admin`

Open `https://<your-domain>/admin`, pick a prefix, type the guest name, click **Generate Link**,
then **Copy Link Only** or **Copy Full Message** (WhatsApp-ready).

Links look like `https://<your-domain>/Sanjaya?p=mr`. The `?p=` part carries the prefix
(Mr., Mrs., Miss, Mr. & Mrs., Family); "Dear" links have no `?p`.

## Google Sheets (RSVP + Wishes)

Spreadsheet: `1V-TkAY4L25bMDofQIjshcUwAtg4zMmQC6LRo5HJ6A4g`

1. Open the spreadsheet → **Extensions → Apps Script**.
2. Replace everything in `Code.gs` with the contents of `google-apps-script/code.ts`. Save.
3. Select the `setup` function → **Run** → allow the permissions. The `RSVP` and `Wishes` tabs are created with headers.
4. **Deploy → New deployment → Web app** — Execute as: *Me*, Who has access: *Anyone*.
5. The `/exec` URL is hard-coded in `src/googleSheets.ts`. If you ever create a *new* deployment, paste its URL there and push.

If you change the script later, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.
