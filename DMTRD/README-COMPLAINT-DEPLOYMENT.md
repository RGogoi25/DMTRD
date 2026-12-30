# Public Road Complaint Reporting — deployment

The DMTRD homepage already links to `report-road.html`. Keep this file in the repository root so the link works on GitHub Pages (or the same static-host root).

## 1. Deploy the Google Apps Script receiver

1. Sign in to the Google account that should own the complaint records.
2. Open https://script.google.com/ and create a new project.
3. Copy the complete contents of `apps-script/complaint-receiver.gs` into `Code.gs` and save.
4. Select **Deploy → New deployment → Web app**.
5. Set **Execute as** to **Me**. Set access to **Anyone** (or the broadest access permitted by your organization's Google Workspace policy).
6. Deploy, authorize the requested Google permissions, and copy the Web app URL ending in `/exec`.

The first accepted complaint automatically creates a Google Sheet named **DMTRD Road Complaints**. The spreadsheet ID is stored in Apps Script project properties. Uploaded photos are stored in a Drive folder named **DMTRD Road Complaint Photos**; their links are written to the sheet.

## 2. Connect the reporting page

Open `report-road.html` and find the **OFFICE SETTINGS** section near the bottom. Replace the placeholder with the deployed URL:

```js
var ENDPOINT='https://script.google.com/macros/s/DEPLOYMENT_ID/exec';
```

Do not paste the URL into `complaint-receiver.gs`. The URL belongs in `report-road.html` only. Save and commit the file to GitHub.

## 3. Test before public use

Open the hosted `report-road.html` page on HTTPS and submit a test report. Check the Google Sheet for the reference number and details, and check the Drive photo folder if a photo was attached. Test location permission on a phone as well. The page needs HTTPS for browser camera and geolocation access.

## Notes

- The complaint page is public and does not require DMTRD staff login.
- The browser asks the visitor to grant location/camera permissions; location is optional.
- Keep the Apps Script deployment URL private from public issue trackers if your office policy requires it. Anyone who can access the public form can submit complaints, so monitor the sheet and Drive folder.
- If you change the Apps Script code after deployment, create a new version from **Deploy → Manage deployments → Edit → New version**.
