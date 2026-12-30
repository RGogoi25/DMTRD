# DMTRD: free (Spark plan) setup

Do not click "Upgrade" or link a billing account.

## 1. Publish (on your computer)
Copy everything in this folder into your cloned `Documents\DMTRD` folder.
Remove the old `public/data` folder, and any old `index.html`, `report-road.html`, `css`, `js`, `data` and `firebase`
from the top level (they now live inside `public`). Then in Command Prompt:

    cd %USERPROFILE%\Documents\DMTRD
    npm install -g firebase-tools
    firebase login
    firebase use --add
    firebase deploy

(`npm` needs Node.js, the LTS version from nodejs.org.) Choose your DMTRD project
when asked. You do not need `firebase init`.
The website address is shown at the end: https://YOUR-PROJECT-ID.web.app
`firebase deploy` also publishes `firestore.rules`, replacing the rules in the console.

## 2. Sign in
Use the Owner email and password you created in Firebase Authentication.

## 3. Add a staff member
1. Firebase Console > Authentication > Users > Add user (email and temporary password).
2. In Google Cloud Shell, open your setup folder:

       cd ~/dmtrd-owner-setup
       export GOOGLE_CLOUD_PROJECT="$(gcloud config get-value project)"

3. Upload `admin/set-role.js` (Cloud Shell menu > Upload), then move it here:

       mv ~/set-role.js .
       node set-role.js officer@example.com EE "Officer Name"

Roles: JE, AE, AEE, SA, EE. To deactivate: `node set-role.js officer@example.com remove`
The officer can use "Forgot password?" to choose their own password.

Also, in Authentication > Settings > User actions, untick "Enable create (sign-up)"
if your console shows it. A self-made account has no role, so the site refuses it.

## 4. Load the road list (once)
Sign in as Owner, open Road Asset Register, click "Import backup" and pick
`DMTRD_roads_import.json`. Do NOT put that file in this folder or on GitHub.
If you edited roads in your old copy, import a backup exported from that copy instead.

## What is NOT done yet
- Letters, attachments, test reports and extension requests are still saved in each
  browser. Staff on different computers do not see each other's copies.
- All staff roles can edit roads. Only Owner and EE can delete them.
- If two people edit the same road at the same time, the last save wins.
- No MFA on the website login. Turn on 2-Step Verification for your Google account.
- AI Letter Writer: unchanged, it still asks for an API key. Leave it unused.

## Moving other records from your old copy
In the old copy click Backup > Download backup. On the new website sign in as Owner,
then Backup > Restore from file. This also replaces the road list with the backup's.
