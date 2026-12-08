# DYP-ATU ESE Conduct Portal

A website for conducting the **End Semester Examination (ESE), Dec 2026**. It holds the rules, duties, session timings, timetable, question-paper flow, lapses procedure, 14 printable formats (each also as PDF), the approved duty order and the list of 4 register books.

It is a static site: plain HTML, CSS and JavaScript, with no build step and no server.

## Tabs

| Tab | What it holds |
| --- | --- |
| Overview | Authority structure and ten rules for everyone on duty |
| Duty Order | Approved Office Order Ref. DYP-ATU/EXAM-948A dated 07/12/2026: schedule, Sections A–E, general instructions, PDF download |
| Timetable | Every paper from the final timetable, Ref. DYP-ATU/Exam/936A, with search, filters and a session calendar |
| Session Timings | Clock times for all three slots (9:30–11:30, 12:00–2:00, 2:30–4:30) |
| Roles & Duties | Find-my-duties name search; COE, Dy. COE (Pre / On / Post-Exam), QP Printing In-charge, Senior Supervisors (2 Internal + 1 External), Junior Supervisors, Frisking Supervisor and staff, Flying Squad, CAP Director |
| Question Paper Flow | COE → Dy. COE (Pre-Exam) → QP Printing In-charge → Dy. COE (On-Exam) → hall |
| Lapses | Procedure, 21 candidate cases, 12 staff lapses |
| Emergencies | 17 situations and what to do |
| Formats | F-1 to F-14 (F-14 = Examination Duty Adjustment Form), each printable and downloadable as PDF |

## Block Finder (for students)

`block-finder.html` (title **ESE Dec 2026 - Block Finder**) lets a student type their PRN and see the block, classroom, floor, bench and paper for each exam session. Share the link `…/block-finder.html` with students.

Seat data is in `assets/seating.js`: one entry per session, mapping PRN to block, classroom, bench and paper. It holds no student names or answer-book numbers, because the site is public. To publish the next day's seating, add another entry with the same shape.

## Run it

Open `index.html` in any browser. To host it, enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Edit it

| To change | Edit |
| --- | --- |
| Duties, cases, emergencies, formats | `assets/content.js` |
| Approved duty order (tables and name search) | `assets/order.js` |
| Extra duties not in the order | `assets/duties.js` |
| Duty order PDF, form PDFs | `docs/`, `docs/forms/` |
| Students appearing, by course code | `assets/students.js` |
| Timetable papers | `assets/timetable.js` (from the final timetable PDF) |
| Session timings, QP flow, overview text | `index.html` |
| Seating for the Block Finder | `assets/seating.js` |
| Colours and layout | `assets/style.css` |

Penalties and timings follow common university practice and UGC guidance. Where the University examination ordinance differs, the ordinance prevails.
