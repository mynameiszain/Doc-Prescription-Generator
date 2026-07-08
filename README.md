# Doc Ease

Standalone Expo (SDK 54) app. No backend, no database — medicines are hardcoded in `data/medicines.js`.

## Setup

```bash
cd doc-ease
npm install
npx expo install expo-print expo-sharing expo-file-system react-native-view-shot
```

Running `npx expo install` for these 4 packages (even though they're already in package.json)
makes Expo pick the exact versions compatible with SDK 54 — this avoids version-mismatch crashes.

## Run

```bash
npx expo start
```

Scan the QR with Expo Go on Android, or the Camera app on iPhone (Expo Go must be installed on both).

## How it works

1. **Select Medicines** — tap a medicine to check it, then set Before/After meal, Once/Twice/Thrice a day, and duration.
2. **Patient Details** — every field is optional. Blank fields just show blank on the letterhead.
3. **Preview** — renders live on the hardcoded "Ahmad Clinic" letterhead. You can go back to edit medicines or patient info.
4. **Share as PDF** or **Share as JPG** — generates the file, then opens the native Share Sheet. Pick WhatsApp there and choose the contact — this is the only reliable way to send a file to a specific WhatsApp contact (WhatsApp's own link scheme only supports pre-filled text, not attachments).

## Customizing the letterhead

The visual design (matching the uploaded image) lives in two places — keep them in sync if you change one:
- `components/LetterheadView.js` — on-screen preview + JPG capture (React Native styles)
- `components/buildLetterheadHTML.js` — PDF generation (HTML/CSS string)

## Editing the medicine list

Just edit the array in `data/medicines.js` — no database, no backend, redeploy the app to update it.
