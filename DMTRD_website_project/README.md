# DMTRD website project

## Project structure

- `index.html` — page structure and navigation.
- `css/styles.css` — all extracted styles.
- `js/app.js` — application logic, kept in original execution order.
- `data/roads.js` — initial road-register data, separate from application logic.
- `firebase/firestore.rules.template` — example owner-restricted Firestore rules; not yet connected to this app.

## Deploy

1. Upload the contents of this folder to your static hosting service (not the parent folder).
2. Keep the folder structure exactly as shown.
3. Open `index.html` through a web server/hosting service. Do not open it as a `file://` URL if you plan to use browser modules or Firebase later.
4. The current version still uses browser `localStorage` for its existing data and account workflow. Excel export retains the original SheetJS CDN dependency.

## Important security status

This is a code-organization split, not a secure Firebase migration. The supplied HTML currently has a browser-side account/login flow and local browser storage. A person who can download the public website files can inspect/copy the HTML, CSS, JavaScript and initial road data. Minification/obfuscation only makes reading harder; it does not protect secrets or prevent copying.

Before public production use:
- Replace the current browser-side account store/login with Firebase Authentication.
- Give the first Owner account creation authority only through a trusted server-side process (Firebase Admin SDK / Cloud Functions), never a public client-side "make me owner" option.
- Store role claims such as `role: "owner"` in Firebase custom claims, assigned only by the trusted admin process.
- Move roads, letters, test reports and backup metadata to Firestore/Cloud Storage.
- Enforce access in Firestore and Storage Security Rules. Never rely only on hiding buttons in JavaScript.
- Restrict backups, user creation, role changes, restore and deletion to the Owner role.
- Enable MFA for the Owner account, use a strong unique password, and keep recovery credentials private.
- Keep Firebase web config in the client only as project identifiers; never put service-account JSON, private keys, API secrets or admin credentials in website files.
- Enable Firebase App Check and configure allowed domains where applicable.
- Use GitHub with a private repository if you want to limit source access to collaborators. A public website's delivered frontend code cannot be made impossible to copy.

## Firebase rules template

`firebase/firestore.rules.template` is a starting point only. It expects Firebase Authentication tokens to contain a trusted custom claim `role == "owner"`. It will not secure the current localStorage-based login by itself. Review and test rules in the Firebase Emulator before deploying. Add matching Cloud Storage rules for uploaded PDFs and test reports.
