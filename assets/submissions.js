/* Coordinator submissions: course structure and MSE timetable.
   Status comes from the Google Apps Script web app (window.SUBMIT_ENDPOINT, set in submit-config.js)
   and is rendered into every element with class "sub-status". */
(function () {
  /* Programmes grouped by Head of Department: [department, programme, runs First Year Sem I, DSY Sem III] */
  var PROGS = [['B. Tech', 'B. Tech CSE', 1, 0, 'B. Tech General Engineering'],
    ['B. Tech', 'B. Tech CSE', 0, 1], ['M. Tech', 'M. Tech CSE', 1, 0],
    ['B. Tech', 'B. Tech AIML', 0, 1], ['M. Tech', 'M. Tech AIML', 1, 0],
    ['B. Tech', 'B. Tech DS', 0, 1], ['M. Tech', 'M. Tech DS', 1, 0],
    ['B. Tech', 'B. Tech ENTC', 0, 1, 'B. Tech E&TC'], ['M. Tech', 'M. Tech ENTC', 1, 0, 'M. Tech E&TC'],
    ['B. Tech', 'B. Tech Mechanical', 0, 1],
    ['B. Tech', 'B. Tech Civil', 0, 1], ['M. Tech', 'M. Tech Civil', 1, 0],
    ['B. Tech', 'B. Tech Agri', 1, 1], ['M. Tech', 'M. Tech Agri', 1, 0],
    ['B. Tech', 'B. Tech Food', 1, 1], ['B. Tech', 'B. Tech Dairy Technology', 1, 0], ['Food', 'M. Tech Food', 1, 0], ['Food', 'M.Sc. Food', 1, 0],
    ['Computer Application', 'B.Sc. DS', 1, 0], ['Interdisciplinary', 'B. Tech ENTC', 1, 0, 'M.Sc. Data Science'], ['Computer Application', 'BCA', 1, 0], ['Computer Application', 'MCA', 1, 0],
    ['Chemistry', 'M.Sc. Organic Chemistry', 1, 0, 'M.Sc. Chemistry'],
    ['Management', 'BBA', 1, 0], ['Management', 'B. Tech Mechanical', 1, 0, 'Integrated MBA (BBA+MBA)'], ['Management', 'MBA', 1, 1],
    ['Management', 'MBA-ABM', 1, 0], ['Management', 'MBA-Pharma', 1, 0],
    ['Law', 'BA LLB', 1, 0], ['Law', 'LLB', 1, 0],
    ['Design', 'B. Design', 1, 0, 'B. Design – Visual Communication Design'], ['Design', 'B. Tech AIML', 1, 0, 'B. Design – Product Design'], ['Design', 'B. Tech DS', 1, 0, 'B. Design – Interior and Space Design'],
    ['Integrated', 'Integrated', 1, 0],
    ['B. Tech', 'B. Tech Bioinformatics', 0, 1]];
  /* Optional 5th item: name shown on the page; the 2nd item is the key the upload script knows.
     Sem I keys B. Tech CSE / AIML / DS / E&TC (key 'B. Tech ENTC') / Mechanical and B. Design are reused for programmes the deployed script does not know yet. */
  /* [track, kind, column label] */
  var COLS = [['s1', 'cs', 'Sem I course structure'], ['s1', 'mse', 'Sem I MSE timetable'],
    ['dsy', 'cs', 'Sem III course structure'], ['dsy', 'mse', 'Sem III MSE timetable']];

  var css = '.sub-status table{width:100%;border-collapse:collapse;font-size:.9rem;background:#fff}' +
    '.sub-status th,.sub-status td{border:1px solid #dde3ef;padding:6px 8px;text-align:left;vertical-align:top}' +
    '.sub-status th{background:#1f2d5c;color:#fff;font-weight:600}' +
    '.sub-status .ok{color:#0b7a3b;font-weight:600}.sub-status .pend{color:#b25c00}.sub-status .na{color:#99a}' +
    '.sub-status .sum{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px}' +
    '.sub-status .sum div{background:#fff;border:1px solid #dde3ef;border-radius:8px;padding:8px 14px}' +
    '.sub-status .sum b{font-size:1.3rem;display:block;color:#1f2d5c}.sub-status small{color:#667;font-weight:400}' +
    '.sub-status .wrap{overflow-x:auto}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  function fmt(d) { return new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); }
  function key(track, prog, kind) { return [track, prog, kind].join('|').toLowerCase(); }

  var state = { entries: [], done: {}, loaded: false, error: '' };
  window.SUBS = { PROGS: PROGS, state: state, key: key, reload: load };

  function render(box) {
    box.textContent = '';
    if (state.error) { box.appendChild(el('p', state.error, 'pend')); return; }
    var info = {};
    state.entries.forEach(function (e) { var p = (e.track + '|' + e.prog).toLowerCase(); info[p] = info[p] || {}; if (e.coord) info[p].coord = e.coord; if (e.head) info[p].head = e.head; });
    var applies = function (p, c) { return c[0] === 's1' ? p[2] : p[3]; };

    var sum = el('div', null, 'sum');
    [['Programmes', String(PROGS.length)]].concat(COLS.map(function (c) {
      var due = PROGS.filter(function (p) { return applies(p, c); }), got = due.filter(function (p) { return state.done[key(c[0], p[1], c[1])]; });
      return [c[2] + ' received', got.length + ' / ' + due.length];
    })).forEach(function (x) { var d = el('div'); d.appendChild(el('b', x[1])); d.appendChild(el('span', x[0])); sum.appendChild(d); });
    box.appendChild(sum);

    var wrap = el('div', null, 'wrap'), t = el('table'), hr = el('tr');
    ['Sr.', 'Programme', 'Exam Co-ordinator', 'Head of Department'].concat(COLS.map(function (c) { return c[2]; }))
      .forEach(function (h) { hr.appendChild(el('th', h)); });
    var th = el('thead'); th.appendChild(hr); t.appendChild(th);
    var tb = el('tbody');
    PROGS.forEach(function (p, i) {
      var tr = el('tr'), k = p[1].toLowerCase(), a = (p[2] && info['s1|' + k]) || {}, b = (p[3] && info['dsy|' + k]) || {}, inf = { coord: a.coord || b.coord, head: a.head || b.head };
      [String(i + 1), p[4] || p[1], inf.coord || '—', inf.head || '—'].forEach(function (v) { tr.appendChild(el('td', v)); });
      COLS.forEach(function (c) {
        var td = el('td'), e = state.done[key(c[0], p[1], c[1])];
        if (!applies(p, c)) { td.className = 'na'; td.textContent = 'N/A'; }
        else if (e) { td.className = 'ok'; td.textContent = '✔ Uploaded'; td.appendChild(el('br')); td.appendChild(el('small', fmt(e.at))); }
        else { td.className = 'pend'; td.textContent = 'Pending'; }
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb); wrap.appendChild(t); box.appendChild(wrap);
  }

  function renderAll() {
    document.querySelectorAll('.sub-status').forEach(render);
    document.dispatchEvent(new CustomEvent('subs:loaded'));
  }

  function load() {
    var url = window.SUBMIT_ENDPOINT;
    if (!url) { state.error = 'Upload status will appear here once uploads open.'; state.loaded = true; renderAll(); return Promise.resolve(); }
    document.querySelectorAll('.sub-status').forEach(function (b) { if (!state.loaded) b.textContent = 'Loading upload status…'; });
    return fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now())
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) {
        state.entries = (j.entries || []).filter(function (e) { return e && e.prog && e.track && e.kind; });
        state.done = {}; state.entries.forEach(function (e) { state.done[key(e.track, e.prog, e.kind)] = e; });
        state.error = ''; state.loaded = true; renderAll();
      })
      .catch(function (e) { state.error = 'Upload status could not be loaded right now (' + e.message + '). Please refresh in a minute.'; state.loaded = true; renderAll(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
})();
