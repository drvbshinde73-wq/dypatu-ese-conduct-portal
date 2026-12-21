/* Upload status for coordinator submissions (First Year, DSY, MSE).
   Reads the repository's "submission" issues through the public GitHub API
   and renders a table into every element with class "sub-status". */
(function () {
  var REPO = 'drvbshinde73-wq/dypatu-ese-conduct-portal';
  /* Programmes running First Year Sem I (Scholarship 2026 final count sheet): [department, programme, DSY admission] */
  var PROGS = [['B. Tech', 'B. Tech CSE', 1], ['B. Tech', 'B. Tech AIML', 1], ['B. Tech', 'B. Tech DS', 1], ['B. Tech', 'B. Tech Agri', 1],
    ['B. Tech', 'B. Tech Food', 1], ['B. Tech', 'B. Tech ENTC', 1], ['B. Tech', 'B. Tech Mechanical', 1], ['B. Tech', 'B. Tech Civil', 1],
    ['B. Tech', 'B. Tech Dairy Technology', 1], ['Design', 'B. Design', 0], ['Computer Application', 'BCA', 0],
    ['Computer Application', 'B.Sc. DS', 0], ['Computer Application', 'MCA', 0], ['Food', 'M. Tech Food', 0], ['Food', 'M.Sc. Food', 0],
    ['Chemistry', 'M.Sc. Organic Chemistry', 0], ['Management', 'BBA', 0], ['Management', 'MBA', 0], ['Management', 'MBA-ABM', 0],
    ['Management', 'MBA-Pharma', 0], ['Law', 'BA LLB', 0], ['Law', 'LLB', 0], ['M. Tech', 'M. Tech Civil', 0], ['M. Tech', 'M. Tech ENTC', 0],
    ['M. Tech', 'M. Tech CSE', 0], ['M. Tech', 'M. Tech AIML', 0], ['M. Tech', 'M. Tech DS', 0], ['M. Tech', 'M. Tech Agri', 0],
    ['Integrated', 'Integrated', 0]];
  /* [key, column label, applies to DSY form?, upload field] */
  var KINDS = [['s1cs', 'Sem I course structure', 0, /^upload: course structure/i], ['s1mse', 'Sem I MSE timetable', 0, /^upload: mse/i],
    ['dcs', 'DSY Sem III course structure', 1, /^upload: course structure/i], ['dmse', 'DSY Sem III MSE timetable', 1, /^upload: mse/i]];

  var css = '.sub-status table{width:100%;border-collapse:collapse;font-size:.92rem;background:#fff}' +
    '.sub-status th,.sub-status td{border:1px solid #dde3ef;padding:7px 9px;text-align:left;vertical-align:top}' +
    '.sub-status th{background:#1f2d5c;color:#fff;font-weight:600}' +
    '.sub-status .ok{color:#0b7a3b;font-weight:600}.sub-status .ok a{color:inherit}' +
    '.sub-status .pend{color:#b25c00}.sub-status .na{color:#99a}.sub-status .sum{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px}' +
    '.sub-status .sum div{background:#fff;border:1px solid #dde3ef;border-radius:8px;padding:8px 14px}' +
    '.sub-status .sum b{font-size:1.3rem;display:block;color:#1f2d5c}.sub-status small{color:#667}' +
    '.sub-status .wrap{overflow-x:auto}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  function fmt(d) { return new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); }
  function val(v) { v = (v || '').trim(); return /^_no response_$/i.test(v) ? '' : v; }

  function parse(issue) {
    var body = issue.body || '', parts = body.split(/^###\s+/m), f = {};
    parts.forEach(function (p) {
      var i = p.indexOf('\n'); if (i < 0) return;
      f[p.slice(0, i).trim()] = val(p.slice(i + 1));
    });
    var r = { dept: f['Name of Department'] || '', prog: f['Programme'] || '', year: f['Year'] || '', sem: f['Semester'] || '',
      coord: f['Name of Exam Co-ordinator'] || '', head: f['Name of Head of Department'] || '',
      url: issue.html_url, at: issue.created_at, files: {} };
    var isDsy = /dsy/i.test(r.year) || /dsy/i.test(issue.title || '');
    Object.keys(f).forEach(function (k) {
      KINDS.forEach(function (kd) { if (!!kd[2] === isDsy && kd[3].test(k) && /https:\/\/\S+/.test(f[k])) r.files[kd[0]] = true; });
    });
    return r;
  }

  function render(box, subs, err) {
    box.textContent = '';
    if (err) { box.appendChild(el('p', 'Upload status could not be loaded right now (' + err + '). Please refresh in a minute.', 'pend')); return; }
    var rows = {}, order = [], norm = function (x) { return x.toLowerCase().replace(/\s+/g, ' ').trim(); };
    PROGS.forEach(function (p) { var key = norm(p[1]); rows[key] = { dept: p[0], prog: p[1], dsy: p[2], coord: '', head: '', k: {} }; order.push(key); });
    subs.forEach(function (s) {
      var key = norm(s.prog);
      if (!rows[key]) { rows[key] = { dept: s.dept, prog: s.prog, dsy: 1, coord: s.coord, head: s.head, k: {} }; order.push(key); }
      var R = rows[key];
      KINDS.forEach(function (kd) { if (s.files[kd[0]] && (!R.k[kd[0]] || R.k[kd[0]].at < s.at)) R.k[kd[0]] = s; });
      if (s.coord) R.coord = s.coord; if (s.head) R.head = s.head;
    });

    var sum = el('div', null, 'sum'), cnt = function (k) { return order.filter(function (o) { return rows[o].k[k]; }).length; };
    var due = function (k) { return order.filter(function (o) { return !(k === 'dcs' || k === 'dmse') || rows[o].dsy || rows[o].k[k]; }).length; };
    [['Programmes (First Year Sem I)', PROGS.length], ['Submissions', subs.length]].concat(KINDS.map(function (kd) { return [kd[1] + ' uploaded', cnt(kd[0]) + ' / ' + due(kd[0])]; })).forEach(function (x) {
      var d = el('div'); d.appendChild(el('b', String(x[1]))); d.appendChild(el('span', x[0])); sum.appendChild(d);
    });
    box.appendChild(sum);

    var wrap = el('div', null, 'wrap'), t = el('table'), hr = el('tr');
    ['Sr.', 'Department', 'Programme', 'Exam Co-ordinator', 'Head'].concat(KINDS.map(function (kd) { return kd[1]; })).forEach(function (h) { hr.appendChild(el('th', h)); });
    var th = el('thead'); th.appendChild(hr); t.appendChild(th);
    var tb = el('tbody');
    order.forEach(function (k) {
      var R = rows[k], tr = el('tr');
      tr.appendChild(el('td', String(order.indexOf(k) + 1)));
      [R.dept, R.prog || '—', R.coord || '—', R.head || '—'].forEach(function (v) { tr.appendChild(el('td', v)); });
      KINDS.forEach(function (kd) {
        var s = R.k[kd[0]], td = el('td');
        if (s) { td.className = 'ok'; var a = el('a', '✔ Uploaded'); a.href = s.url; a.target = '_blank'; a.rel = 'noopener'; td.appendChild(a); td.appendChild(el('br')); td.appendChild(el('small', fmt(s.at) + (s.year ? ' · ' + s.year : '') + (s.sem ? ' · ' + s.sem : ''))); }
        else if (kd[2] && !R.dsy) { td.className = 'na'; td.textContent = 'N/A'; }
        else { td.className = 'pend'; td.textContent = 'Pending'; }
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb); wrap.appendChild(t); box.appendChild(wrap);
    box.appendChild(el('small', 'Updated ' + fmt(new Date()) + '. Status refreshes each time the page is opened.'));
  }

  function load() {
    var boxes = document.querySelectorAll('.sub-status'); if (!boxes.length) return;
    boxes.forEach(function (b) { b.textContent = 'Loading upload status…'; });
    fetch('https://api.github.com/repos/' + REPO + '/issues?labels=submission&state=all&per_page=100', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (list) { var subs = list.filter(function (i) { return !i.pull_request; }).map(parse); boxes.forEach(function (b) { render(b, subs); }); })
      .catch(function (e) { boxes.forEach(function (b) { render(b, [], e.message); }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
})();
