# DYP-ATU ESE Conduct Portal

A website for conducting the **End Semester Examination (ESE), Dec 2026**. It holds the rules, duties, session timings, timetable, question-paper flow, lapses procedure, 14 printable formats (each also as PDF), the approved duty order and the list of 4 register books.

It is a static site: plain HTML, CSS and JavaScript, with no build step and no server.

## Tabs

| Tab | What it holds |
| --- | --- |
| Overview | Authority structure and ten rules for everyone on duty |
| Duty Order | Approved Office Order Ref. DYP-ATU/EXAM-948A dated 07/12/2026: schedule, Sections A–E, general instructions, PDF download |
| Timetable | Every paper from the final timetable, Ref. DYP-ATU/Exam/936A, and the backlog First Year (Sem I & II) timetable, Ref. DYP-ATU/Exam-970, as rescheduled by notice DYP-ATU/EXAM/963, with search, filters and a session calendar |
| Session Timings | Clock times for all three slots (9:30–11:30, 12:00–2:00, 2:30–4:30) |
| Roles & Duties | Find-my-duties name search; COE, Dy. COE (Pre / On / Post-Exam), QP Printing In-charge, Senior Supervisors (2 Internal + 1 External), Junior Supervisors, Frisking Supervisor and staff, Flying Squad, CAP Director |
| Question Paper Flow | COE → Dy. COE (Pre-Exam) → QP Printing In-charge → Dy. COE (On-Exam) → hall |
| Lapses | Procedure, 21 candidate cases, 12 staff lapses |
| Emergencies | 17 situations and what to do |
| Formats | Instructions to Senior Supervisor, Flying Squad Visit Report, Unfair Means Report, Junior Supervisor Lapse Report, Spell Completion Compliance Forms, Duty Adjustment Form, and the Lapses Committee constitution (reference), each viewable and downloadable as PDF |

## Run it

Open `index.html` in any browser. To host it, enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Edit it

| To change | Edit |
| --- | --- |
| Duties, cases, emergencies, formats | `assets/content.js` |
| Approved duty order (tables and name search) | `assets/order.js` |
| Extra duties not in the order | `assets/duties.js` |
| Duty order PDF, form PDFs | `docs/`, `docs/forms/` |
| Students appearing: exact counts for sessions held (`ACTUAL`), class strength for sessions ahead | `assets/students.js` |
| Timetable papers | `assets/timetable.js` (from the final timetable PDF) |
| Session timings, QP flow, overview text | `index.html` |
| Colours and layout | `assets/style.css` |

Penalties and timings follow common university practice and UGC guidance. Where the University examination ordinance differs, the ordinance prevails.
