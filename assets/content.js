/* Content for the ESE Conduct Portal. Edit text here; layout lives in app.js and style.css. */

window.ROLES = [
  {
    id: 'coe', name: 'COE', full: 'Controller of Examinations', tone: 'c1', count: '1 post',
    report: 'Available on call for every session; visits as needed.',
    groups: [
      ['Authority', [
        'Final authority for the ESE: centres, timetable, duty orders and Flying Squads are approved by the COE.',
        'Constitutes the Lapses Committee and issues final penalty orders.',
        'Orders re-exam, cancellation of a paper or a session, and police complaints in leak or mass-copying cases.',
        'Takes, or recommends, disciplinary action against staff found guilty of a lapse.'
      ]],
      ['Question papers', [
        'Receives moderated sets, finalises one set per course and releases it on the secure system (F-2).',
        'Names an alternate Dy. COE in writing on any day the Dy. COE (Pre-Exam) cannot download.',
        'Decides on any QP error, shortage or suspected leak reported during a session.'
      ]],
      ['Monitoring', [
        'Receives the daily session report (F-11), Flying Squad reports (F-10) and lapse reports (F-8).',
        'Makes surprise visits to halls, the confidential room and the strong room.'
      ]]
    ],
    no: ['Delegating QP set finalisation to anyone else.', 'Deciding a lapse case without a written hearing.']
  },
  {
    id: 'pre', name: 'Dy. COE (Pre-Exam)', full: 'Deputy Controller of Examinations – Pre-Examination', tone: 'c2', count: '1 post',
    report: 'Confidential room 8:00 am on every exam day (QP download); otherwise as required for pre-examination work.',
    groups: [
      ['Time table', [
        'Prepares the programme-wise ESE time table for regular and backlog candidates, avoiding clashes for any candidate.',
        'Gets the time table approved by the COE and publishes it at least 15 days before the first paper.',
        'Issues corrigenda, if any, with the COE\'s approval and informs all Deans and HoDs.'
      ]],
      ['Paper setting', [
        'Obtains the panel of paper setters and moderators for each course and issues confidential appointment letters.',
        'Sends the syllabus, pattern of question paper and model format to paper setters with the due date.',
        'Receives question-paper sets in sealed covers and arranges their moderation.',
        'Hands the moderated sets to the COE in sealed covers for selection; keeps a confidential register of setters and receipt.'
      ]],
      ['Examination blocks and halls', [
        'Identifies examination blocks, halls and laboratories and fixes the seating capacity of each.',
        'Ensures each hall has adequate furniture, lighting, ventilation, drinking water, wall clock and working CCTV.',
        'Assigns block numbers and hall numbers and displays block-wise directions at the entrance.',
        'Earmarks a separate hall for PwD candidates, a sick room, the confidential room and the strong room.'
      ]],
      ['Seating arrangement', [
        'Prepares the hall-wise and block-wise seating arrangement from the final list of eligible candidates.',
        'Seats candidates of the same course apart from one another; mixes programmes in a hall where possible.',
        'Displays the seating plan on notice boards and at block entrances 2 days before the first paper.',
        'Prepares desk-wise seat-number stickers and pastes them before each session.',
        'Shares hall-wise candidate counts with the QP Printing In-charge for printing.'
      ]],
      ['Attendance', [
        'Generates course-wise and hall-wise candidate attendance sheets (seat number, name, photograph, signature column).',
        'Hands attendance sheets to the Dy. COE (On-Exam) for each session.',
        'Compiles session-wise present and absent statements after each session for records and result processing.'
      ]],
      ['Staff and material', [
        'Prepares session-wise duty allotment of Senior Supervisors (2 Internal + 1 External), Junior Supervisors, Frisking staff and Flying Squad (Duty Allotment Register); keeps 10% reserve staff.',
        'Applies the supervision norm: 1 Junior Supervisor for a lab of 20 or a classroom of 30; 2 Junior Supervisors for a hall of 50–60.',
        'Collects F-1 declarations from all staff before the first session.',
        'Arranges answer books, supplements, seals, envelopes and stationery in adequate stock.'
      ]],
      ['Question papers (every exam day)', [
        'Downloads the finalised QPs of all three slots of the day between 8:00 and 8:15 am, before first-year lectures.',
        'Hands the files / printouts to the QP Printing In-charge against signature on F-3 and leaves the system logged off.',
        'If unable to download on any day, informs the COE the previous day so an alternate is named in writing.'
      ]]
    ],
    no: ['Downloading on a personal device or outside the confidential room.', 'Keeping any copy of a question paper.', 'Changing the seating plan after display without the COE\'s written approval.', 'Sharing passwords or OTPs with anyone other than the COE.']
  },
  {
    id: 'on', name: 'Dy. COE (On-Exam)', full: 'Deputy Controller of Examinations – On-Examination (Conduct)', tone: 'c3', count: '1 post',
    report: 'Receives all staff 30 minutes before each session: 9:00 am, 11:30 am, 2:00 pm.',
    groups: [
      ['Conduction of examination', [
        'In charge of the smooth, fair and secure conduct of every session.',
        'Checks staff attendance (Staff Attendance Register); posts reserve staff for absentees so no hall is short.',
        'Briefs the Senior Supervisors (2 Internal + 1 External) and Junior Supervisors 20 minutes before conduction of exam (9:10 am, 11:40 am, 2:10 pm).',
        'Takes a round of every block and hall at least once every 30 minutes.',
        'Handles QP errors, shortages, illness, power failure and other emergencies; informs the COE.'
      ]],
      ['Answer books distribution & collection', [
        'Issues answer books and supplements hall-wise to Junior Supervisors against signature before each session.',
        'Ensures answer books are issued to candidates 15 minutes before (9:15 am, 11:45 am, 2:15 pm).',
        'Ensures answer books are collected, counted and tallied with the attendance sheet at the end of the session.',
        'Ensures used answer books and unused stock reach the Dy. COE (Post-Exam) within 30 minutes after the end (Hall Attendance & Answer-Book Register).'
      ]],
      ['Question-paper distribution', [
        'Receives sealed QP packets from the QP Printing In-charge 20 minutes before (9:10 am, 11:40 am, 2:10 pm), checks seals and signs F-5.',
        'Keeps packets in safe custody until issue.',
        'Issues QP packets hall-wise to Junior Supervisors 10 minutes before (9:20 am, 11:50 am, 2:20 pm) against signature.',
        'Ensures packets are opened in the hall 5 minutes before, in front of 2 candidates (F-6), and papers are given at start time.'
      ]],
      ['Flying Squad', [
        'Receives the Flying Squad, verifies the COE\'s authority letter and gives full access to halls and records.',
        'Acts on every observation of the Flying Squad at once and acknowledges its visit report (F-10).'
      ]],
      ['Frisking Supervisor and team', [
        'Posts a Frisking Supervisor and male and female frisking staff at every entry gate for each session.',
        'Ensures frisking is done with dignity, by same-gender staff, and that no prohibited item enters the block.',
        'Checks the frisking register (F-7) after entry closes.'
      ]],
      ['Lapses', [
        'Verifies every candidate lapse case on the spot and signs F-8 and the seizure memo F-9.',
        'Reports staff lapses on F-13.',
        'Sends all lapse reports with sealed evidence to the COE within 24 hours, for the Lapses Committee.'
      ]],
      ['Reporting', [
        'Sends the daily session report (F-11) to the COE by 5:30 pm.'
      ]]
    ],
    no: ['Sitting in the office for the whole session.', 'Opening any QP packet before its time.', 'Suppressing or settling any lapse case informally.']
  },
  {
    id: 'post', name: 'Dy. COE (Post-Exam)', full: 'Deputy Controller of Examinations – Post-Examination', tone: 'c4', count: '1 post',
    report: 'Receives answer books at the end of each session: 11:30 am, 2:00 pm, 4:30 pm.',
    groups: [
      ['Receipt and custody of answer books', [
        'Receives answer books hall-wise with attendance sheets; tallies with the present count and absentees (Hall Attendance & Answer-Book Register, Answer-Book Receipt & Sealing Register).',
        'Receives lapse-case answer books separately, marked "LAPSE CASE", and keeps them apart.',
        'Seals bundles course-wise within 30 minutes after the end (12:00 noon, 2:30 pm, 5:00 pm) and stores them in the strong room.'
      ]],
      ['Assessment (CAP)', [
        'Arranges coding / dummy numbering of answer books before assessment.',
        'Organises the Central Assessment Programme (CAP) with the CAP Director: examiners, schedule and assessment venue.',
        'Ensures assessment as per the model answers and scheme of marking, within the notified time.',
        'Ensures mark entry, verification of totals and decoding are done without error.'
      ]],
      ['Moderation', [
        'Arranges moderation of a sample of assessed answer books by the moderator for each course.',
        'Applies the moderation outcome as per the University rules before result processing.'
      ]],
      ['Result declaration', [
        'Prepares the result-processing data, tabulation and grade sheets.',
        'Places the results before the competent authority for approval and declares them on the notified date.'
      ]],
      ['Photocopy, re-evaluation and re-moderation', [
        'Receives applications for photocopy of answer books within the notified period and supplies copies.',
        'Arranges re-evaluation by a different examiner and re-moderation where required, as per the University rules.',
        'Declares revised results and updates records and grade sheets.'
      ]],
      ['Records', [
        'Keeps all session records, CCTV footage (at least 90 days) and lapse files ready for the Lapses Committee.',
        'Maintains answer books and records for the retention period prescribed by the University.'
      ]]
    ],
    no: ['Opening a sealed bundle outside CAP.', 'Accepting answer books without counting.', 'Disclosing an examiner\'s or moderator\'s identity or any mark before declaration.']
  },
  {
    id: 'qpc', name: 'QP Printing In-charge', full: 'Question Paper Printing In-charge (faculty)', tone: 'c5', count: '1 post',
    report: 'Confidential room 8:00 am on every exam day; stays for all three printing windows.',
    groups: [
      ['Printing', [
        'Receives downloaded QPs from the Dy. COE (Pre-Exam) on F-3.',
        'Prints slot-wise: 8:15–8:50 am (Slot 1), 10:15–11:00 am (Slot 2), 12:45–1:30 pm (Slot 3).',
        'Prints copies as per hall-wise candidate count + 5% spare; notes printer counter before and after (F-4).',
        'Checks every printed set for pages, clarity and correct course code before packing.'
      ]],
      ['Packing and handover', [
        'Packs hall-wise; labels each packet with course code, slot, hall and number of copies.',
        'Seals and signs across the seal; records in F-4.',
        'Hands sealed packets to the Dy. COE (On-Exam) 20 minutes before conduction of exam: 9:10 am, 11:40 am, 2:10 pm (F-5).',
        'Shreds spoiled or extra prints at once and records the count.'
      ]]
    ],
    no: ['Carrying a mobile, pen drive or bag into the confidential room.', 'Printing outside the confidential room or on any other printer.', 'Discussing any paper with anyone.']
  },
  {
    id: 'jr', name: 'Junior Supervisor', full: 'Junior Supervisor (hall / lab supervisor)', tone: 'c6', count: '1 or 2 per hall',
    report: '30 minutes before conduction of exam: 9:00 am, 11:30 am, 2:00 pm.',
    groups: [
      ['How many per hall', [
        'Lab of 20 candidates or classroom of 30 candidates: 1 Junior Supervisor.',
        'Hall of 50 or 60 candidates: 2 Junior Supervisors.',
        'Senior supervision in every session: 2 Internal Senior Supervisors + 1 External Senior Supervisor.',
        'Where a hall has only 1 Junior Supervisor, a Senior Supervisor or the Dy. COE (On-Exam) acts as second witness.'
      ]],
      ['Before the paper', [
        'Deposits mobile and gadgets and checks the hall by 20 minutes before (9:10 am, 11:40 am, 2:10 pm).',
        'Checks the hall: desks, walls, floor; removes any written material.',
        'Seats candidates as per seating plan; verifies hall ticket and ID card against face and seating plan.',
        'Distributes answer books 15 minutes before (9:15 am, 11:45 am, 2:15 pm) and signs each answer book after verification.',
        'Collects the QP packet from the Dy. COE (On-Exam) 10 minutes before; opens it at 5 minutes before in front of 2 candidates (F-6).'
      ]],
      ['During the paper', [
        'Distributes papers exactly at start time (9:30 am, 12:00 noon, 2:30 pm).',
        'Moves around the hall throughout; watches for chits, devices and exchange of material.',
        'Keeps the hall attendance sheet and answer-book account; marks absentees in red.',
        'Issues supplements against signature; allows washroom visits one at a time, timed.',
        'Announces 30 and 10 minutes left (11:00 / 11:20 am; 1:30 / 1:50 pm; 4:00 / 4:20 pm).',
        'No candidate leaves before 1 hour (10:30 am, 1:00 pm, 3:30 pm).',
        'Never leaves the hall unattended; leaves only after written relief from the Dy. COE (On-Exam).'
      ]],
      ['After the paper', [
        'Collects answer books before anyone leaves the seat; counts them twice.',
        'Hands answer books, attendance sheet and unused stock to the Dy. COE (Post-Exam) and records them in the Hall Attendance & Answer-Book Register.'
      ]]
    ],
    no: ['Mobile phone in the hall, even switched off.', 'Supervising a hall where a relative appears.', 'Chatting with other faculty beyond duty matters.', 'Reading, sleeping, sitting continuously, or leaving the hall unattended.', 'Explaining any question or helping any candidate.']
  },
  {
    id: 'senior', name: 'Senior Supervisors', full: '2 Internal Senior Supervisors + 1 External Senior Supervisor (every session)', tone: 'c7', count: '2 Internal + 1 External', pending: true,
    report: '30 minutes before conduction of exam: 9:00 am, 11:30 am, 2:00 pm.', groups: [], no: []
  },
  {
    id: 'frisk', name: 'Frisking Supervisor & Staff', full: 'Frisking Supervisor (teaching) with non-teaching frisking staff', tone: 'c8', count: '1 supervisor + 2–4 staff per gate',
    report: 'Supervisor and staff: 30 minutes before conduction of exam (9:00 am, 11:30 am, 2:00 pm).',
    groups: [
      ['Team', [
        'Frisking Supervisor (teaching faculty) leads each entry gate.',
        'Non-teaching staff: at least one man for male candidates and one woman for female candidates at every gate, for the full entry period.',
        'If no woman is available, female candidates wait until one arrives; the Dy. COE (On-Exam) arranges one immediately.'
      ]],
      ['Frisking rules', [
        'Frisking starts 30 minutes before (9:00 am, 11:30 am, 2:00 pm) and closes at last entry, 30 minutes after start (10:00 am, 12:30 pm, 3:00 pm).',
        'Female candidates are frisked only by female staff, behind a screen or in a closed enclosure; male candidates only by male staff.',
        'Pat-down over clothes and visual check only; hand-held metal detector where provided.',
        'Religious items (turban, kara, hijab, burqa, mangalsutra) are respected and checked privately by same-gender staff.',
        'Not allowed inside: mobile, smartwatch, earphones, Bluetooth device, chits, books, bags, programmable calculator.',
        'Item found at the gate is not a candidate lapse: deposit, warn and record in F-7. Refusal to be frisked = entry denied, reported to Dy. COE (On-Exam).',
        'Staff entering the block, including supervisors, are checked for mobiles too.'
      ]]
    ],
    no: ['Removing clothing or touching private areas.', 'Comments on body, dress, caste or religion.', 'Frisking staff carrying their own mobiles while on duty.']
  },
  {
    id: 'squad', name: 'Flying Squad', full: 'Flying Squad: 1 male senior staff + 1 female senior staff + 1 clerk', tone: 'c9', count: '2 members + 1 clerk',
    report: 'Unannounced; at least one visit to every session. Reports directly to the COE.',
    groups: [
      ['Visit', [
        'Duty order and visit schedule are confidential; carry the COE’s authority letter and show it on arrival.',
        'Sign the visitor register with time in and time out.',
        'Visit every hall at least once per session; enter quietly.',
        'Female candidates are checked only by the female member; male candidates only by the male member.'
      ]],
      ['Check', [
        'Candidates, desks, washrooms, corridors and the area around the building.',
        'Staff: presence, mobile use, chatting, reading, halls left unattended.',
        'Records: attendance sheets, seating plan, answer-book account, CCTV working.',
        'The clerk writes the report, seizure memos and statements on the spot.'
      ]],
      ['Report', [
        'Prepare F-8 and F-9 jointly with the hall supervisors for every lapse case found.',
        'Mass copying or staff involvement: inform the COE at once by phone, then in writing.',
        'Submit the visit report (F-10) to the COE the same day.'
      ]]
    ],
    no: ['Accepting hospitality, gifts or transport from anyone on duty.', 'Removing a candidate without recording the case.']
  },
  {
    id: 'cap', name: 'CAP Director', full: 'Director, Central Assessment Programme (CAP)', tone: 'c4', count: 'Duties awaiting approval', pending: true,
    report: 'To be published after approval.', groups: [], no: []
  }
];

window.CASES = [
  ['minor', 'Talking, looking around, minor disturbance', 'Oral warning; change seat if repeated', 'Warning, noted in hall diary'],
  ['moderate', 'Chit / notes / book found, not used', 'Seize; lapse report', 'Cancellation of that paper'],
  ['moderate', 'Copying from chit, book, notes, body or desk writing', 'Seize; fresh answer book; lapse report', 'Cancellation of that paper; may extend to all papers of the session'],
  ['moderate', 'Copying from or exchanging with another candidate', 'Seize both answer books; lapse report for both', 'Cancellation of that paper for both'],
  ['moderate', 'Mobile / smartwatch / earphone found (switched off)', 'Seize; lapse report', 'Cancellation of that paper'],
  ['serious', 'Device in use: messaging, photographing paper, receiving answers', 'Seize device (do not unlock or delete); lapse report; inform Dy. COE (On-Exam)', 'Cancellation of the whole session + debar 1–2 sessions; police complaint if paper leaked'],
  ['serious', 'Swallowing, tearing or destroying evidence', 'Record with witnesses; lapse report', 'Cancellation of the whole session + debar 1 session'],
  ['serious', 'Writing answers on question paper and passing it out', 'Seize; lapse report', 'Cancellation of the whole session'],
  ['serious', 'Taking answer book or blank answer book out of hall', 'lapse report; recover if possible', 'Cancellation of the whole session + debar'],
  ['serious', 'Smuggling written sheets or supplements in or out', 'Seize; lapse report', 'Cancellation of the whole session + debar 1–2 sessions'],
  ['moderate', 'Appeal, money promise, phone number or identity marks in answer book', 'Mark the page; lapse report', 'Cancellation of that paper; bribe offer = whole session'],
  ['grave', 'Impersonation (someone else writing)', 'Detain both; seize hall ticket and ID; inform police', 'Cancellation of all papers; debar 3+ years; police case for both'],
  ['grave', 'Forged hall ticket, ID or document', 'Detain; seize; inform police', 'Cancellation of all papers; debar; police case'],
  ['moderate', 'Refusal to obey supervisor or hand over material', 'Record with witnesses; lapse report', 'Cancellation of that paper or more'],
  ['serious', 'Abuse, threats or intimidation of staff', 'Record; Dy. COE (On-Exam) informs police if needed', 'Cancellation of the whole session + debar 2+ sessions'],
  ['grave', 'Assault or violence on staff, damage to property', 'Remove from hall; police complaint at once', 'Cancellation of all papers; debar 3+ years; criminal case'],
  ['moderate', 'Leaving before 1 hour or without returning answer book', 'Record; lapse report', 'Cancellation of that paper'],
  ['grave', 'Mass copying (whole hall or group)', 'Inform Dy. COE (On-Exam) and COE at once; record each candidate', 'Cancellation of that paper for the hall; re-exam; action on staff'],
  ['serious', 'Outsiders helping from windows or outside', 'Inform Dy. COE (On-Exam); police if needed; record candidates helped', 'Cancellation for candidates involved; FIR against outsiders'],
  ['grave', 'Possessing or sharing a leaked question paper', 'Seize; inform Dy. COE (On-Exam) and COE at once', 'Cancellation of all papers; debar; police case'],
  ['serious', 'Under influence of alcohol / drugs, or carrying a weapon', 'Deny entry or remove; inform police', 'Cancellation of that paper or session; police action']
];

window.STAFF_LAPSES = [
  ['Absent from duty without permission', 'Written explanation; show-cause notice; entry in service record'],
  ['Late reporting (repeated)', 'Warning; show-cause on repeat'],
  ['Carrying or using a mobile in the hall', 'Seize; written report; show-cause; removal from exam duty'],
  ['Chatting, reading, sleeping, leaving hall unattended', 'Immediate replacement; written report (F-13); show-cause'],
  ['Ignoring or hiding a lapse case', 'Removal from duty; disciplinary inquiry'],
  ['Helping candidates (dictating, showing answers, allowing exchange)', 'Immediate removal; FIR where applicable; debar from exam work 3–5 years'],
  ['Leaking a question paper or answers', 'Police complaint; suspension; inquiry; debar from all exam work'],
  ['Tampering with answer books, seating, attendance or records', 'Suspension; inquiry; police complaint'],
  ['QP printed, copied or carried outside the confidential room', 'Immediate removal; inquiry; police complaint if any copy is out'],
  ['Harassment or improper frisking of candidates', 'Immediate removal; complaint to ICC / police as applicable; disciplinary action'],
  ['Duty in a hall with a relative, not declared', 'Removal; inquiry into results of that hall'],
  ['Accepting gifts, money or favours', 'Suspension; police complaint (anti-corruption)']
];

window.EMERGENCIES = [
  ['Wrong paper / wrong packet', 'Do not distribute. Inform Dy. COE (On-Exam), who contacts the COE; record the delay.', 'qp'],
  ['Printing error / missing question', 'Supervisor informs Dy. COE (On-Exam) only; no explanation to candidates. COE decides; correction announced the same way in all halls.', 'qp'],
  ['Shortage of question papers', 'QP Printing In-charge prints extra in the confidential room only on written order of Dy. COE (On-Exam); counted and recorded.', 'qp'],
  ['Seal found broken', 'Do not use the packet. Use a spare sealed packet; inform COE; record on F-5.', 'qp'],
  ['Suspected paper leak', 'Stop issue; seal remaining packets; inform COE and police immediately.', 'danger'],
  ['Candidate falls ill', 'First aid / doctor. Time lost is not compensated unless the COE allows. Record time out and in; escort if leaving.', 'care'],
  ['Candidate arrives late', 'Admit only up to 30 minutes after start (10:00 am, 12:30 pm, 3:00 pm); no extra time; record.', 'time'],
  ['No hall ticket', 'Admit provisionally only on Dy. COE (On-Exam)’s written order with identity proof and undertaking.', 'time'],
  ['Name not in list / wrong seat', 'Do not refuse entry. Dy. COE (On-Exam) verifies, records and gives a provisional seat.', 'time'],
  ['Candidate with disability', 'Extra time of 20 minutes per hour (40 minutes for 2 hours) and scribe only as approved; separate hall; record.', 'care'],
  ['Pregnant / nursing / medical device', 'Allow as approved; record.', 'care'],
  ['Power failure', 'Emergency lighting; supervisors stay alert. Extra time only by Dy. COE (On-Exam)’s written decision.', 'time'],
  ['Fire, earthquake, flood', 'Evacuate calmly; papers face down; carry answer books only if safe; secure later; report to COE.', 'danger'],
  ['Disturbance / outsiders', 'Close gates; inform police; continue the exam unless unsafe.', 'danger'],
  ['Death or serious incident', 'Stop exam in that hall if needed; inform police, family and COE; full record.', 'danger'],
  ['Supervisor ill or absent', 'Dy. COE (On-Exam) posts reserve staff at once; the hall is never unattended.', 'time'],
  ['CCTV failure', 'Record time; report to Dy. COE (On-Exam); extra supervisor in that hall till repaired.', 'qp']
];

/* Formats. Each: [id, title, who fills, html body] */
const L = n => '<span class="line">' + '&nbsp;'.repeat(n) + '</span>';
const head = cols => '<table class="ftab"><thead><tr>' + cols.map(c => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + ('<tr>' + cols.map(() => '<td></td>').join('') + '</tr>').repeat(6) + '</tbody></table>';
const kv = rows => '<table class="ftab kv"><tbody>' + rows.map(r => '<tr><th>' + r + '</th><td></td></tr>').join('') + '</tbody></table>';
const sig = names => '<div class="sigs">' + names.map(n => '<div><span></span>' + n + '</div>').join('') + '</div>';
const meta = '<div class="fmeta"><div>Date: ' + L(18) + '</div><div>Slot: 9:30 / 12:00 / 2:30</div><div>Hall / Block: ' + L(14) + '</div></div>';

window.FORMS = [
  ['F-1', 'Declaration by examination staff', 'Every person on duty, before first session',
    '<p>I, ' + L(40) + ' (Name), ' + L(30) + ' (Designation / Department), declare that:</p><ol><li>None of my relatives (spouse, son, daughter, brother, sister or other close relative) is appearing in the ESE Dec 2026. If any is appearing: Name ' + L(24) + ' Seat No. ' + L(12) + ' Relation ' + L(14) + '.</li><li>I will not accept duty in a hall where a relative appears.</li><li>I will keep all examination matters confidential and obey the ESE rules.</li></ol>' + sig(['Signature', 'Date'])],
  ['F-2', 'QP set finalisation and release', 'COE',
    head(['Date of exam', 'Slot', 'Course code', 'Set selected', 'Released at (time)', 'Released to', 'COE sign']) + '<p class="small">Set selection is confidential; this register stays with the COE.</p>'],
  ['F-3', 'QP download and handover register', 'Dy. COE (Pre-Exam) → QP Printing In-charge',
    head(['Date', 'Slot', 'Course codes downloaded', 'Download time', 'No. of files', 'Handed to QP Printing In-charge at', 'Dy. COE (Pre) sign', 'QP Printing In-charge sign']) + '<p class="small">Alternate downloader (if any), with COE’s written order no.: ' + L(30) + '</p>'],
  ['F-4', 'QP printing and packet register', 'QP Printing In-charge',
    head(['Course code', 'Slot', 'Hall', 'Candidates', 'Copies printed', 'Spare (5%)', 'Spoiled & shredded', 'Printer counter start / end', 'Packet no.', 'Sealed at']) + sig(['QP Printing In-charge', 'Dy. COE (Pre-Exam)'])],
  ['F-5', 'Sealed QP packet handover and hall issue', 'QP Printing In-charge → Dy. COE (On-Exam) → Junior Supervisor',
    head(['Packet no.', 'Course code', 'Hall', 'Seal intact (Y/N)', 'Received by Dy. COE (On) at', 'Issued to hall at', 'Junior Supervisor sign']) + sig(['QP Printing In-charge', 'Dy. COE (On-Exam)'])],
  ['F-6', 'QP packet opening certificate (in hall)', 'Junior Supervisor(s) with 2 candidates',
    meta + '<p>Certified that the sealed packet of course code ' + L(20) + ' containing ' + L(6) + ' copies was shown to the candidates with its seal intact and opened at ' + L(10) + ' in our presence.</p>' + kv(['Candidate 1: Seat No. and sign', 'Candidate 2: Seat No. and sign', 'Copies used', 'Copies returned unused']) + sig(['Junior Supervisor', 'Junior Supervisor 2 / Senior Supervisor'])],
  ['F-7', 'Frisking register', 'Frisking Supervisor',
    meta + head(['Gate', 'Time', 'Seat No.', 'Candidate name', 'M / F', 'Item found', 'Action (deposited / entry denied)', 'Frisked by (name, sign)', 'Candidate sign']) + sig(['Frisking Supervisor'])],
  ['F-8', 'Candidate lapse report', 'Supervisors, Dy. COE (On-Exam), Flying Squad',
    '<h4>Part A — Report</h4>' + kv(['Candidate name', 'Seat No. / PRN', 'Programme, course code', 'Date, slot, hall', 'Time of detection', 'Detected by', 'Case no. (Lapses table)', 'Material found and how used', 'Old answer book no. / fresh answer book no.', 'Behaviour of candidate']) + '<h4>Part B — Candidate’s statement (own handwriting)</h4><div class="box"></div><p class="small">If refused: write "Refused to give statement" and get two witnesses to sign.</p><h4>Part C — Signatures</h4>' + sig(['Junior Supervisor', 'Junior Supervisor 2 / Senior Supervisor', 'Flying Squad (if any)', 'Dy. COE (On-Exam)', 'Candidate'])],
  ['F-9', 'Seizure memo', 'Supervisor or Flying Squad',
    meta + head(['Sr.', 'Item seized (description, pages, make of device)', 'Quantity', 'Sealed in envelope no.']) + '<p>Seized from: Name ' + L(28) + ' Seat No. ' + L(14) + ' Time ' + L(10) + '</p>' + sig(['Seized by', 'Witness 1', 'Witness 2', 'Candidate'])],
  ['F-10', 'Flying Squad visit report', 'Flying Squad (clerk writes)',
    kv(['Date / slot / time in – time out', 'Male member', 'Female member', 'Clerk', 'Halls visited', 'CCTV working (Y/N)', 'Staff lapses found (name, duty, nature)', 'Lapse cases found (seat nos.)', 'General remarks']) + sig(['Male member', 'Female member', 'Clerk', 'Dy. COE (On-Exam) acknowledgment'])],
  ['F-11', 'Daily session report to COE', 'Dy. COE (On-Exam), by 5:30 pm',
    head(['Slot', 'Courses', 'Allotted', 'Present', 'Absent', 'Lapse cases', 'Senior Supervisors present (Int / Ext)', 'Staff absent / late', 'Incidents', 'Answer books to Post-Exam']) + '<p>Remarks: ' + L(60) + '</p>' + sig(['Dy. COE (On-Exam)', 'Received: COE office'])],
  ['F-12', 'Incident / emergency report', 'Dy. COE (On-Exam)',
    meta + kv(['Nature of incident', 'Persons involved', 'Action taken (with times)', 'Exam time lost', 'Extra time given and authority', 'Police / medical informed (Y/N, time)', 'COE informed at']) + sig(['Reported by', 'Dy. COE (On-Exam)'])],
  ['F-13', 'Staff lapse report', 'Dy. COE (On-Exam) or Flying Squad',
    kv(['Staff name and designation', 'Duty (hall / gate / room)', 'Date, slot, time', 'Lapse and description', 'Witnesses', 'Evidence (seized mobile, CCTV time)', 'Immediate action (replaced / relieved)']) + sig(['Reported by', 'Dy. COE (On-Exam)', 'Forwarded to COE on'])],
  ['F-14', 'Examination Duty Adjustment Form', 'Appointee seeking the change, before the duty date; approved by the COE',
    '<p class="small">Ref.: Office Order No. DYP-ATU/EXAM-948A dated 07/12/2026. No change, exchange or adjustment of duty is permitted without this form, duly approved by the Controller of Examinations. Submit it to the Examination Section at least one working day before the duty, except in an emergency.</p>' +
    '<h4>Part A — Appointee who cannot attend</h4>' + kv(['Name', 'Designation / Department', 'Mobile no.', 'Duty allotted (Junior Supervisor / Frisking / Clerk / Peon / other)', 'Date(s) of duty', 'Session(s): I (09:30) / II (12:00) / III (02:30)', 'Reason for adjustment (attach proof, if any)']) +
    '<h4>Part B — Substitute (willing to take the duty)</h4>' + kv(['Name', 'Designation / Department', 'Mobile no.', 'Own duties already allotted on that date (if any)', 'In exchange, the appointee will take the substitute’s duty on (date / session), if applicable']) +
    '<p>I agree to perform the above duty in place of the appointee and will abide by the instructions in the duty order.</p>' + sig(['Appointee', 'Substitute', 'Head of Department']) +
    '<h4>Part C — Office use</h4>' + kv(['Recommended by Senior Supervisor (Y/N, remarks)', 'Dy. COE (Pre-Exam): duty register updated on']) +
    '<p><b>Approved / Not approved</b></p>' + sig(['Senior Supervisor', 'Dy. COE (Pre-Exam)', 'Controller of Examinations']) +
    '<p class="small">Adjustment of duty without this approved form will be reported to the Lapses Committee chaired by the Hon’ble Vice-Chancellor.</p>']
];
