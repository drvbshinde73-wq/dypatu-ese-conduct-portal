/* Revised Examination Duty Order, ESE Dec 2026.
   Source: Revised Office Order Ref. No. DYP-ATU/EXAM-948A (Revised) dated 10/12/2026 (docs/ESE_Dec2026_Duty_Order_Revised.pdf),
   which supersedes the order dated 07/12/2026.
   The "Find my duties" search on the Roles & Duties tab is built from this file.
   Dates are written as in the order: "09, 10, 15 Dec; 01, 04 Jan" (Dec = 2026, Jan = 2027). "—" = no duty. */

window.ORDER = {
  ref: 'DYP-ATU/EXAM-948A (Revised)',
  date: '10/12/2026',
  pdf: 'docs/ESE_Dec2026_Duty_Order_Revised.pdf',
  subject: 'Revised allotment of examination duties for the conduct of the End Semester Examination (ESE), December 2026.',
  refs: [
    'ESE Time Table, Ref. No. DYP-ATU/Exam/936A dated 01/12/2026.',
    'Approval of the Hon’ble Vice-Chancellor, Ref. No. DYP-ATU/EXAM-948 dated 07/12/2026.',
    'Office Order, Ref. No. DYP-ATU/EXAM-948A dated 07/12/2026.'
  ],
  intro: 'In pursuance of the references cited above, the End Semester Examination (ESE) of Academic Year 2026-27 for the regular and backlog students of SY, TY and Final Year (ODD Semester – Regular & Backlog and EVEN Semester – Backlog) is being conducted from December 09, 2026 (Wednesday) to January 06, 2027 (Wednesday) – 21 examination days, in three sessions daily, as per the approved time table. Frisking at the entry gate stands cancelled. Accordingly, the examination duties allotted vide reference 3 are revised as below, and the faculty members and staff named in Sections A to D of this order are hereby appointed to the duties shown against their names. This order supersedes the order cited at reference 3. These duties are compulsory.',

  spells: [
    { name: 'Spell I', days: 'Day 1 – 8', period: '09/12/2026 to 18/12/2026', dates: '09, 10, 11, 14, 15, 16, 17, 18 Dec' },
    { name: 'Spell II', days: 'Day 9 – 16', period: '19/12/2026 to 30/12/2026', dates: '19, 21, 22, 23, 24, 28, 29, 30 Dec' },
    { name: 'Spell III', days: 'Day 17 – 21', period: '31/12/2026 to 05/01/2027', dates: '31 Dec; 01, 02, 04, 05 Jan' }
  ],
  sessions: [
    ['Session I', '09:30 AM – 11:30 AM', '09:00 AM'],
    ['Session II', '12:00 PM – 02:00 PM', '11:30 AM'],
    ['Session III', '02:30 PM – 04:30 PM', '02:00 PM']
  ],

  /* Faculty-wise office orders (CoE/ESE-Dec 2026/Duty/01–30): full name, designation and order no. for each Section A name. */
  faculty: {
    'Dr. Aniket V. More': ['Dr. Aniket Vasant More', 'I/C Physical Director', '23'],
    'Dr. Mangal A. Patil': ['Dr. Mangal Adagounda Patil', 'Assistant Professor', '30'],
    'Dr. Namita S. Patil': ['Dr. Namita Sharad Patil', 'Assistant Professor', '14'],
    'Dr. Ranjit S. Patil': ['Dr. Ranjit Sambhaji Patil', '', '26'],
    'Dr. Sagar M. Chavan': ['Dr. Sagar Madhukar Chavan', 'Assistant Professor', '16'],
    'Dr. Sarika S. Wandre': ['Dr. Sarika Santu Wandre', '', '28'],
    'Dr. Shankar S. Pujari': ['Dr. Shankar Suryappa Pujari', 'Assistant Professor', '20'],
    'Dr. Shivanand S. Shirkole': ['Dr. Shivanand Shankarrao Shirkole', 'Associate Professor', '13'],
    'Dr. Shrikant D. Bhopale': ['Dr. Shrikant Dnyandeo Bhopale', 'Associate Professor', '07'],
    'Dr. Shubhangi S. Jagtap': ['Dr. Shubhangi Shantanu Jagtap', 'Associate Professor', '19'],
    'Dr. Tanaji R. Bhosale': ['Dr. Tanaji Ramchandra Bhosale', 'Assistant Professor', '15'],
    'Dr. Utkarsh A. Avalekar': ['Dr. Utkarsh Arun Avalekar', 'Assistant Professor', '09'],
    'Dr. Varsha P. Desai': ['Dr. Varsha Prashant Desai', 'Assistant Professor', '11'],
    'Dr. Vidya L. Badadare': ['Dr. Vidya Laxmikant Badadare', 'Assistant Professor', '03'],
    'Dr. Vikramsinh M. Ingale': ['Dr. Vikramsinh Mahadeo Ingale', 'Assistant Professor', '12'],
    'Dr. Yogesh V. Chimate': ['Dr. Yogesh Virupaksha Chimate', 'Assistant Professor', '08'],
    'Mr. Chandramadhav V. Powar': ['Mr. Chandramadhav Vijay Powar', '', '27'],
    'Mr. Digvijay M. Mohite': ['Mr. Digvijay Mohanrao Mohite', 'Assistant Professor', '10'],
    'Mr. Kumar M. Chakre': ['Mr. Kumar Mukund Chakre', '', '29'],
    'Mr. Naresh A. Kamble': ['Mr. Naresh Ashok Kamble', 'Assistant Professor', '02'],
    'Mr. Pradip M. Patil': ['Mr. Pradip Maruti Patil', 'Training and Placement Officer', '25'],
    'Mr. Ravindra S. Kamble': ['Mr. Ravindra Suresh Kamble', 'Assistant Professor', '06'],
    'Mr. Somnath J. Salunkhe': ['Mr. Somnath Janardhan Salunkhe', 'Assistant Professor', '21'],
    'Mr. Vishal H. Pundikar': ['Mr. Vishal Harishchandra Pundikar', 'Assistant Professor', '04'],
    'Mrs. Poonam S. Khade': ['Mrs. Poonam Sandesh Khade', 'Deputy Physical Director', '24'],
    'Prof. (Dr.) Anil T. Gaikwad': ['Prof. (Dr.) Anil Trimbakrao Gaikwad', 'Professor', '18'],
    'Prof. (Dr.) Murali M. Bhupathi': ['Prof. (Dr.) Murali Manohar Bhupathi', 'Professor', '17'],
    'Prof. (Dr.) Sangram T. Patil': ['Prof. (Dr.) Sangram Tukaram Patil', 'Professor', '01'],
    'Prof. (Dr.) Vinayak G. Parale': ['Prof. (Dr.) Vinayak Ganapati Parale', 'Professor', '22'],
    'Prof. (Dr.) Yuvaraj M. Patil': ['Prof. (Dr.) Yuvaraj Mahadeo Patil', 'Professor', '05']
  },
  /* Roles and responsibilities per duty, from the faculty-wise office orders. */
  resp: {
    'Flying Squad': [
      'Report at the start of the allotted session (see table) and remain till it ends; the squad works as a pair.',
      'Visit every block at least once at random times; keep the visit schedule confidential.',
      'Check students (personal checking by a same-gender member only), desks and washrooms, and that supervisors are alert.',
      'Seize unfair means material in front of the block supervisor and prepare the Unfair Means Report jointly; report mass copying to the CoE at once.',
      'Submit the Flying Squad Visit Report to the Office of the CoE immediately after the session.'
    ],
    'Senior Supervisor': [
      'Report at 8:30 am every examination day; stay until Session III answer books are sealed and handed over.',
      'Check every block before each session and allot block supervisors; give relief only after posting a replacement.',
      'Issue question paper packets and answer books block-wise against signature; packets are opened at the start time on camera.',
      'Take a round of every block every 30 minutes; verify every unfair means case on the spot and sign the Unfair Means Report.',
      'Tally answer books and attendance sheets and submit the session records to the Dy. CoE (On-exam) after each session.'
    ],
    'CAP Director': [
      'Receive answer book packets from the Dy. CoE (On-exam) against signature.',
      'Ensure answer books are dummy-coded / masked before assessment.',
      'Allot answer books to examiners and moderators with the model answers and scheme of marking.',
      'Get totals re-checked and marks verified; reseal assessed packets and return them to the strong room the same day.',
      'Submit the CAP daily report to the Dy. CoE (Post-exam); keep assessment and marks strictly confidential.'
    ],
    'Question Paper Printing In-charge': [
      'Print question papers in person, only in the confidential printing room, under the Dy. CoE (Pre-exam).',
      'Print for regular and backlog students plus approved spares; seal packets course-wise and record seal numbers.',
      'Maintain the printing & sealing register; shred spoiled and extra prints the same day.',
      'Hand sealed packets to the strong room against signature; never keep any copy, draft or file.',
      'Carry no mobile phone or storage device into the printing room; keep it locked when not in use.'
    ]
  },

  revision: 'Note: Frisking is cancelled. The officers appointed earlier as Frisking Supervisors (shown in italics) shall function as members of the Flying Squad of the same session and spell, along with the Flying Squad appointed earlier.',

  /* A. Officials and squads, for the whole of each spell. [duty, session (0 = whole spell), Spell I, Spell II, Spell III]
     "~" before a name = former Frisking Supervisor (italics in the order); "(from dd/mm/yyyy)" = from that date. */
  officials: [
    ['Senior Supervisor (Internal)', 0, ['Mr. Chandramadhav V. Powar', 'Dr. Ranjit S. Patil'], ['Mr. Vishal H. Pundikar', 'Mr. Kumar M. Chakre'], ['Dr. Vikramsinh M. Ingale', 'Mr. Pradip M. Patil']],
    ['CAP Director', 0, ['Dr. Shrikant D. Bhopale'], ['Dr. Varsha P. Desai'], ['Mr. Ravindra S. Kamble']],
    ['Question Paper Printing In-charge', 0, ['Dr. Sarika S. Wandre'], ['Mr. Naresh A. Kamble'], ['Dr. Tanaji R. Bhosale']],
    ['Flying Squad', 1, ['Dr. Namita S. Patil', 'Dr. Utkarsh A. Avalekar', '~Mr. Kumar M. Chakre', '~Dr. Aniket V. More'], ['Dr. Sarika S. Wandre', 'Dr. Yogesh V. Chimate', '~Mr. Chandramadhav V. Powar'], ['Dr. Mangal A. Patil', 'Prof. (Dr.) Anil T. Gaikwad', '~Mrs. Poonam S. Khade', '~Dr. Ranjit S. Patil']],
    ['Flying Squad', 2, ['Dr. Varsha P. Desai', 'Prof. (Dr.) Yuvaraj M. Patil', '~Dr. Vikramsinh M. Ingale', '~Mr. Naresh A. Kamble'], ['Dr. Vidya L. Badadare', 'Prof. (Dr.) Sangram T. Patil', '~Mrs. Poonam S. Khade (from 22/12/2026)', '~Dr. Shrikant D. Bhopale'], ['Dr. Shubhangi S. Jagtap', 'Mr. Digvijay M. Mohite', '~Dr. Shankar S. Pujari', '~Dr. Aniket V. More']],
    ['Flying Squad', 3, ['Mr. Ravindra S. Kamble', 'Prof. (Dr.) Vinayak G. Parale', '~Dr. Aniket V. More', '~Dr. Sagar M. Chavan'], ['Dr. Namita S. Patil', 'Dr. Shivanand S. Shirkole', '~Dr. Sagar M. Chavan', '~Dr. Tanaji R. Bhosale'], ['Dr. Vidya L. Badadare', 'Prof. (Dr.) Murali M. Bhupathi', '~Mr. Somnath J. Salunkhe', '~Mr. Vishal H. Pundikar']]
  ],

  /* B.1 Examination clerks, 09/12/2026 – 05/01/2027. [name, designation, duty] */
  /* Examination Section: officers and supporting staff, for the whole examination. [name, duty, designation / section] */
  officeStaff: [
    ['Dr. Gurunath Mote', 'Controller of Examinations (CoE)', 'Office of the Controller of Examinations'],
    ['Dr. Vinayak Shinde', 'Deputy CoE (On-exam)', 'Office of the Controller of Examinations'],
    ['Mr. Abhijit Shinde', 'Deputy CoE (Pre-exam)', 'Office of the Controller of Examinations'],
    ['Mr. Kishor More', 'Deputy CoE (Post-exam)', 'Office of the Controller of Examinations'],
    ['Mr. Vikram Bhoje', 'Supporting staff – answer book cutting, scanning, ERP and office work', 'Examination Section'],
    ['Mr. Nilesh Chaugale', 'Supporting staff – answer book cutting, scanning, ERP and office work', 'Examination Section'],
    ['Mr. Sumit More', 'Supporting staff – answer book cutting, scanning, ERP and office work', 'Examination Section'],
    ['Mrs. Aparna Shelar', 'Supporting staff – answer book cutting, scanning, ERP and office work', 'Examination Section'],
    ['Mr. Abhijit Patil', 'Supporting staff – answer book cutting, scanning, ERP and office work', 'Examination Section'],
    ['Mrs. Anuradha Jadhav', 'Supporting staff – answer book cutting, scanning, ERP and office work', 'Examination Section'],
    ['Mr. Abhishek Jadhav', 'Supporting staff – answer book cutting, scanning, ERP and office work', 'Examination Section']
  ],
  /* Duties changed after the order. [name, new duty, designation] — replaces the person's Section B duty in the search. */
  reassigned: [],

  /* B. Examination conduct duties. [name, designation / department, duty] */
  clerks: [
    ['Mr. Pratik Hambir Shinde', 'Lab Assistant, Agricultural Engineering', 'Clerk – All Sessions'],
    ['Mr. Swapnil Satish Kotkar', 'Technical Assistant, Computer Applications', 'Clerk – All Sessions'],
    ['Ms. Vaishnavi Shrikant Patil', 'Lab Assistant, First Year Engineering', 'Clerk – All Sessions'],
    ['Mr. Siddhesh Sanjay Salokhe', 'Lab Assistant, Food Technology', 'Clerk – All Sessions'],
    ['Mr. Prasad Shivaji Kokate', 'Lab Assistant, Chemistry', 'Submission of answer books to CAP'],
    ['Mr. Dhairyashil Pandurang Mohite', 'Lab Assistant, CSE', 'Online examinations – all online sessions'],
    ['Mr. Vijay Shivaji Kekare', 'Lab Assistant, Food Technology', 'Cutting and scanning of answer books'],
    ['Mr. Viraj Prakash Ubale', 'Clerk, Training & Placement', 'Cutting and scanning of answer books']
  ],

  /* B.2 Peons — separate Marathi office order, Ref. No. DYP-ATU/EXAM-948A (Revised) dated 10/12/2026; whole examination period. [name, assigned work] */
  peonOrder: { ref: 'DYP-ATU/EXAM-948A (Revised)', date: '10/12/2026', pdf: 'docs/ESE_Dec2026_Peon_Order_Revised.pdf' },
  peons: [
    ['Mr. Shubham Sadashiv Chougale', 'Question paper printing'],
    ['Mr. Omkar Chandu Powar', 'Question paper printing'],
    ['Mr. Kedar Ashok Ugale', 'Examination control room and floor management'],
    ['Mr. Sachin Prakash Chavan', 'Examination control room and floor management'],
    ['Mr. Vinayak Hambirrao Sid', 'Examination control room and floor management'],
    ['Mr. Suprim Bhagvan Sarvgode', 'Examination control room and floor management'],
    ['Mr. Uday Shankar Chavan', 'Examination control room and floor management'],
    ['Mr. Bhausaheb Babu Pawar', 'Examination control room and floor management']
  ],
  peonNotes: [
    'Report at the examination centre at least 30 minutes before the first session of each examination day, sign the attendance register with the Senior Supervisor and stay until all examination work of the day is over.',
    'Staff on question paper printing work as instructed by the Question Paper Printing In-charge and keep question papers fully confidential.',
    'Staff on control room and floor management work as instructed by the Senior Supervisor: movement of question papers, answer books and stationery, arrangement of examination halls and all other examination work.',
    'No change or exchange of duty without approval of the Controller of Examinations. In unavoidable circumstances, inform the Senior Supervisor and the Examination Section in writing at once.',
    'Not following the order or remaining absent without permission will be viewed seriously and action will be taken as per University rules.'
  ],

  /* C. Clerks with Flying Squad. [name, designation, Session I, Session II, Session III] */
  squadClerks: [
    ['Mr. Tanveer Shabbir Mujawar', 'Lab Assistant, Mechanical Engg.', '09, 15, 24 Dec', '01, 04 Jan', '16, 21 Dec'],
    ['Mr. Ranveer Shankar Kadam', 'Clerk, Internship & Entrepreneurship', '—', '11, 16, 17, 23, 24, 30 Dec; 02 Jan', '—'],
    ['Mr. Dhiraj S. Patil', 'Senior Clerk', '17, 21, 23 Dec; 01 Jan', '14, 19, 29 Dec; 05 Jan', '11 Dec'],
    ['Ms. Ankita Ananda Bhosale', 'Clerk, Student Section', '—', '09, 15, 18, 21 Dec', '—'],
    ['Mrs. Shrutika Santosh Vharambale', 'Clerk, Student Section', '19, 28 Dec', '22, 31 Dec', '10, 14 Dec'],
    ['Mr. Jaydeep Sanjay Patil', 'Clerk, Student Section', '11, 16, 18, 30 Dec; 02 Jan', '28 Dec', '23 Dec'],
    ['Mr. Shubham Sunil Patil', 'Clerk, Student Section', '14, 22, 29, 31 Dec; 04 Jan', '10 Dec', '18 Dec']
  ],

  /* Frisking team: frisking cancelled; not part of the revised order. */
  frisking: [],

  /* D. Junior supervision. [name, department, Session I 09:30–11:30, Session II 12:00–02:00, Session III 02:30–04:30] */
  junior: [
    ['Mr. Satish Sampatrao Patil', 'Computer Science & Engineering', '09, 10, 15, 17, 18, 21, 23, 30 Dec', '11, 19 Dec; 01 Jan', '09, 14 Dec'],
    ['Mr. Suresh Sugumaran Thevar', 'Computer Science & Engineering', '11, 15, 16, 17, 18, 23, 28 Dec', '09, 17, 19, 21 Dec', '10, 11 Dec'],
    ['Mr. Shrikant Devendra Rathod', 'Computer Science & Engineering', '09, 14, 15, 17, 19 Dec', '11, 17, 18, 21, 23 Dec; 05 Jan', '09, 10 Dec'],
    ['Ms. Nurain Aanis Sayyad', 'Computer Science & Engineering', '10, 11, 14, 16, 17, 19, 21 Dec', '09, 15, 17, 22, 29 Dec', '11 Dec'],
    ['Dr. Amit Jaykumar Chinchawade', 'AI & ML', '09, 11, 17, 19, 21 Dec', '10, 15, 16, 17 Dec; 01 Jan', '11, 14 Dec'],
    ['Mrs. Priti Prasad Shirgaonkar', 'AI & ML', '09, 14, 15, 17, 23 Dec; 04 Jan', '10, 11, 17, 18, 19, 31 Dec', '09 Dec'],
    ['Mr. Rajwardhan Suryakant Todkar', 'AI & ML', '09, 14, 15, 16, 17, 18, 19, 21, 22, 30 Dec', '11, 17 Dec', '09 Dec'],
    ['Ms. Gayatri Sunil Yadav', 'AI & ML', '09, 10, 11, 14, 15, 17, 31 Dec', '17, 19 Dec; 01 Jan', '09, 18 Dec'],
    ['Ms. Disha Dinesh Malgavi', 'AI & ML', '09, 16, 17, 18, 19, 23 Dec; 04 Jan', '11, 15, 19, 30 Dec', '09, 10 Dec'],
    ['Ms. Yogita Namdev Patil', 'AI & ML', '10, 11, 17, 18, 19, 23, 30 Dec', '09, 15, 17 Dec', '11, 14 Dec'],
    ['Ms. Deepali Bhimrao Chavan', 'AI & ML', '09, 10, 11, 15, 16, 17, 18, 21, 28 Dec', '17, 19, 29 Dec', '11 Dec'],
    ['Ms. Ankita Sampatrao Patil', 'AI & ML', '10, 11, 14, 17, 19, 21 Dec', '09, 15, 17, 18, 24, 28 Dec', '11 Dec'],
    ['Mrs. Ashwini Nileshkumar Sawant', 'Data Science', '09, 10, 11, 14, 15, 16, 17, 19 Dec', '17, 28, 30 Dec', '09, 11 Dec'],
    ['Mr. Naren Vijay Sarnaik', 'E&TC', '09, 17 Dec', '11, 15, 19 Dec', '—'],
    ['Mr. Santosh Sarjerao Patil', 'E&TC', '11, 15, 17, 19 Dec', '09 Dec', '—'],
    ['Dr. Pravin Ashok Mane', 'Mechanical', '09, 15, 17 Dec', '11, 19 Dec', '—'],
    ['Dr. Amit Subhash Shelake', 'Mechanical', '11, 17 Dec', '09, 15, 19 Dec', '—'],
    ['Dr. Santosh Suhas Kulkarni', 'Mechanical', '09, 11, 15, 17, 19 Dec', '—', '—'],
    ['Dr. Kanhaiya Pandurang Powar', 'Mechanical', '09, 15, 17, 19 Dec', '11 Dec', '—'],
    ['Mr. Prasad Prakash Prabhu', 'Civil Engineering', '11, 15, 17, 19 Dec', '09 Dec', '—'],
    ['Ms. Radha Ajay Powar', 'Civil Engineering', '09, 11, 15, 17, 19 Dec', '—', '—'],
    ['Dr. Namdev Ananda Patil', 'Computer Application', '09, 15, 16, 17, 19, 21, 23, 28, 30 Dec', '11, 19 Dec; 04 Jan', '—'],
    ['Mr. Raju Shivaji Sawant', 'Computer Application', '09, 17, 18, 21 Dec', '10, 11, 15, 17, 19, 28 Dec; 04 Jan', '09, 14 Dec'],
    ['Mr. Sandip Bhaskar Patil', 'Computer Application', '11, 14, 17, 19, 23 Dec', '09, 10, 15, 17, 18, 31 Dec', '11, 16 Dec'],
    ['Mr. Narendra Vasant Gaikwad', 'Computer Application', '09, 10, 14, 16, 17, 18, 23 Dec', '11, 15, 17, 19, 31 Dec; 04 Jan', '—'],
    ['Mrs. Ashwini Vijay Powar', 'Computer Application', '10, 11, 15, 16, 17, 18 Dec', '09, 14, 17, 19, 28 Dec; 05 Jan', '21 Dec'],
    ['Mr. Prasanna Sharad Karmarkar', 'Computer Application', '11, 16, 17, 18, 19, 21 Dec', '09, 14, 15, 17 Dec; 04 Jan', '11, 23 Dec'],
    ['Mrs. Sunita Shailesh Pawar', 'Computer Application', '09, 11, 17, 18, 19, 21, 31 Dec', '14, 15, 16, 17 Dec; 02 Jan', '09 Dec'],
    ['Mr. Rahul Shivaji Shinde', 'Computer Application', '09, 10, 11, 15, 16, 17, 19, 21, 23, 31 Dec', '14, 19, 28 Dec', '—'],
    ['Mr. Akshay Prakash Ternikar', 'Computer Application', '11, 17, 18, 19, 23, 31 Dec', '09, 10, 15, 16, 17 Dec; 02 Jan', '11 Dec'],
    ['Mrs. Shraddha Indraneel Bhosale', 'Computer Application', '09, 10, 11, 14, 15, 17, 19, 21, 23 Dec; 04 Jan', '16, 19, 30 Dec', '—'],
    ['Mrs. Sukanya Satish Hujare', 'Computer Application', '10, 14, 15, 16, 17, 18, 19, 28 Dec; 02 Jan', '09, 11, 17, 21 Dec', '—'],
    ['Mrs. Kiran Pratik Patil', 'Computer Application', '09, 10, 11, 14, 15, 16, 17, 19, 28 Dec', '18, 19, 21, 23 Dec', '—'],
    ['Ms. Rutuja Akshay Khairmode', 'Computer Application', '09, 10, 14, 15, 17, 19, 21 Dec', '11, 16, 18, 19 Dec', '09 Dec'],
    ['Ms. Srushti Madhukar Patil', 'Computer Application', '09, 10, 14, 15, 16, 17, 18, 19, 23, 28 Dec', '11, 17, 24 Dec', '—'],
    ['Dr. Snehal Pranav Khandekar', 'Food Technology', '09, 11, 15, 17, 19, 23 Dec', '10, 14, 16, 18, 19, 21, 28 Dec', '—'],
    ['Dr. Gopal Madan Solanki', 'Food Technology', '09, 10, 11, 16, 17, 18 Dec', '15, 17, 19, 31 Dec', '10, 14, 21 Dec'],
    ['Mr. Vijay Dinkar Chavan-Patil', 'Food Technology', '09, 17, 19 Dec', '11, 15 Dec', '—'],
    ['Mrs. Shweta Shashikant Pakale', 'Food Technology', '10, 14, 15, 17, 19 Dec', '09, 11 Dec', '—'],
    ['Ms. Sheetal Rajeev Patil', 'Food Technology', '09, 14, 15, 17, 18, 19, 21 Dec', '11, 16, 17, 24, 30 Dec', '—'],
    ['Ms. Smital Shashikant Kamble', 'Food Technology', '09, 10, 11, 14, 16, 17, 19, 31 Dec; 02 Jan', '15, 17, 18, 21 Dec', '—'],
    ['Mr. Sachin Sambhajirao Patil', 'Food Technology', '11, 15, 16, 17, 18, 19, 21 Dec', '09, 10, 14, 22 Dec', '23 Dec'],
    ['Dr. Vikas Jaysing Sawant', 'Chemistry', '15, 16, 17 Dec', '09, 11, 19 Dec', '—'],
    ['Ms. Neha Chandrakant Patil', 'Chemistry', '09, 10, 11, 17, 19 Dec', '15 Dec', '—'],
    ['Dr. Babasaheb Sukhadev Gholap', 'Agricultural Engineering', '09, 10, 11, 15, 16, 17, 18, 19 Dec', '14, 17, 21, 23 Dec', '11 Dec'],
    ['Dr. Pradip Narayan Dalavi', 'Agricultural Engineering', '09, 14, 15, 16, 17, 18, 19, 21, 23, 28 Dec', '11, 22 Dec', '09 Dec'],
    ['Dr. Amol Mininath Gore', 'Agricultural Engineering', '09, 10, 11, 14, 15, 17, 19, 21, 23 Dec', '18, 19 Dec', '09, 11 Dec'],
    ['Dr. Amol Sukhdeo Ghadge', 'Agricultural Engineering', '17, 31 Dec', '09, 10, 11, 14, 15, 16, 18, 19, 21, 23 Dec', '—'],
    ['Dr. Shatrughn Bhagawan Bhusanar', 'Management', '15, 19 Dec', '09, 10, 14, 16, 17, 19, 21, 30 Dec; 02 Jan', '11, 18 Dec'],
    ['Dr. Malati Nikhil Khokle', 'Management', '14, 16, 18, 19, 21, 23, 28, 30 Dec; 01, 02 Jan', '15, 19, 29 Dec', '—'],
    ['Dr. Rohini Vilas Mohite', 'Management', '11, 15, 18, 19 Dec; 01 Jan', '14, 21 Dec; 02 Jan', '09, 10, 16, 23 Dec'],
    ['Mrs. Pushpa Naresh Kashi', 'Management', '11, 14, 18, 19, 21, 28 Dec; 01 Jan', '09, 16, 19, 23, 30 Dec', '10 Dec'],
    ['Mrs. Priyanka Ameya Patil', 'Management', '10, 11, 14, 15, 17, 19, 21, 24 Dec', '09, 16, 17, 18, 23 Dec', '—'],
    ['Ms. Shravani Vishwas Girigosavi', 'Management', '19 Dec; 02 Jan', '10, 15, 17, 19, 22, 24, 31 Dec', '11, 14, 18, 21 Dec'],
    ['Mrs. Meenakshi Sangram Patil', 'Management', '10, 11, 15, 17, 18, 19, 29 Dec', '14, 19, 21, 28 Dec', '09, 16 Dec'],
    ['Mr. Swaraj Subhash Patil', 'Management', '28, 29, 30, 31 Dec; 01, 02, 04 Jan', '05 Jan', '—'],
    ['Dr. Sadashiv Ashokrao Kalyan', 'First Year Engineering', '17 Dec', '09, 11, 15, 19 Dec', '—'],
    ['Dr. Umesh Vilas Shembade', 'First Year Engineering', '09, 11, 15, 17, 19 Dec', '—', '—'],
    ['Mrs. Vaishali Vishal Pawale', 'First Year Engineering', '09, 10, 17, 19 Dec', '11 Dec', '—'],
    ['Ms. Shaheen Sikandar Tamboli', 'First Year Engineering', '11, 15, 17, 19 Dec', '09 Dec', '—'],
    ['Mrs. Jyoti Dinkar Suryawanshi', 'First Year Engineering', '11, 16, 17, 19 Dec', '15 Dec', '—'],
    ['Mrs. Sharon Satish Kale', 'First Year Engineering', '09, 11, 15, 17 Dec', '19 Dec', '—'],
    ['Mrs. Reshma Amir Beg', 'First Year Engineering', '15, 17, 19 Dec', '09, 11 Dec', '—'],
    ['Mr. Ashutosh Madhukar Patil', 'First Year Engineering', '09, 15, 17, 19 Dec', '11 Dec', '—'],
    ['Mr. Jaydeep Tanaji Patil', 'First Year Engineering', '09, 11, 15, 17 Dec', '19 Dec', '—'],
    ['Ms. Mitali Mahesh Patil', 'Integrated UG Program', '09, 11, 15, 17 Dec', '19 Dec', '—'],
    ['Mrs. Priya Chetan Bhosale', 'Integrated UG Program', '17, 19 Dec', '09, 11, 15 Dec', '—'],
    ['Mr. Sachin Prakash Patil', 'Centre for Interdisciplinary Research', '09, 11, 15, 17, 19 Dec', '—', '—'],
    ['Mrs. Smita Dilip Patil', 'First Year Engineering', '09, 11, 15, 17, 19 Dec', '—', '—'],
    ['Mr. Parth Satish Patil', 'E&TC', '09, 11, 15, 17, 19 Dec', '—', '—'],
    ['Mr. Shridhar Shashikant Kharade', 'First Year Engineering', '17, 19, 28 Dec', '09, 11 Dec', '—'],
    ['Mr. Jitendra Kumar', 'First Year Engineering', '17 Dec', '15, 19 Dec', '09, 11 Dec'],
    ['Ms. Sakshi Vasant Patil', 'Computer Science & Engineering', '17, 19 Dec', '11, 15 Dec', '09 Dec'],
    ['Ms. Akanksha Ganesh Katkar', 'Computer Science & Engineering', '09, 11, 17, 18, 19, 21, 28, 31 Dec; 02, 04 Jan', '09, 11, 14, 16, 17, 29 Dec; 01 Jan', '—'],
    ['Mr. Rohan Anil Magdum', 'AI & ML', '17, 28 Dec', '09, 19 Dec', '11 Dec'],
    ['Ms. Snehal Sanjay Patil', 'AI & ML', '17, 19 Dec', '11, 15 Dec', '09 Dec']
  ],

  /* D (Sr. 77–86). On call: report for supervision duty whenever called in advance by the Senior Supervisor, all sessions of all spells. */
  onCall: [
    ['Ms. Utkarsha Nishikant Vadgaonkar', 'AI & ML'],
    ['Mrs. Pooja Abhijit Patil', 'Computer Science & Engineering'],
    ['Ms. Radhika Kashinath Vhanmane', 'AI & ML'],
    ['Mrs. Poonam Hemant Patil', 'Data Science'],
    ['Ms. Sanika Ranjit Patil', 'Computer Applications'],
    ['Mrs. Sangita Ravindra Patil', 'Student Section'],
    ['Mrs. Aishwarya Sanjay Bhoi', 'E&TC'],
    ['Mr. Sumedh Siddharth Kambale', 'E&TC'],
    ['Mr. Siddhesh Sanjay Salokhe', 'Food Technology'],
    ['Ms. Sheya R. Korade', '']
  ],
  onCallNote: 'Report for supervision duty whenever called in advance by the Senior Supervisor, for all sessions of all spells.',
  juniorNote: 'Allotment of a supervision duty does not necessarily mean that the supervisor will be deployed in that session; deployment will be as per the actual requirement on the day. The Senior Supervisor may assign any examination duty to any appointee as per requirement.',

  /* The revised order has no general-instructions section. */
  instructions: [],
  closing: '',
  copyTo: [
    'Office of the Hon’ble Vice-Chancellor',
    'Office of the Registrar',
    'All Deans / Directors / Heads of Departments',
    'All appointees named in this order',
    'Notice board / University website',
    'Office copy'
  ]
};
