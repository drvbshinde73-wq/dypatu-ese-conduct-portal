/**
 * ESE – Course Structure & MSE Timetable submissions (DYP-ATU, Office of the CoE)
 *
 * Google Apps Script web app. Receives Word / PDF files from submit.html (no sign-in needed),
 * saves them in a Google Drive folder of the owner, logs each upload in a Google Sheet,
 * and refuses a second upload of the same file (programme + track + kind).
 * To reopen one upload, delete its row from the "Log" sheet.
 *
 * Deploy: Deploy > New deployment > Web app; Execute as: Me; Who has access: Anyone.
 */
var FOLDER_NAME = 'ESE Course Structure & MSE Submissions';
/* Already created in My Drive: folder 'ESE Course Structure & MSE Submissions' and its 'ESE Submissions – Log' sheet */
var FOLDER_ID = '1Lk2qkEv0obNp4BIv0zW324jT6wh4Mfhf';
var SHEET_ID = '1nJXyBMiDqd-ZGLTGMXkAp_InVPIchXsETCXKr__P6T4';
var MAX_BYTES = 15 * 1024 * 1024;
var PROGS = {
  /* Sem I: B. Tech CSE, AIML, DS, ENTC, Mechanical and Civil run as one General Engineering first year */
  s1: ['B. Tech General Engineering', 'B. Tech Agri', 'B. Tech Food',
    'B. Tech Dairy Technology', 'B. Design – Visual Communication Design', 'B. Design – Product Design', 'B. Design – Interior and Space Design', 'BCA', 'B.Sc. DS', 'M.Sc. Data Science', 'MCA', 'M. Tech Food', 'M.Sc. Food',
    'M.Sc. Organic Chemistry' /* shown as M.Sc. Chemistry */, 'BBA', 'MBA', 'MBA-ABM', 'MBA-Pharma', 'Integrated MBA (BBA+MBA)', 'BA LLB', 'LLB', 'M. Tech Civil', 'M. Tech ENTC',
    'M. Tech CSE', 'M. Tech AIML', 'M. Tech DS', 'M. Tech Agri', 'Integrated'],
  dsy: ['B. Tech CSE', 'B. Tech AIML', 'B. Tech DS', 'B. Tech Agri', 'B. Tech Food', 'B. Tech ENTC', 'B. Tech Mechanical',
    'B. Tech Civil', 'B. Tech Bioinformatics', 'MBA']
};
/* Sem I keys used by the page for programmes added after the first deployment -> real programme (file names) */
var ALIAS_S1 = { 'B. Tech CSE': 'B. Tech General Engineering', 'B. Design': 'B. Design – Visual Communication Design', 'B. Tech AIML': 'B. Design – Product Design',
  'B. Tech DS': 'B. Design – Interior and Space Design', 'B. Tech ENTC': 'M.Sc. Data Science', 'B. Tech Mechanical': 'Integrated MBA (BBA+MBA)' };
Object.keys(ALIAS_S1).forEach(function (k) { if (PROGS.s1.indexOf(k) < 0) PROGS.s1.push(k); });
var TRACK_LABEL = { s1: 'First Year Sem I', dsy: 'Sem III' };
var KIND_LABEL = { cs: 'Course structure', mse: 'MSE timetable' };
/* Drive layout (in My Drive): <FOLDER_NAME>/Course Structures|MSE Timetables/First Year|DSY|Integrated */
var KIND_FOLDER = { cs: 'Course Structures', mse: 'MSE Timetables' };
/* Programme -> file-name code, e.g. B. Tech CSE -> BTech_CSE */
var CODE = { 'B. Tech General Engineering': 'BTech_GeneralEngineering', 'B. Tech CSE': 'BTech_CSE', 'B. Tech AIML': 'BTech_AIML', 'B. Tech DS': 'BTech_DS', 'B. Tech Agri': 'BTech_Agri',
  'B. Tech Food': 'BTech_Food', 'B. Tech ENTC': 'BTech_ENTC', 'B. Tech Mechanical': 'BTech_Mechanical', 'B. Tech Civil': 'BTech_Civil',
  'B. Tech Dairy Technology': 'BTech_DairyTechnology', 'B. Tech Bioinformatics': 'BTech_Bioinformatics', 'B. Design – Visual Communication Design': 'BDesign_VisualCommunication', 'B. Design – Product Design': 'BDesign_Product', 'B. Design – Interior and Space Design': 'BDesign_InteriorSpace',
  'BCA': 'BCA', 'B.Sc. DS': 'BSc_DS', 'M.Sc. Data Science': 'MSc_DataScience', 'M.Sc. Analytical Chemistry': 'MSc_AnalyticalChemistry', 'MCA': 'MCA', 'M. Tech Food': 'MTech_Food', 'M.Sc. Food': 'MSc_Food',
  'M.Sc. Organic Chemistry': 'MSc_OrganicChemistry', 'M.Sc. Inorganic Chemistry': 'MSc_InorganicChemistry', 'BBA': 'BBA', 'MBA': 'MBA', 'MBA-ABM': 'MBA_ABM', 'MBA-Pharma': 'MBA_Pharma', 'Integrated MBA (BBA+MBA)': 'IntegratedMBA', 'MBA Global': 'MBA_Global', 'MBA Lateral': 'MBA_Lateral',
  'BA LLB': 'BA_LLB', 'LLB': 'LLB', 'M. Tech Civil': 'MTech_Civil', 'M. Tech Mechanical': 'MTech_Mechanical', 'M. Tech ENTC': 'MTech_ENTC', 'M. Tech CSE': 'MTech_CSE',
  'M. Tech AIML': 'MTech_AIML', 'M. Tech DS': 'MTech_DS', 'M. Tech Agri': 'MTech_Agri', 'Integrated': 'Integrated' };
/* e.g. FYBTech_CSE_SemI, DSY_SYBTech_CSE_SemIII, SYBTech_Bioinformatics_SemIII, SYMBA_SemIII, SYMBA_Lateral_SemIII, Integrated_FY_SemI */
function fileBase_(track, prog) {
  if (prog === 'Integrated') return 'Integrated_FY_SemI';
  if (track === 'dsy') return (/^(B. Tech Bioinformatics|MBA|MBA Lateral)$/.test(prog) ? '' : 'DSY_') + 'SY' + CODE[prog] + '_SemIII';
  return 'FY' + CODE[ALIAS_S1[prog] || prog] + '_SemI';
}
function group_(track, prog) { return prog === 'Integrated' ? 'Integrated' : (track === 'dsy' ? (/^MBA/.test(prog) ? 'Second Year' : 'DSY') : 'First Year'); }
var HEAD = ['Uploaded at', 'Track', 'Item', 'Department', 'Programme', 'Year', 'Semester', 'Exam Co-ordinator', 'Head of Department', 'File name', 'File link', 'Co-ordinator contact', 'Head contact'];

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function folder_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('folder') || FOLDER_ID;
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var f = DriveApp.createFolder(FOLDER_NAME); p.setProperty('folder', f.getId()); return f;
}
function sub_(parent, name) { var it = parent.getFoldersByName(name); return it.hasNext() ? it.next() : parent.createFolder(name); }
function sheet_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('sheet') || SHEET_ID, ss;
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
    var track = clean(d.track, 10), prog = clean(d.prog), dept = clean(d.dept), coord = clean(d.coord), head = clean(d.head), coordTel = clean(d.coordTel, 15), headTel = clean(d.headTel, 15);
    var year = track === 'dsy' ? (/^(B. Tech Bioinformatics|MBA|MBA Lateral)$/.test(prog) ? 'Second Year' : 'Second Year (DSY)') : 'First Year', sem = track === 'dsy' ? 'Sem III' : 'Sem I';
    if (!PROGS[track] || PROGS[track].indexOf(prog) < 0) return out_({ ok: false, error: 'Unknown programme.' });
    if (!dept || !coord || !head) return out_({ ok: false, error: 'Department, Exam Co-ordinator and Head of Department are required.' });
    var files = (d.files || []).filter(function (f) { return f && KIND_LABEL[f.kind] && f.data; });
    if (!files.length) return out_({ ok: false, error: 'No file received.' });

    var sh = sheet_(), done = {};
    rows_().forEach(function (r) { done[key_(r[1], r[4], r[2])] = true; });
    var saved = [], refused = [], bad = [];
    files.forEach(function (f) {
      var name = clean(f.name, 150);
      if (!/\.(docx?|pdf)$/i.test(name)) { bad.push(KIND_LABEL[f.kind] + ': only Word (.doc / .docx) or PDF files'); return; }
      if (done[key_(track, prog, f.kind)]) { refused.push(KIND_LABEL[f.kind]); return; }
      var bytes = Utilities.base64Decode(String(f.data));
      if (bytes.length > MAX_BYTES) { bad.push(KIND_LABEL[f.kind] + ': file larger than 15 MB'); return; }
      var dir = sub_(sub_(folder_(), KIND_FOLDER[f.kind]), group_(track, prog));
      var fname = fileBase_(track, prog) + (name.match(/\.(docx?|pdf)$/i) || ['.docx'])[0].toLowerCase();
      var file = dir.createFile(Utilities.newBlob(bytes, clean(f.type, 100) || 'application/octet-stream', fname));
      sh.appendRow([new Date(), track, f.kind, dept, prog, year, sem, coord, head, fname, file.getUrl(), coordTel, headTel]);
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
