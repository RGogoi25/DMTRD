/**
 * DMTRD public road complaint receiver.
 * Deploy as a Web app: Execute as Me; access Anyone (subject to office policy).
 * The first valid report creates the destination spreadsheet and photo folder.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (!e || !e.postData || !e.postData.contents) {
      return json_({ok:false, error:'Empty request'});
    }
    var d = JSON.parse(e.postData.contents);
    var required = ['id','subdivision','issue','road','details'];
    required.forEach(function(k) {
      if (!String(d[k] || '').trim()) throw new Error('Missing required field: ' + k);
    });

    var props = PropertiesService.getScriptProperties();
    var sheetId = props.getProperty('DMTRD_COMPLAINT_SHEET_ID');
    var ss;
    if (sheetId) {
      ss = SpreadsheetApp.openById(sheetId);
    } else {
      ss = SpreadsheetApp.create('DMTRD Road Complaints');
      sheetId = ss.getId();
      props.setProperty('DMTRD_COMPLAINT_SHEET_ID', sheetId);
      var sh = ss.getSheets()[0];
      sh.setName('Road Complaints');
      sh.appendRow(['Received At','Reference No.','Subdivision','Problem','Road / Landmark',
        'Description','Map URL','Name','Phone / Email','Photo URL']);
      sh.setFrozenRows(1);
    }

    var photoUrl = '';
    if (d.photo && String(d.photo).indexOf('data:image/jpeg;base64,') === 0 && d.photo.length < 4000000) {
      var folderId = props.getProperty('DMTRD_COMPLAINT_PHOTO_FOLDER_ID');
      var folder = folderId ? DriveApp.getFolderById(folderId) : DriveApp.createFolder('DMTRD Road Complaint Photos');
      if (!folderId) props.setProperty('DMTRD_COMPLAINT_PHOTO_FOLDER_ID', folder.getId());
      var bytes = Utilities.base64Decode(d.photo.split(',')[1]);
      var blob = Utilities.newBlob(bytes, 'image/jpeg', String(d.id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60) + '.jpg');
      photoUrl = folder.createFile(blob).getUrl();
    }

    var clean = function(v, max) {
      var value = String(v == null ? '' : v).slice(0, max || 1500);
      // Prevent user-entered values from being interpreted as spreadsheet formulas.
      return /^[=+@\-]/.test(value) ? "'" + value : value;
    };
    ss.getSheetByName('Road Complaints').appendRow([
      new Date(), clean(d.id, 80), clean(d.subdivision, 40), clean(d.issue, 120),
      clean(d.road, 200), clean(d.details, 1500), clean(d.map, 500),
      clean(d.name, 80), clean(d.contact, 80), photoUrl
    ]);
    return json_({ok:true, ref:String(d.id)});
  } catch (err) {
    return json_({ok:false, error:String(err && err.message || err)});
  } finally {
    try { lock.releaseLock(); } catch (ignored) {}
  }
}

function doGet() {
  return json_({ok:true, service:'DMTRD Road Complaint Receiver', status:'ready'});
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
