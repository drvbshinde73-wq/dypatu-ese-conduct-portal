# DYP-ATU ESE Conduct Portal

A website for conducting the **End Semester Examination (ESE), Dec 2026**. It holds the rules, duties, session timings, timetable, question-paper flow, lapses and UFM procedure, and 17 printable formats.

It is a static site: plain HTML, CSS and JavaScript, with no build step and no server.

## Tabs

| Tab | What it holds |
| --- | --- |
| Overview | Authority structure and ten rules for everyone on duty |
| Timetable | Every paper from Ref. DYP-ATU/Exam/936A, with search, filters and a session calendar |
| Session Timings | Clock times for all three slots (9:30–11:30, 12:00–2:00, 2:30–4:30) |
| Roles & Duties | COE, Dy. COE (Pre / On / Post-Exam), QP Custodian, Internal and External Supervisors, Frisking Supervisor and staff, Flying Squad |
| Question Paper Flow | COE → Dy. COE (Pre-Exam) → QP Custodian → Dy. COE (On-Exam) → hall |
| Lapses & UFM | Procedure, 21 candidate cases, 12 staff lapses |
| Emergencies | 17 situations and what to do |
| Formats | F-1 to F-17, each printable on its own |

## Run it

Open `index.html` in any browser. To host it, enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Edit it

| To change | Edit |
| --- | --- |
| Duties, cases, emergencies, formats | `assets/content.js` |
| Timetable papers | `assets/timetable.js` (generated from the timetable .docx) |
| Session timings, QP flow, overview text | `index.html` |
| Colours and layout | `assets/style.css` |

Penalties and timings follow common university practice and UGC guidance. Where the University examination ordinance differs, the ordinance prevails.
