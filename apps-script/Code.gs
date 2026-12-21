/**
 * ESE – Course Structure & MSE Timetable submissions (DYP-ATU, Office of the CoE)
 *
 * Google Apps Script web app. Receives Word files from submit.html (no sign-in needed),
 * saves them in a Google Drive folder of the owner, logs each upload in a Google Sheet,
 * and refuses a second upload of the same file (programme + track + kind).
 * To reopen one upload, delete its row from the "Log" sheet.
 *
 * Deploy: Deploy > New deployment > Web app; Execute as: Me; Who has access: Anyone.
 */
var FOLDER_NAME = 'ESE Course Structure & MSE Submissions';
var MAX_BYTES = 15 * 1024 * 1024;
var PROGS = {
  s1: ['B. Tech CSE', 'B. Tech AIML', 'B. Tech DS', 'B. Tech Agri', 'B. Tech Food', 'B. Tech ENTC', 'B. Tech Mechanical',
    'B. Tech Civil', 'B. Tech Dairy Technology', 'B. Design', 'BCA', 'B.Sc. DS', 'MCA', 'M. Tech Food', 'M.Sc. Food',
    'M.Sc. Organic Chemistry', 'BBA', 'MBA', 'MBA-ABM', 'MBA-Pharma', 'BA LLB', 'LLB', 'M. Tech Civil', 'M. Tech ENTC',
    'M. Tech CSE', 'M. Tech AIML', 'M. Tech DS', 'M. Tech Agri', 'Integrated'],
  dsy: ['B. Tech CSE', 'B. Tech AIML', 'B. Tech DS', 'B. Tech Agri', 'B. Tech Food', 'B. Tech ENTC', 'B. Tech Mechanical',
    'B. Tech Civil', 'B. Tech Bioinformatics']
};
var TRACK_LABEL = { s1: 'First Year Sem I', dsy: 'Sem III' };
var KIND_LABEL = { cs: 'Course structure', mse: 'MSE timetable' };
var HEAD = ['Uploaded at', 'Track', 'Item', 'Department', 'Programme', 'Year', 'Semester', 'Exam Co-ordinator', 'Head of Department', 'File name', 'File link'];

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function folder_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('folder');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var f = DriveApp.createFolder(FOLDER_NAME); p.setProperty('folder', f.getId()); return f;
}
function sub_(parent, name) { var it = parent.getFoldersByName(name); return it.hasNext() ? it.next() : parent.createFolder(name); }
function sheet_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('sheet'), ss;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) {
    ss = SpreadsheetApp.create('ESE Submissions – Log');
    DriveApp.getFileById(ss.getId()).moveTo(folder_());
    p.setProperty('sheet', ss.getId());
  }
  var sh = ss.getSheetByName('Log') || ss.getSheets()[0];
  if (sh.getName() !== 'Log') sh.setName('Log');
  if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function rows_() {
  var sh = sheet_(), n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, HEAD.length).getValues().filter(function (r) { return r[1] && r[2] && r[4]; });
}
function key_(track, prog, kind) { return [track, prog, kind].join('|').toLowerCase(); }

/** Run once from the editor to create the folder and sheet and grant permissions. */
function setup() { sheet_(); Logger.log('Folder: ' + folder_().getUrl()); }

function doGet() {
  var entries = rows_().map(function (r) {
    return { at: new Date(r[0]).toISOString(), track: r[1], kind: r[2], dept: r[3], prog: r[4], year: r[5], sem: r[6], coord: r[7], head: r[8] };
  });
  return out_({ ok: true, entries: entries });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(30000); } catch (x) { return out_({ ok: false, error: 'Server busy. Please try again in a minute.' }); }
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var clean = function (v, n) { return String(v || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n || 120); };
    var track = clean(d.track, 10), prog = clean(d.prog), dept = clean(d.dept), coord = clean(d.coord), head = clean(d.head);
    var year = track === 'dsy' ? (prog === 'B. Tech Bioinformatics' ? 'Second Year' : 'Second Year (DSY)') : 'First Year', sem = track === 'dsy' ? 'Sem III' : 'Sem I';
    if (!PROGS[track] || PROGS[track].indexOf(prog) < 0) return out_({ ok: false, error: 'Unknown programme.' });
    if (!dept || !coord || !head) return out_({ ok: false, error: 'Department, Exam Co-ordinator and Head of Department are required.' });
    var files = (d.files || []).filter(function (f) { return f && KIND_LABEL[f.kind] && f.data; });
    if (!files.length) return out_({ ok: false, error: 'No file received.' });

    var sh = sheet_(), done = {};
    rows_().forEach(function (r) { done[key_(r[1], r[4], r[2])] = true; });
    var saved = [], refused = [], bad = [];
    var dir = sub_(sub_(folder_(), TRACK_LABEL[track]), prog);
    files.forEach(function (f) {
      var name = clean(f.name, 150);
      if (!/\.(docx?|DOCX?)$/.test(name)) { bad.push(KIND_LABEL[f.kind] + ': only Word (.doc / .docx) files'); return; }
      if (done[key_(track, prog, f.kind)]) { refused.push(KIND_LABEL[f.kind]); return; }
      var bytes = Utilities.base64Decode(String(f.data));
      if (bytes.length > MAX_BYTES) { bad.push(KIND_LABEL[f.kind] + ': file larger than 15 MB'); return; }
      var fname = prog + ' – ' + TRACK_LABEL[track] + ' – ' + KIND_LABEL[f.kind] + ' – ' + name;
      var file = dir.createFile(Utilities.newBlob(bytes, clean(f.type, 100) || 'application/octet-stream', fname));
      sh.appendRow([new Date(), track, f.kind, dept, prog, year, sem, coord, head, fname, file.getUrl()]);
      done[key_(track, prog, f.kind)] = true;
      saved.push(KIND_LABEL[f.kind]);
    });
    return out_({ ok: saved.length > 0, saved: saved, refused: refused, bad: bad,
      error: saved.length ? '' : (refused.length ? 'Already uploaded; replacement is not allowed.' : bad.join('; ')) });
  } catch (err) {
    return out_({ ok: false, error: 'Upload failed: ' + err.message });
  } finally {
    lock.releaseLock();
  }
}
