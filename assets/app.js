(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = () => '';
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Theme ---------- */
  $('#themeBtn').addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme === 'dark';
    root.dataset.theme = dark ? 'light' : 'dark';
    store.set('ese-theme2', root.dataset.theme);
  });

  /* ---------- Tabs (hash routing) ---------- */
  const panels = $$('[data-panel]');
  function show() {
    let id = (location.hash || '#overview').slice(1).split('/')[0];
    if (!panels.some(p => p.id === id)) id = 'overview';
    panels.forEach(p => { p.hidden = p.id !== id; });
    $$('#tabs a').forEach(a => {
      const on = a.dataset.tab === id;
      a.classList.toggle('on', on);
      if (on) { a.setAttribute('aria-current', 'page'); const nav = $('#tabs'); nav.scrollLeft = a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2; }
      else a.removeAttribute('aria-current');
    });
    const sub = (location.hash || '').split('/')[1];
    if (id === 'roles') pickRole(sub || store.get('ese-role') || 'coe');
    if (id === 'formats') openForm(sub || null);
    window.scrollTo({ top: 0 });
  }
  window.addEventListener('hashchange', show);

  /* ---------- Timetable ---------- */
  const TT = window.TIMETABLE || [];
  const STU = window.STUDENTS || {};
  const CLS = window.CLASS_STUDENTS || {};
  const HAS_STU = Object.keys(STU).length > 0 || Object.keys(CLS).length > 0;
  const clsKey = e => e.pr + '|' + e.g.split(' Sem')[0];
  const clsOf = e => e.pt === 1 ? CLS[clsKey(e)] : undefined;
  const codesOf = p => { const i = p.indexOf(' : '); return (i > 0 ? p.slice(0, i) : '').split('/').map(c => c.trim()).filter(Boolean); };
  const stuVal = v => v == null ? 0 : typeof v === 'object' ? (+v.r || 0) + (+v.b || 0) : (+v || 0);
  const ACT = window.ACTUAL || {}, ACT3 = window.ACTUAL3 || {};
  const actOf = e => (e.pt === 3 ? ACT3 : ACT)[e.d + '|' + e.s]; /* Part III (First Year backlog): ACTUAL3 */
  const onl = (e, v) => v && v.online ? (v.r != null ? +v.r : (+clsOf(e) || 0)) : 0;
  const stuPaper = (p, e) => { const A = e && actOf(e); return A ? (A[p] && A[p].online ? onl(e, A[p]) : stuVal(A[p])) : codesOf(p).reduce((n, c) => n + stuVal(STU[c]), 0); };
  const BCLS = window.CLASS_BACKLOG || {};
  const CB = window.CODE_BACKLOG || {};
  const codeBack = e => e.p.reduce((n, p) => n + codesOf(p).reduce((m, c) => m + (+CB[c] || 0), 0), 0);
  const HAS_BACK = Object.values(ACT).some(A => Object.values(A).some(v => +v.b)) || Object.keys(BCLS).length > 0 || Object.keys(CB).length > 0 || Object.values(STU).some(v => typeof v === 'object' && +v.b);
  const codeSplit = e => { const A = actOf(e); if (A) return e.p.reduce((a, p) => { const v = A[p]; if (v && v.online) a.r += onl(e, v); else if (v) { a.r += +v.r || 0; a.b += +v.b || 0; } return a; }, { r: 0, b: 0, any: true }); return codeSplit0(e); };
  const codeSplit0 = e => e.p.reduce((a, p) => { codesOf(p).forEach(c => { const v = STU[c]; if (v == null) return; if (typeof v === 'object') { a.r += +v.r || 0; a.b += +v.b || 0; } else if (e.pt === 2) a.b += +v || 0; else a.r += +v || 0; a.any = true; }); return a; }, { r: 0, b: 0, any: false });
  const stuSplit = e => { const c = codeSplit(e), x = actOf(e) ? 0 : codeBack(e); if (c.any) return { r: c.r, b: c.b + x };
    return { r: e.pt === 1 ? (+clsOf(e) || 0) : 0, b: (+BCLS[e.pr + '|' + e.g] || 0) + x }; };
  const stuEntry = e => { const s = stuSplit(e); return s.r + s.b; };
  const nfmt = n => n.toLocaleString('en-IN');
  const SLOT = { 1: '9:30 – 11:30 am', 2: '12:00 – 2:00 pm', 3: '2:30 – 4:30 pm' };
  const SLOTSHORT = { 1: '9:30', 2: '12:00', 3: '2:30' };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmt = d => Number(d.slice(8)) + ' ' + MON.at(Number(d.slice(5, 7)) - 1) + ' ' + d.slice(0, 4);
  const dates = [...new Set(TT.map(e => e.d))].sort();
  const progs = [...new Set(TT.map(e => e.pr))].sort((a, b) => { const f = p => { for (const pt of [1, 2, 3]) { const i = TT.findIndex(e => e.pr === p && e.pt === pt); if (i >= 0) return pt * 1e4 + i; } return 9e9; }; return f(a) - f(b); });
  const state = { q: '', pr: '', pt: '', s: '', d: '', y: '', sem: '' };
  const yearOf = e => e.g.split(' Sem')[0];
  const semOf = e => (e.g.match(/Sem-([IVX]+)/) || [])[1] || '';

  if (dates.length) { $('#firstDate').textContent = fmt(dates[0]); $('#lastDate').textContent = fmt(dates.at(-1)); }
  const sessions = new Set(TT.map(e => e.d + e.s));
  const papers = TT.reduce((n, e) => n + e.p.length, 0);
  /* ---------- At a glance, with live completion ---------- */
  const START_MIN = { 1: 570, 2: 720, 3: 870 };
  const sessList = [...sessions].map(k => { const d = k.slice(0, 10), s = +k.slice(10); const st = new Date(d + 'T00:00:00+05:30').getTime() + START_MIN[s] * 6e4; return { d, s, st, en: st + 120 * 6e4 }; });
  const asof = (() => { const m = location.search.match(/[?&]asof=([\dT:-]+)/); return m ? new Date(m[1] + (m[1].length <= 10 ? 'T23:59' : '') + ':00+05:30').getTime() : null; })();
  const nowMs = () => asof || Date.now();
  const schools = 2; /* the University has 2 schools; timetable "sec" groups are departments */
  const pct = (x, t) => (t ? Math.round(x / t * 1000) / 10 : 0);
  const bar = segs => '<div class="sbar">' + segs.map(([v, c]) => '<i class="' + c + '" style="width:' + v + '%"></i>').join('') + '</div>';
  const key = items => '<div class="skey">' + items.map(([c, t]) => '<span><i class="' + c + '"></i>' + t + '</span>').join('') + '</div>';
  const stuClasses = [...new Set(TT.filter(e => clsOf(e) != null).map(clsKey))];
  const stuTotal = stuClasses.reduce((n, k) => n + (+CLS[k] || 0), 0);
  const backTotal = TT.reduce((n, e) => n + stuSplit(e).b, 0);
  const backPapers = TT.reduce((n, e) => n + e.p.filter(p => (actOf(e) && actOf(e)[p] && +actOf(e)[p].b) || codesOf(p).some(c => +CB[c] || (STU[c] && typeof STU[c] === 'object' && +STU[c].b))).length, 0);
  function renderStats() {
    const now = nowMs();
    const done = sessList.filter(x => x.en <= now), live = sessList.find(x => x.st <= now && now < x.en);
    const doneKeys = new Set(done.map(x => x.d + x.s));
    const daysDone = dates.filter(d => sessList.filter(x => x.d === d).every(x => x.en <= now)).length;
    const papersDone = TT.filter(e => doneKeys.has(e.d + e.s)).reduce((n, e) => n + e.p.length, 0);
    const papersLive = live ? TT.filter(e => e.d === live.d && e.s === live.s).reduce((n, e) => n + e.p.length, 0) : 0;
    const progsDone = progs.filter(pr => TT.filter(e => e.pr === pr).every(e => doneKeys.has(e.d + e.s))).length;
    const started = done.length || live;
    const finished = done.length === sessList.length;
    const todayIso = new Date(now + 330 * 6e4).toISOString().slice(0, 10);
    const todays = sessList.filter(x => x.d === todayIso).sort((a, b) => a.s - b.s);
    const prog = (n, t, extraLive, label) => {
      const p = pct(n, t), pl = pct(extraLive || 0, t);
      return bar([[p, 'k-done'], [pl, 'k-live'], [100 - p - pl, 'k-left']]) +
        '<div class="sprog"><b>' + (started ? p + '%' : '0%') + '</b> ' + (finished ? 'complete' : n + ' of ' + t + ' ' + label) + (extraLive ? ' · ' + extraLive + ' in progress' : '') + '</div>';
    };
    let slotsViz;
    if (todays.length) {
      slotsViz = '<div class="slotchips">' + [1, 2, 3].map(s => { const x = todays.find(t => t.s === s); const st = !x ? 'none' : x.en <= now ? 'done' : (x.st <= now ? 'live' : 'next');
        return '<span class="sc ' + st + '"><b>' + SLOTSHORT[s] + '</b>' + { none: '—', done: 'Done', live: 'Live', next: 'Next' }[st] + '</span>'; }).join('') + '</div>';
    } else slotsViz = '<small>9:30 · 12:00 · 2:30</small>';
    const S = [
      [dates.length, 'Exam days', fmt(dates[0]).replace(/ \d{4}$/, '') + ' – ' + fmt(dates.at(-1)).replace(/ \d{4}$/, ''), prog(daysDone, dates.length, 0, 'days done'), 'major'],
      [sessions.size, 'Sessions', [1, 2, 3].map(s => sessList.filter(x => x.s === s).length + ' at ' + SLOTSHORT[s]).join(' · '), prog(done.length, sessList.length, live ? 1 : 0, 'done'), 'major'],
      [papers, 'Course papers', TT.filter(e => e.pt === 1).reduce((n, e) => n + e.p.length, 0) + ' Part I · ' + TT.filter(e => e.pt === 2).reduce((n, e) => n + e.p.length, 0) + ' Part II · ' + TT.filter(e => e.pt === 3).reduce((n, e) => n + e.p.length, 0) + ' Part III', prog(papersDone, papers, papersLive, 'conducted'), 'major'],
      [progs.length, 'Programmes', 'in ' + schools + ' schools', started ? '<div class="sprog small"><b>' + progsDone + '</b> of ' + progs.length + ' completed</div>' : '', 'minor'],
      [3, 'Slots a day', todays.length ? 'Today' : '', slotsViz, 'minor'],
      (() => {
        /* Student count from the QP Pre-Check Sheet: sessions already over, and the whole examination. */
        const now = nowMs(); let reg = 0, back = 0, onl = 0, ns = 0, all = 0;
        sessList.forEach(x => {
          const k = x.d + '|' + x.s; if (!ACT[k] && !ACT3[k]) return; const v = Object.assign({}, ACT[k], ACT3[k]);
          const t = Object.values(v).reduce((n, c) => n + (+c.r || 0) + (c.online ? 0 : +c.b || 0), 0); all += t;
          if (x.en > now) return; ns++;
          Object.values(v).forEach(c => { if (c.online) onl += +c.r || 0; else { reg += +c.r || 0; back += +c.b || 0; } });
        });
        return ns ? [reg + back + onl, 'Students appeared', nfmt(reg + onl) + ' regular · ' + nfmt(back) + ' backlog', '<div class="sprog small">Total of <b>' + ns + '</b> sessions held (QP Pre-Check Sheet)' + (onl ? ' · ' + nfmt(onl) + ' online' : '') + ' · ' + nfmt(all) + ' for the whole exam</div>', 'minor']
          : [(window.ROLES || []).length, 'Duty roles', 'COE to Flying Squad', '', 'minor'];
      })()
    ];
    const first = !$('#statGrid').children.length;
    $('#statGrid').innerHTML = S.map(([n, l, cap, viz, cls]) => '<div class="stat ' + cls + '"><div class="sn"><b data-n="' + n + '">' + n + '</b><span>' + l + '</span></div>' + (cap ? '<small>' + cap + '</small>' : '') + viz + '</div>').join('');
    $('#statGrid').classList.toggle('started', !!started);
    return first;
  }
  const firstStats = renderStats();
  let lastMin = -1;
  setInterval(() => { const m = Math.floor(nowMs() / 6e4); if (m !== lastMin) { lastMin = m; renderStats(); } }, 5000);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!still && firstStats) $$('#statGrid b[data-n]').forEach((el, i) => { const n = +el.dataset.n, t0 = performance.now() + 150 + i * 80, dur = 1000; el.textContent = '0';
    const tick = now => { const k = Math.min(1, Math.max(0, (now - t0) / dur)); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });

  /* Live session widget (IST) */
  const START = { 1: '09:30', 2: '12:00', 3: '14:30' };
  const live = [...sessions].map(k => { const d = k.slice(0, 10), sl = +k.slice(10); const st = new Date(d + 'T' + START[sl] + ':00+05:30'); return { d, sl, st, en: new Date(st.getTime() + 2 * 3600e3) }; }).sort((x, y) => x.st - y.st);
  const pad = n => String(n).padStart(2, '0');
  function tickLive() {
    const now = new Date(nowMs());
    const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 6e4);
    const sec = ist.getSeconds(), min = ist.getMinutes() + sec / 60, hr = (ist.getHours() % 12) + min / 60;
    [['#hH', hr * 30], ['#hM', min * 6], ['#hS', sec * 6]].forEach(([s, d]) => { const el = $(s); if (el) el.setAttribute('transform', 'rotate(' + d + ' 100 100)'); });
    const cur = live.find(x => now >= x.st && now < x.en);
    const nxt = live.find(x => x.st > now);
    const tgt = cur ? cur.en : nxt ? nxt.st : null;
    const it = cur || nxt;
    $('#live').classList.toggle('on-air', !!cur);
    if (!it) { $('#liveTag').textContent = 'Examination complete'; $('#liveTitle').textContent = 'All ' + live.length + ' sessions are over'; $('#countdown').innerHTML = ''; return; }
    const groups = TT.filter(e => e.d === it.d && e.s === it.sl).length;
    $('#liveTag').textContent = cur ? 'Session in progress · ends in' : 'Next session starts in';
    $('#liveTitle').textContent = fmt(it.d) + ' · ' + SLOT[it.sl] + ' · ' + groups + ' groups';
    let ms = Math.max(0, tgt - now);
    const D = Math.floor(ms / 864e5), H = Math.floor(ms / 36e5) % 24, M = Math.floor(ms / 6e4) % 60, S = Math.floor(ms / 1e3) % 60;
    $('#countdown').innerHTML = [[D, 'Days'], [H, 'Hrs'], [M, 'Min'], [S, 'Sec']].map(([v, l]) => '<div><b>' + pad(v) + '</b><span>' + l + '</span></div>').join('');
  }
  tickLive(); setInterval(tickLive, 1000);

  const dsel = $('#ttDate');
  dates.forEach(d => { const o = document.createElement('option'); o.value = d; o.textContent = fmt(d) + ' · ' + (TT.find(e => e.d === d) || {}).w; dsel.appendChild(o); });
  dsel.addEventListener('change', e => { state.d = e.target.value; renderTT(); });
  const sel = $('#ttProg');
  progs.forEach(p => { const o = document.createElement('option'); o.value = p; o.textContent = p; sel.appendChild(o); });

  function match(e, ignoreDateSlot) {
    if (state.pr && e.pr !== state.pr) return false;
    if (state.pt && String(e.pt) !== state.pt) return false;
    if (state.y && yearOf(e) !== state.y) return false;
    if (state.sem && semOf(e) !== state.sem) return false;
    if (!ignoreDateSlot) {
      if (state.s && String(e.s) !== state.s) return false;
      if (state.d && e.d !== state.d) return false;
    }
    if (state.q) {
      const q = state.q.toLowerCase();
      if (!e.p.some(p => p.toLowerCase().includes(q)) && !e.pr.toLowerCase().includes(q)) return false;
    }
    return true;
  }

  function renderCal() {
    const base = TT.filter(e => match(e, true));
    const max = Math.max(1, ...dates.map(d => [1, 2, 3].map(s => base.filter(e => e.d === d && e.s === s).length)).flat());
    $('#ttCal').innerHTML = dates.map(d => {
      const w = (TT.find(e => e.d === d) || {}).w || '';
      const cells = [1, 2, 3].map(s => {
        const n = base.filter(e => e.d === d && e.s === s).length;
        const on = state.d === d && state.s === String(s);
        const dim = state.s && state.s !== String(s);
        const lvl = n ? Math.ceil(n / max * 4) : 0;
        return '<button type="button" class="cell l' + lvl + (on ? ' on' : '') + (dim ? ' dim' : '') + '" data-d="' + d + '" data-s="' + s + '" ' + (n ? '' : 'disabled') +
          ' aria-label="' + fmt(d) + ' slot ' + SLOTSHORT[s] + ': ' + n + ' groups"><i>' + SLOTSHORT[s] + '</i><b>' + (n || '–') + '</b></button>';
      }).join('');
      const act = state.d === d ? ' act' : '';
      return '<div class="day' + act + '"><div class="dh"><b>' + fmt(d).replace(/ \d{4}$/, '') + '</b><span>' + w.slice(0, 3) + '</span></div><div class="cells">' + cells + '</div></div>';
    }).join('');
  }

  function cellStu(e) {
    const s = stuSplit(e), t = s.r + s.b;
    if (!t) return '<small class="muted">–</small>';
    return '<b>' + nfmt(t) + '</b>' + (s.r && s.b ? '<br><small class="muted">R ' + nfmt(s.r) + ' · B ' + nfmt(s.b) + '</small>' : s.b ? '<br><small class="muted">backlog</small>' : '');
  }
  function renderStuSummary(rows) {
    const r = rows.reduce((a, e) => a + stuSplit(e).r, 0), b = rows.reduce((a, e) => a + stuSplit(e).b, 0);
    const one = state.d && state.s;
    const unit = one ? 'students' : 'student-papers';
    const sessN = new Set(rows.map(e => e.d + e.s)).size;
    $('#stuSum').innerHTML =
      '<div class="ss reg"><span>Regular</span><b>' + nfmt(r) + '</b><small>' + unit + '</small></div>' +
      '<div class="ss back"><span>Backlog</span><b>' + (HAS_BACK ? nfmt(b) : '—') + '</b><small>' + (HAS_BACK ? unit : 'awaiting data') + '</small></div>' +
      '<div class="ss tot"><span>Total</span><b>' + nfmt(r + b) + '</b><small>' + (one ? 'in this session' : 'across ' + sessN + ' session' + (sessN === 1 ? '' : 's')) + '</small></div>';
  }
  function renderList() {
    const rows = TT.filter(e => match(e));
    const tb = $('#ttTable tbody');
    if (!rows.length) { tb.innerHTML = '<tr><td colspan="6" class="empty">No paper matches these filters.</td></tr>'; }
    else {
      let last = '';
      tb.innerHTML = rows.map(e => {
        const key = e.d + e.s;
        const first = key !== last; last = key;
        const q = state.q.toLowerCase();
        const ps = e.p.map(p => {
          const i = p.indexOf(' : ');
          let code = i > 0 ? p.slice(0, i) : '', sub = i > 0 ? p.slice(i + 3) : p;
          let h = (code ? '<code>' + esc(code) + '</code> ' : '') + esc(sub);
          if (q && p.toLowerCase().includes(q)) h = '<mark>' + h + '</mark>';
          const sc = HAS_STU ? stuPaper(p, e) : 0; const av = actOf(e) && actOf(e)[p];
          const bk = codesOf(p).reduce((m, c) => m + (+CB[c] || 0), 0);
          return '<div class="paper">' + h + (av && av.online ? ' <span class="stu">Online' + (sc ? ' · ' + nfmt(sc) : '') + '</span>' : sc ? ' <span class="stu">' + nfmt(sc) + (av && +av.b ? (+av.r ? ' (B ' + nfmt(+av.b) + ')' : ' backlog') : '') + '</span>' : (av === undefined && actOf(e) ? ' <span class="stu">0</span>' : '')) + (bk ? ' <span class="stu">+' + nfmt(bk) + ' backlog</span>' : '') + '</div>';
        }).join('');
        return '<tr class="' + (first ? 'grp' : '') + '"><td class="nowrap">' + (first ? '<b>' + fmt(e.d) + '</b><br><small>' + e.w + '</small>' : '') + '</td>' +
          '<td class="nowrap">' + (first ? '<span class="pill s' + e.s + '">' + SLOT[e.s] + '</span>' : '') + '</td>' +
          '<td>' + esc(e.pr) + '<br><small class="muted">Part ' + (['', 'I', 'II', 'III'][e.pt] || '') + '</small></td><td>' + esc(e.g) + '</td><td>' + ps + '</td><td class="num-col">' + cellStu(e) + (HAS_STU && first ? '<br><small class="muted">session ' + nfmt(rows.filter(r => r.d + r.s === key).reduce((n, r) => n + stuEntry(r), 0)) + '</small>' : '') + '</td></tr>';
      }).join('');
    }
    renderStuSummary(rows);
    const n = rows.reduce((a, e) => a + e.p.length, 0);
    $('#ttCount').textContent = rows.length + ' programme groups · ' + n + ' course papers' + (HAS_STU ? ' · ' + nfmt(rows.reduce((a, e) => a + stuEntry(e), 0)) + ' students' : '') + ' shown.' + (HAS_STU ? '' : ' Student counts will appear here once they are received.');
    let t = 'All sessions';
    if (state.d) t = fmt(state.d) + (state.s ? ' · ' + SLOT[state.s] : '');
    else if (state.s) t = 'All dates · ' + SLOT[state.s];
    $('#ttListTitle').textContent = t;
  }
  function renderTT() { renderCal(); renderList(); }

  $('#ttSearch').addEventListener('input', e => { state.q = e.target.value.trim(); renderTT(); });
  sel.addEventListener('change', e => { state.pr = e.target.value; renderTT(); });
  $('#ttPart').addEventListener('change', e => { state.pt = e.target.value; renderTT(); });
  $('#ttYear').addEventListener('change', e => { state.y = e.target.value; renderTT(); });
  $('#ttSem').addEventListener('change', e => { state.sem = e.target.value; renderTT(); });
  $('#ttSlot').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#ttSlot button').forEach(x => x.classList.toggle('on', x === b));
    state.s = b.dataset.v; renderTT();
  });
  $('#ttCal').addEventListener('click', e => {
    const b = e.target.closest('.cell'); if (!b) return;
    if (state.d === b.dataset.d && state.s === b.dataset.s) { state.d = ''; state.s = ''; }
    else { state.d = b.dataset.d; state.s = b.dataset.s; }
    dsel.value = state.d;
    $$('#ttSlot button').forEach(x => x.classList.toggle('on', x.dataset.v === state.s));
    renderTT();
    $('#ttListTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#ttReset').addEventListener('click', () => {
    Object.assign(state, { q: '', pr: '', pt: '', s: '', d: '', y: '', sem: '' });
    $('#ttSearch').value = ''; sel.value = ''; $('#ttPart').value = ''; dsel.value = ''; $('#ttYear').value = ''; $('#ttSem').value = '';
    $$('#ttSlot button').forEach(x => x.classList.toggle('on', x.dataset.v === ''));
    renderTT();
  });
  renderTT();

  /* ---------- Session timeline ---------- */
  const TL = [
    [-30, 'Staff report · sign register', 'Senior & Junior Supervisors, Flying Squad', 'b'],
    [-25, 'Duty allotment & hall lists collected · answer books & stationery issued hall-wise', 'Dy. COE (On) → Junior Supervisors', 'b'],
    [-20, 'Deposit mobile · check hall · sealed QP packets handed over · briefing', 'All supervisors · QP Printing In-charge → Dy. COE (On)', 'b'],
    [-15, 'Candidates seated as per seating plan · answer books distributed', 'Junior Supervisors', 'b'],
    [-10, 'QP packet issued to hall · candidates fill answer-book front page', 'Dy. COE (On) → Junior Supervisor', 'b'],
    [-5, 'QP packet shown and opened before 2 candidates', 'Junior Supervisors', 'b'],
    [0, 'Question papers distributed · writing starts', 'Junior Supervisors', 'd'],
    [5, 'Hall ticket & ID verified · attendance sheet signed', 'Junior Supervisors', 'd'],
    [10, 'Answer books signed after verification', 'Junior Supervisors', 'd'],
    [15, 'First round of all halls', 'Senior Supervisors', 'd'],
    [20, 'Absentees marked in red on attendance sheet', 'Junior Supervisors', 'd'],
    [25, 'Hall-wise absentee count sent to Dy. COE (On)', 'Junior Supervisors → Dy. COE (On)', 'd'],
    [30, 'Last entry for late candidates', 'Senior Supervisor', 'd'],
    [60, 'Earliest exit for candidates', 'Junior Supervisors', 'd'],
    [90, '"30 minutes left" announcement', 'Junior Supervisors', 'd'],
    [110, '"10 minutes left" announcement', 'Junior Supervisors', 'd'],
    [115, '"5 minutes left" · tie supplements', 'Junior Supervisors', 'd'],
    [120, 'Stop writing · answer books collected before anyone leaves', 'Junior Supervisors', 'a'],
    [125, 'Answer books counted twice · tallied with attendance', 'Junior Supervisors', 'a'],
    [130, 'Unused answer books & QPs counted · Hall Attendance & Answer-Book Register completed', 'Junior Supervisors', 'a'],
    [135, 'Answer books handed over hall-wise', 'Junior Supervisors → Dy. COE (Post)', 'a'],
    [140, 'Tallied with present count · lapse-case books kept apart', 'Dy. COE (Post) (Answer-Book Receipt & Sealing Register)', 'a'],
    [145, 'Course-wise bundles packed', 'Dy. COE (Post)', 'a'],
    [150, 'Bundles sealed · supervisors relieved', 'Dy. COE (Post) · Dy. COE (On)', 'a']
  ];
  const T0 = { 1: 570, 2: 720, 3: 870 };
  const hm = m => { const h = Math.floor(m / 60), mm = m % 60, h12 = ((h + 11) % 12) + 1; return h12 + ':' + String(mm).padStart(2, '0') + (h < 12 ? ' am' : ' pm'); };
  const rel = o => o === 0 ? 'Start' : o < 0 ? '−' + (-o) + ' min' : o >= 120 ? 'End' + (o > 120 ? ' +' + (o - 120) : '') : '+' + o + ' min';
  function renderTL() {
    const PHL = { b: 'Before the exam', d: 'During the exam', a: 'After the exam' };
    $('#timeline').innerHTML = '<div class="tl3-head"><span>Step</span><span class="t s1">9:30 session</span><span class="t s2">12:00 session</span><span class="t s3">2:30 session</span></div>' +
      TL.map(([o, t, w, ph], i) => (i === 0 || TL[i - 1][3] !== ph ? '<div class="tl3-ph ph-' + ph + '">' + PHL[ph] + '</div>' : '') +
        '<div class="tl3-row ph-' + ph + '"><div class="tl3-what"><em>' + rel(o) + '</em><b>' + esc(t) + '</b>' + (w ? '<small>' + esc(w) + '</small>' : '') + '</div>' +
        [1, 2, 3].map(s => '<time class="t s' + s + '">' + hm(T0[s] + o) + '</time>').join('') + '</div>').join('');
  }
  const PHN = { b: 'Before conduction of exam', d: 'During the exam', a: 'After the exam' };
  $('#tlTable').innerHTML = TL.map(([o, t, w, ph], i) => (i === 0 || TL[i - 1][3] !== ph ? '<tr class="ph"><td colspan="6">' + PHN[ph] + '</td></tr>' : '') +
    '<tr><td>' + esc(t) + '</td><td>' + esc(w) + '</td><td>' + rel(o) + '</td>' + [1, 2, 3].map(s => '<td>' + hm(T0[s] + o) + '</td>').join('') + '</tr>').join('');

  renderTL();

  /* ---------- Roles ---------- */
  const ROLES = (window.ROLES || []).filter(r => r.id !== 'frisk');
  const RICON = { coe: 'star', pre: 'calcheck', on: 'flag', post: 'chart', qpc: 'printer', jr: 'users', senior: 'person', frisk: 'shield', squad: 'eye', cap: 'doc' };
  $('#roleList').innerHTML = ROLES.map(r =>
    '<a role="tab" href="#roles/' + r.id + '" data-role="' + r.id + '" class="' + r.tone + (r.pending ? ' pend' : '') + '">' + ic(RICON[r.id] || 'person', 'ric') + '<b>' + esc(r.name) + '</b><small>' + esc(r.count) + '</small></a>').join('');
  function pickRole(id) {
    const r = ROLES.find(x => x.id === id) || ROLES[0];
    store.set('ese-role', r.id);
    $$('#roleList a').forEach(a => { const on = a.dataset.role === r.id; a.classList.toggle('on', on); a.setAttribute('aria-selected', on); });
    $('#roleBody').className = 'role-body ' + r.tone;
    if (r.pending) {
      $('#roleBody').innerHTML = '<header><span class="eyebrow">Awaiting approval</span><h2>' + esc(r.name) + '</h2><p>' + esc(r.full) + '</p></header>' +
        '<p class="pending">Duties for this role will be published here after approval.</p>';
      return;
    }
    $('#roleBody').innerHTML = roleInner(r);
  }
  function roleInner(r, h) {
    h = h || 'h2';
    return '<header><span class="eyebrow">' + esc(r.count) + '</span><' + h + '>' + esc(r.name) + '</' + h + '><p>' + esc(r.full) + '</p></header>' +
      '<div class="report"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.4 3.2 3.2-1.4 1.4L11 13.2V6h2v6.4Z"/></svg><div><b>Reporting</b><span>' + esc(r.report) + '</span></div></div>' +
      r.groups.map(([t, items]) => '<section><h3>' + esc(t) + '</h3><ul class="ticks">' + items.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></section>').join('') +
      (r.no.length ? '<section class="no"><h3>Strictly prohibited</h3><ul class="crosses">' + r.no.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></section>' : '');
  }

  const norm = t => String(t).toLowerCase().replace(/^(dr|prof|mr|mrs|ms|shri|smt)\.?\s+/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  /* ---------- Duty order ---------- */
  const ORD = window.ORDER || null;
  const SESS = { 1: 'Session I', 2: 'Session II', 3: 'Session III' };
  const MI = { Dec: ['2026', '12'], Jan: ['2027', '01'] };
  const parseDates = t => String(t || '').split(';').flatMap(part => {
    const m = part.trim().match(/^([\d,\s]+)\s+(Dec|Jan)$/); if (!m) return [];
    const [y, mo] = MI[m[2]];
    return m[1].split(',').map(x => x.trim()).filter(Boolean).map(dd => y + '-' + mo + '-' + dd.padStart(2, '0'));
  });
  const dash = t => (!t || t === '—') ? '<span class="muted">—</span>' : esc(t);
  const orderDuties = [];
  if (ORD) {
    const add = (name, role, d, s, place, note, period, from, start) => orderDuties.push({ name, role, d, s, place: place || '', note: note || '', period, from, start });
    /* Officials: "~" = former Frisking Supervisor (italics in the order); "(from dd/mm/yyyy)" = starts on that date. */
    const offName = n => { const m = n.match(/\(from (\d\d)\/(\d\d)\/(\d{4})\)/); return { n: n.replace(/^~/, '').replace(/\s*\(from [^)]*\)/, '').trim(), ex: n[0] === '~', start: m ? m[3] + '-' + m[2] + '-' + m[1] : '', label: n.replace(/^~/, '') }; };
    const spellFrom = i => parseDates(ORD.spells[i].dates)[0];
    ORD.officials.forEach(([duty, s, ...sp]) => sp.forEach((names, i) => names.forEach(raw => { const o = offName(raw);
      add(o.n, duty, null, s || null, '', [o.ex ? 'Former Frisking Supervisor; frisking cancelled' : '', o.start ? 'From ' + fmt(o.start) : ''].filter(Boolean).join('; '), ORD.spells[i].name + ' · ' + ORD.spells[i].period, spellFrom(i), o.start); })));
    const RE = ORD.reassigned || [];
    (ORD.officeStaff || []).forEach(([n, duty, des]) => add(n, duty, null, null, des, '', '09/12/2026 – 05/01/2027 and till results', null));
    RE.forEach(([n, duty, des]) => add(n, duty, null, null, des, 'Reassigned in place of Examination clerk duty (Section B.1)', '09/12/2026 – 05/01/2027', '2026-12-09'));
    ORD.clerks.forEach(([n, des, duty]) => { if (!RE.some(r => r[0] === n)) add(n, duty, null, null, des, '', '09/12/2026 – 05/01/2027', '2026-12-09'); });
    ORD.peons.forEach(([n, work]) => add(n, 'Peon – ' + work, null, null, 'Peon', 'Report 30 min before the first session each exam day', '09/12/2026 – 06/01/2027 (whole examination period)', '2026-12-09'));
    ORD.squadClerks.forEach(([n, des, ...ss]) => ss.forEach((t, i) => parseDates(t).forEach(d => add(n, 'Clerk with Flying Squad', d, i + 1, des))));
    ORD.frisking.forEach(([n, des, gate, ...rest]) => {
      rest.slice(0, 3).forEach((t, i) => parseDates(t).forEach(d => add(n, 'Flying Squad – staff', d, i + 1, des, 'Frisking cancelled; converted to Flying Squad')));
      const other = rest[3] || '';
      const role = other.split(':')[0].trim();
      /* Jr. Supervisor and flying-squad clerk duties also appear in Sections E and C; add only what is not listed there. */
      const inE = ORD.junior.some(j => j[0] === n), inC = ORD.squadClerks.some(c => c[0] === n);
      if (role && other !== '—' && !(role.startsWith('Jr.') && inE) && !(role.startsWith('Flying') && inC)) {
        let m; const re = /S(\d):\s*([^S]+)/g;
        while ((m = re.exec(other))) parseDates(m[2].replace(/;\s*$/, '')).forEach(d => add(n, role.replace('Jr.', 'Junior'), d, +m[1], '', 'As per Section D of the order'));
      }
    });
    ORD.junior.forEach(([n, dep, ...ss]) => ss.forEach((t, i) => parseDates(t).forEach(d => add(n, 'Junior Supervisor', d, i + 1, dep))));
    ORD.onCall.forEach(([n, dep]) => add(n, 'Junior Supervisor (on call)', null, null, dep, ORD.onCallNote, 'All sessions of all spells', '2026-12-09'));

    $('#ordRef').textContent = 'Office Order · Ref. No. ' + ORD.ref + ' · dated ' + ORD.date;
    $('#ordSubject').textContent = ORD.subject;
    if (ORD.revision) $('#ordRevision').textContent = ORD.revision; else $('#ordRevision').remove();
    $('#ordRefs').innerHTML = '<b>References</b><ol>' + ORD.refs.map(r => '<li>' + esc(r) + '</li>').join('') + '</ol><p>' + esc(ORD.intro) + '</p>';
    $('#ordSpells tbody').innerHTML = ORD.spells.map(x => '<tr><td><b>' + esc(x.name) + '</b></td><td>' + esc(x.days) + '</td><td>' + esc(x.period) + '</td></tr>').join('');
    $('#ordSessions tbody').innerHTML = ORD.sessions.map(x => '<tr><td><b>' + esc(x[0]) + '</b></td><td>' + esc(x[1]) + '</td><td>' + esc(x[2]) + '</td></tr>').join('');
    $('#ordOfficials thead').innerHTML = '<tr><th>Sr.</th><th>Duty</th><th>Session</th>' + ORD.spells.map(x => '<th>' + esc(x.name) + '<br><span class="muted">' + esc(x.period) + '</span></th>').join('') + '</tr>';
    $('#ordOfficials tbody').innerHTML = ORD.officials.map(([duty, s, ...sp], i) => '<tr><td>' + (i + 1) + '</td><td><b>' + esc(duty) + '</b></td><td>' + (s ? SESS[s] + '<br><span class="muted">' + esc(ORD.sessions[s - 1][1]) + '</span>' : 'Whole spell') + '</td>' +
      sp.map(names => '<td>' + names.map(n => { const o = offName(n); return o.ex ? '<i>' + esc(o.label) + '</i>' : esc(o.label); }).join('<br>') + '</td>').join('') + '</tr>').join('');
    $('#ordClerks tbody').innerHTML = ORD.clerks.map((c, i) => '<tr><td>' + (i + 1) + '</td><td><b>' + esc(c[0]) + '</b></td><td>' + esc(c[1]) + '</td><td>' + esc(c[2]) + '</td></tr>').join('');
    if (!ORD.peons.length) $$('.ord-peons').forEach(e => e.remove());
    if (!ORD.frisking.length) $$('.ord-frisk').forEach(e => e.remove());
    if (!ORD.instructions.length) $$('.ord-ins').forEach(e => e.remove());
    if ($('#ordPeons')) { $('#ordPeons tbody').innerHTML = ORD.peons.map(([n, w], i) => '<tr><td>' + (i + 1) + '</td><td><b>' + esc(n) + '</b></td><td>' + esc(w) + '</td></tr>').join('');
      if (ORD.peonOrder && $('#ordPeonRef')) $('#ordPeonRef').innerHTML = 'Separate office order (Marathi), Ref. No. ' + esc(ORD.peonOrder.ref) + ' dated ' + esc(ORD.peonOrder.date) + ', for the whole examination period · <a href="' + ORD.peonOrder.pdf + '" target="_blank" rel="noopener">Download peon order (PDF)</a>';
      if ($('#ordPeonNotes')) $('#ordPeonNotes').innerHTML = '<b>Instructions to peons</b><ol>' + (ORD.peonNotes || []).map(t => '<li>' + esc(t) + '</li>').join('') + '</ol>'; }
    $('#ordSquadClerks tbody').innerHTML = ORD.squadClerks.map((c, i) => '<tr><td>' + (i + 1) + '</td><td><b>' + esc(c[0]) + '</b></td><td>' + esc(c[1]) + '</td>' + c.slice(2).map(t => '<td>' + dash(t) + '</td>').join('') + '</tr>').join('');
    if ($('#ordFrisk')) $('#ordFrisk tbody').innerHTML = ORD.frisking.map((c, i) => '<tr><td>' + (i + 1) + '</td><td><b>' + esc(c[0]) + '</b></td><td>' + esc(c[1]) + '</td><td>' + esc(c[2]) + '</td>' + c.slice(3).map(t => '<td>' + dash(t) + '</td>').join('') + '</tr>').join('');
    const nJ = ORD.junior.length;
    const jRows = ORD.junior.map((c, i) => ['<tr><td>' + (i + 1) + '</td><td><b>' + esc(c[0]) + '</b></td><td>' + esc(c[1]) + '</td>' + c.slice(2).map(t => '<td>' + dash(t) + '</td>').join('') + '</tr>', norm(c[0] + ' ' + c[1])])
      .concat(ORD.onCall.map((c, i) => ['<tr class="oncall"><td>' + (nJ + i + 1) + '</td><td><b>' + esc(c[0]) + '</b></td><td>' + esc(c[1]) + '</td><td colspan="3"><span class="tag">On call</span> ' + esc(ORD.onCallNote) + '</td></tr>', norm(c[0] + ' ' + c[1])]));
    const renderJ = () => {
      const q = norm($('#jsSearch').value), w = q ? q.split(' ') : [];
      const rows = jRows.filter(r => w.every(x => r[1].includes(x)));
      $('#ordJunior tbody').innerHTML = rows.map(r => r[0]).join('') || '<tr><td colspan="6" class="muted">No match.</td></tr>';
      $('#jsCount').textContent = rows.length + ' of ' + jRows.length + ' supervisors shown (' + nJ + ' with allotted sessions, ' + ORD.onCall.length + ' on call).';
    };
    $('#jsSearch').addEventListener('input', renderJ); renderJ();
    $('#ordJrNote').textContent = ORD.juniorNote;
    if ($('#ordInstr')) { $('#ordInstr').innerHTML = ORD.instructions.map(t => '<li>' + t + '</li>').join(''); $('#ordClosing').textContent = ORD.closing; }
    if ($('#ordCopy')) $('#ordCopy').innerHTML = ORD.copyTo.map(t => '<li>' + esc(t) + '</li>').join('');
    $$('.ord-toc a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = $(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  }

  /* ---------- Find my duties ---------- */
  const DUTIES = (window.DUTIES || []).concat(orderDuties);
  const REPORT = { 1: '9:00 am', 2: '11:30 am', 3: '2:00 pm' };
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dow = d => DOW[new Date(d + 'T00:00:00').getDay()];
  const ttSlots = new Set(TT.map(e => e.d + '|' + e.s));
  const ttDates = [...new Set(TT.map(e => e.d))].sort();
  const ROLEOF = r => /^Controller/.test(r) ? 'coe' : /CoE \(On-exam\)/.test(r) ? 'on' : /CoE \(Pre-exam\)/.test(r) ? 'pre' : /CoE \(Post-exam\)/.test(r) ? 'post' : /Junior/.test(r) ? 'jr' : /Senior/.test(r) ? 'senior' : /Flying Squad/.test(r) ? 'squad' : /Frisking/.test(r) ? 'frisk' : /CAP Director/.test(r) ? 'cap' : /Printing/.test(r) ? 'qpc' : '';
  const RESPOF = r => /Senior Supervisor/.test(r) ? 'Senior Supervisor' : /^Flying Squad/.test(r) ? 'Flying Squad' : /CAP Director/.test(r) ? 'CAP Director' : /Printing/.test(r) ? 'Question Paper Printing In-charge' : '';
  function rolesFor(mine, rows) {
    /* One section per role, in the order of the person's first duty in that role. */
    const first = {};
    rows.forEach(x => { const k = x.role; if (!(k in first) || x.d < first[k]) first[k] = x.d; });
    mine.forEach(x => { if (!(x.role in first)) first[x.role] = x.d || x.from || '9999'; });
    const seen = new Set(), out = [];
    Object.keys(first).sort((p, q) => first[p].localeCompare(first[q])).forEach(duty => {
      const id = ROLEOF(duty), rk = RESPOF(duty), key = rk || id || duty;
      if (seen.has(key)) return; seen.add(key);
      const r = ROLES.find(x => x.id === id);
      const when = first[duty] && first[duty] !== '9999' ? 'First duty ' + fmt(first[duty]) : '';
      let body;
      if (rk && ORD.resp && ORD.resp[rk]) body = '<header><span class="eyebrow">' + esc(when) + '</span><h3>' + esc(rk) + '</h3><p>' + esc(duty) + ' · roles and responsibilities as per the faculty-wise office order</p></header>' +
        '<section><ul class="ticks">' + ORD.resp[rk].map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></section>' +
        (r ? '<section><a href="#roles/' + r.id + '">Full role card: ' + esc(r.name) + ' →</a></section>' : '');
      else if (r) body = roleInner(r, 'h3').replace('<span class="eyebrow">' + esc(r.count) + '</span>', '<span class="eyebrow">' + esc(when) + '</span>');
      else body = '<header><span class="eyebrow">' + esc(when) + '</span><h3>' + esc(duty) + '</h3><p>' + (/cutting|scanning|Supporting/i.test(duty) ? 'Work in the Examination Section as directed by the Dy. CoE (Post-exam) and the CoE: answer book cutting and scanning, ERP entries and office work, keeping all records confidential.' : 'Work as directed by the Senior Supervisor and the Dy. CoE (On-exam), as per the Duty Order instructions.') + '</p></header>';
      out.push('<article class="role-body ' + (r ? r.tone : '') + '">' + body + '</article>');
    });
    return out.length ? '<h3 class="my-roles-h">Your roles and responsibilities <span class="muted">(in the order of your first duty)</span></h3><div class="my-roles">' + out.join('') + '</div>' : '';
  }
  /* Spell-wide duties: expand to the exam days of that spell (and to the sessions that have papers). */
  const spellDays = from => {
    if (!ORD || !from) return [];
    const i = ORD.spells.findIndex(sp => parseDates(sp.dates)[0] === from); if (i < 0) return [];
    const lo = from, hi = ORD.spells[i + 1] ? parseDates(ORD.spells[i + 1].dates)[0] : '9999';
    return ttDates.filter(d => d >= lo && d < hi);
  };
  const sortKey = n => norm(n).replace(/^(dr|prof)\s+/, '').replace(/^(dr|prof)\s+/, '');
  const FAC = (ORD && ORD.faculty) || {};
  const fullName = n => (FAC[n] || [])[0] || n;
  const PEOPLE = [...new Set(DUTIES.map(x => x.name))].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  $('#dutyNames').innerHTML = PEOPLE.map(n => '<option value="' + esc(fullName(n)) + '">').join('');
  const istToday = () => new Date(Date.now() + 330 * 6e4).toISOString().slice(0, 10);

  function dutyData(name) {
    const mine = DUTIES.filter(x => x.name === name);
    const f = FAC[name];
    const rows = [], whole = [];
    mine.forEach(x => {
      if (x.d) rows.push({ d: x.d, s: x.s, role: x.role, note: x.note });
      else if (x.from && /Spell/.test(x.period || '')) spellDays(x.from).forEach(d => {
        if (x.start && d < x.start) return;
        if (x.s) { if (ttSlots.has(d + '|' + x.s)) rows.push({ d, s: x.s, role: x.role, note: x.note }); }
        else rows.push({ d, s: 0, role: x.role, note: 'Whole day, all sessions' });
      });
      else whole.push(x);
    });
    rows.sort((a, b) => a.d.localeCompare(b.d) || a.s - b.s);
    return { mine, f, rows, whole };
  }

  /* Printable duty letter: one page per person. */
  function slip(name) {
    const { mine, f, rows, whole } = dutyData(name);
    const place = [...new Set((f && f[1] ? [f[1]] : []).concat(mine.map(x => x.place)).filter(Boolean))].join(' · ');
    const roles = [...new Set(mine.map(x => x.role))];
    const body = rows.map((r, i) => '<tr><td>' + (i + 1) + '</td><td>' + fmt(r.d) + '</td><td>' + dow(r.d) + '</td><td>' + (r.s ? SESS[r.s] : 'All sessions') + '</td><td>' + (r.s ? SLOT[r.s] : 'Whole day') + '</td><td>' + (r.s ? REPORT[r.s] : '8:30 am') + '</td><td>' + esc(r.role) + (r.note && !/Whole day|Frisking/i.test(r.note) ? '<br><small>' + esc(r.note) + '</small>' : '') + (r.s && !ttSlots.has(r.d + '|' + r.s) ? '<br><small><b>No paper (rescheduled); confirm</b></small>' : '') + '</td></tr>').join('');
    return '<div class="slip">' +
      '<div class="sl-h"><b>D. Y. Patil Agriculture &amp; Technical University, Talsande, Kolhapur</b><span>Office of the Controller of Examinations</span>' +
      '<h2>Examination Duty Letter · End Semester Examination, December 2026</h2>' +
      '<p>Ref.: Office Order No. ' + esc(ORD ? ORD.ref : '') + ' dated ' + esc(ORD ? ORD.date : '') + (f ? ' · Faculty-wise Office Order No. ' + esc(f[2]) : '') + '</p></div>' +
      '<table class="sl-id"><tr><th>Name</th><td><b>' + esc(fullName(name)) + '</b></td></tr>' +
      (place ? '<tr><th>Designation / Department</th><td>' + esc(place) + '</td></tr>' : '') +
      '<tr><th>Duty allotted</th><td>' + roles.map(esc).join('; ') + '</td></tr>' +
      (rows.length ? '<tr><th>Total</th><td>' + rows.length + ' duties on ' + new Set(rows.map(r => r.d)).size + ' exam days</td></tr>' : '') + '</table>' +
      (rows.length ? '<table class="sl-t"><thead><tr><th>Sr.</th><th>Date</th><th>Day</th><th>Session</th><th>Time</th><th>Report by</th><th>Duty</th></tr></thead><tbody>' + body + '</tbody></table>' : '') +
      whole.map(x => '<p class="sl-w"><b>' + esc(x.role) + '</b> · ' + esc(x.period || 'Throughout the examination') + (x.note ? ' · ' + esc(x.note) : '') + '</p>').join('') +
      '<ol class="sl-ins"><li>Report 30 minutes before the session and sign the attendance register.</li><li>Carry your duty ID; mobile phones are not allowed in the examination hall.</li>' +
      '<li>Frisking is cancelled; Frisking Supervisors and frisking staff work as Flying Squad.</li><li>No duty may be changed without an approved Duty Adjustment Form.</li></ol>' +
      '<div class="sl-sign"><div>Received<br><br>Signature: ____________________<br>Date: ____________</div><div><br><br><b>Controller of Examinations</b><br>DYP-ATU, Talsande</div></div>' +
      '</div>';
  }
  function printSlips(names) {
    let area = document.getElementById('slipArea');
    if (!area) { area = document.createElement('div'); area.id = 'slipArea'; document.body.appendChild(area); }
    area.innerHTML = names.map(slip).join('');
    document.body.classList.add('print-slips');
    const done = () => { document.body.classList.remove('print-slips'); area.innerHTML = ''; window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    setTimeout(() => window.print(), 50);
  }
  window.printSlips = printSlips;

  function personCard(name) {
    const { mine, f, rows, whole } = dutyData(name);
    const info = [...new Set((f && f[1] ? [f[1]] : []).concat(mine.map(x => x.place)).filter(Boolean))];
    if (f) info.push('Faculty-wise Office Order No. ' + f[2]);
    const today = istToday();
    const next = rows.find(r => r.d >= today);
    const roles = [...new Set(mine.map(x => x.role))];
    const nDays = new Set(rows.map(r => r.d)).size;
    const spells = ORD && rows.length ? ORD.spells.map((sp, i) => {
      const lo = parseDates(sp.dates)[0], hi = ORD.spells[i + 1] ? parseDates(ORD.spells[i + 1].dates)[0] : '9999';
      return [sp.name, rows.filter(r => r.d >= lo && r.d < hi).length];
    }) : [];
    const roleLinks = roles.map(r => { const id = ROLEOF(r); return '<span class="tag">' + esc(r) + '</span>' + (id ? ' <a href="#roles/' + id + '" class="small">duties of this role</a>' : ''); }).join(' ');
    const tr = r => {
      const noPaper = r.s && !ttSlots.has(r.d + '|' + r.s);
      const cls = (r.d < today ? 'past' : '') + (next && r === next ? ' next' : '');
      return '<tr class="' + cls.trim() + '"><td><b>' + fmt(r.d) + '</b><br><span class="muted">' + dow(r.d) + '</span></td><td>' + (r.s ? SESS[r.s] + '<br><span class="muted">' + SLOT[r.s] + '</span>' : 'All sessions') + '</td><td>' + (r.s ? REPORT[r.s] : '30 min before Session I') + '</td><td>' + esc(r.role) + '</td><td>' +
        [r.note ? esc(r.note) : '', noPaper ? '<span class="warn">No paper in this session in the revised timetable. Confirm with the Senior Supervisor.</span>' : ''].filter(Boolean).join('<br>') + '</td></tr>';
    };
    return '<div class="pcard">' +
      '<div class="pc-head"><div><h3>' + esc(fullName(name)) + '</h3>' + (info.length ? '<p class="muted">' + info.map(esc).join(' · ') + '</p>' : '') + '<p>' + roleLinks + '</p></div>' +
      '<button type="button" class="btn ghost sm" data-print="' + esc(name) + '">Print duty letter</button></div>' +
      '<div class="pc-stats">' +
        (rows.length ? '<div><b>' + rows.length + '</b><span>duties allotted</span></div><div><b>' + nDays + '</b><span>exam days</span></div>' : '') +
        spells.map(([n, c]) => '<div><b>' + c + '</b><span>' + esc(n) + '</span></div>').join('') +
        (next ? '<div class="nx"><b>' + fmt(next.d) + '</b><span>Next duty · ' + (next.s ? SESS[next.s] + ', report by ' + REPORT[next.s] : 'all sessions') + '</span></div>' : rows.length ? '<div class="nx"><b>Done</b><span>All allotted duties are over</span></div>' : '') +
      '</div>' +
      whole.map(x => '<div class="callout info"><b>' + esc(x.role) + '</b> · ' + esc(x.period || '') + (x.note ? '<br>' + esc(x.note) : '') + '</div>').join('') +
      (rows.length ? '<div class="table-wrap"><table class="data pduty"><thead><tr><th>Date</th><th>Session</th><th>Report by</th><th>Duty</th><th>Note</th></tr></thead><tbody>' + rows.map(tr).join('') + '</tbody></table></div>' : '') +
      '<p class="small muted">As per Office Order Ref. No. ' + esc(ORD ? ORD.ref : '') + ' dated ' + esc(ORD ? ORD.date : '') + (f ? ' and the faculty-wise office order' : '') + '. Frisking is cancelled: Frisking Supervisors and frisking staff are converted to Flying Squad. Report 30 minutes before the session. To change a duty, submit the <a href="#formats/daf">Duty Adjustment Form</a>; no duty may be changed without it.</p>' +
      rolesFor(mine, rows) +
      '</div>';
  }

  function findDuties() {
    const raw = $('#dutyName').value.trim(), q = norm(raw);
    const out = $('#dutyOut');
    if (!q) { out.innerHTML = '<p class="msg">' + PEOPLE.length + ' names from the approved duty order. Type part of your name, or pick it from the list.</p>'; return; }
    const words = q.split(' ');
    const keyOf = n => norm(n + ' ' + fullName(n));
    let names = PEOPLE.filter(n => { const k = keyOf(n).split(' '); return words.every(w => k.some(p => p.startsWith(w))); });
    if (!names.length) names = PEOPLE.filter(n => { const k = keyOf(n); return words.every(w => k.includes(w)); });
    if (!names.length) { out.innerHTML = '<p class="msg">No duty found for "' + esc(raw) + '". Try your surname only, or contact the Dy. CoE (Pre-exam).</p>'; return; }
    const exact = names.find(n => norm(n) === q || norm(fullName(n)) === q);
    if (names.length === 1 || exact) { out.innerHTML = personCard(exact || names[0]); return; }
    out.innerHTML = '<p class="msg">' + names.length + ' names match. Pick yours:</p><div class="pick">' +
      names.slice(0, 40).map(n => '<button type="button" class="chip" data-n="' + esc(n) + '">' + esc(fullName(n)) + '</button>').join('') + '</div>';
  }
  $('#dutyOut').addEventListener('click', e => { const pb = e.target.closest('[data-print]'); if (pb) { printSlips([pb.dataset.print]); return; } });
  const allBtn = $('#printAll');
  if (allBtn) { allBtn.textContent = 'Print duty letters of all ' + PEOPLE.length + ' staff'; allBtn.addEventListener('click', () => printSlips(PEOPLE)); }
  $('#dutyOut').addEventListener('click', e => { const b = e.target.closest('.chip[data-n]'); if (b) { $('#dutyName').value = fullName(b.dataset.n); findDuties(); $('#dutyName').blur(); } });
  $('#dutyName').addEventListener('input', findDuties);
  findDuties();

  /* ---------- Lapses ---------- */
  const CASES = window.CASES || [];
  const SEV = { minor: 'Minor', moderate: 'Moderate', serious: 'Serious', grave: 'Grave' };
  function renderCases(f) {
    $('#caseTable tbody').innerHTML = CASES.map((c, i) => [c, i]).filter(([c]) => !f || c[0] === f).map(([c, i]) =>
      '<tr><td>' + (i + 1) + '</td><td><span class="sev ' + c[0] + '">' + SEV[c[0]] + '</span> ' + esc(c[1]) + '</td><td>' + esc(c[2]) + '</td><td>' + esc(c[3]) + '</td></tr>').join('');
  }
  $('#sevFilter').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#sevFilter button').forEach(x => x.classList.toggle('on', x === b));
    renderCases(b.dataset.v);
  });
  renderCases('');
  const LAD = [['minor', 'Warning'], ['moderate', 'That paper cancelled'], ['serious', 'Session cancelled + debar'], ['grave', 'All papers + police']];
  $('#ladder').innerHTML = LAD.map(([k, t], i) => '<button type="button" class="rung ' + k + '" data-v="' + k + '" style="--h:' + (34 + i * 22) + 'px"><span class="bar"></span><b>' + SEV[k] + '</b><small>' + (n => n + (n === 1 ? ' case' : ' cases'))(CASES.filter(c => c[0] === k).length) + '</small><em>' + t + '</em></button>').join('');
  $('#ladder').addEventListener('click', e => { const b = e.target.closest('.rung'); if (!b) return; const f = $('#sevFilter button[data-v="' + b.dataset.v + '"]'); if (f) f.click(); $('#caseTable').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('#staffTable tbody').innerHTML = (window.STAFF_LAPSES || []).map((s, i) => '<tr><td>' + (i + 1) + '</td><td>' + esc(s[0]) + '</td><td>' + esc(s[1]) + '</td></tr>').join('');

  /* ---------- Emergencies ---------- */
  const EICON = { qp: 'package', danger: 'alert', care: 'medical', time: 'clock' };
  $('#emgGrid').innerHTML = (window.EMERGENCIES || []).map(e => '<div class="emg ' + e[2] + '">' + ic(EICON[e[2]] || 'alert', 'eic') + '<b>' + esc(e[0]) + '</b><p>' + esc(e[1]) + '</p></div>').join('');

  /* ---------- Formats ---------- */
  const FMT = window.FORMATS || [];
  const fUrl = f => 'docs/forms/' + f[4];
  const fView = f => 'docs/forms/' + (f[7] || f[4]);
  const fDl = f => /\.docx?$/.test(f[4]) ? 'Download Word file' : 'Download PDF';
  let fno = 0;
  $('#formIndex').innerHTML = FMT.map(f => '<div class="fcard-wrap"><a href="#formats/' + f[0] + '" class="fcard' + (f[6] === 'ref' ? ' ref' : '') + '" data-f="' + f[0] + '"><span>' + (f[6] === 'ref' ? 'Ref.' : f[6] === 'tpl' ? 'Template' : 'Form ' + (++fno)) + '</span><b>' + esc(f[1]) + '</b><small>' + esc(f[2]) + ' · ' + f[5] + ' page' + (f[5] > 1 ? 's' : '') + '</small></a><a class="fpdf" href="' + fUrl(f) + '" download title="' + fDl(f) + '">' + (/\.docx?$/.test(f[4]) ? 'Word' : 'PDF') + '</a></div>').join('');
  function openForm(id) {
    id = ({ F6: 'fsv', F7: 'ufm', F12: 'daf' })[id] || id;
    const f = FMT.find(x => x[0] === id);
    $$('#formIndex a').forEach(a => a.classList.toggle('on', a.dataset.f === id));
    if (!f) { $('#formView').innerHTML = '<p class="empty">Choose a format above to view, print or download it.</p>'; return; }
    $('#formView').innerHTML =
      '<div class="form-actions"><a class="btn primary sm" href="' + fUrl(f) + '" download>' + fDl(f) + '</a><a class="btn ghost sm" href="' + fView(f) + '" target="_blank" rel="noopener">Open / print</a><a class="btn ghost sm" href="#formats">Close</a></div>' +
      '<div class="fmeta-box"><h3>' + esc(f[1]) + '</h3><p><b>Filled by:</b> ' + esc(f[2]) + '</p><p><b>When / to whom:</b> ' + esc(f[3]) + '</p></div>' +
      '<object class="pdfview" data="' + fView(f) + '#view=FitH" type="application/pdf"><p class="empty">This browser cannot show the PDF here. <a href="' + fView(f) + '" target="_blank" rel="noopener">Open the PDF</a>.</p></object>';
    setTimeout(() => $('#formView').scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
  }

  /* Reveal on scroll */
  if ('IntersectionObserver' in window && !still) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -30px 0px' });
    const watch = () => $$('.icon-rules li, .node, .th, .team-block, .slot-card, .flow li, .chain li, .rung, .emg, .fcard, .timeline li').forEach(el => { if (!el.classList.contains('rv')) { el.classList.add('rv'); io.observe(el); } });
    watch(); window.addEventListener('hashchange', () => setTimeout(watch, 60));
  }

  show();
  window.addEventListener('load', () => setTimeout(() => window.scrollTo(0, 0), 0));
})();
