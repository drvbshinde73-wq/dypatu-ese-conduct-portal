/* Students appearing.
   ACTUAL: exact students who appeared, for every session already held, by paper exactly as written in the timetable.
     Key "YYYY-MM-DD|slot" (slot 1 = 9:30, 2 = 12:00, 3 = 2:30); value { "<paper line>": { r: regular, b: backlog } }.
     A paper of a held session that is not listed had no students. { online: true } = held online separately; shown as Online with class strength. Source: the ESE Dec 2026 seating lists (Block Finder).
     After each session, add its counts here.
   CLASS_STUDENTS: class strength by programme and year (from "ATU 2026-2027 UG & PG Student Count", Dec 2026).
     Used only for the regular (Part I) papers of sessions not yet held. "Final Year" = Fourth Year for B.Tech.
     Backlog numbers are not shown for sessions not yet held. */
window.CLASS_STUDENTS = {
  'B. Tech CSE|Second Year': 353, 'B. Tech CSE|Third Year': 175, 'B. Tech CSE|Final Year': 143,
  'B. Tech AIML|Second Year': 332, 'B. Tech AIML|Third Year': 187, 'B. Tech AIML|Final Year': 53,
  'B. Tech Data Science|Second Year': 71, 'B. Tech Data Science|Third Year': 54, 'B. Tech Data Science|Final Year': 28,
  'B. Tech Agricultural Engineering|Second Year': 48, 'B. Tech Agricultural Engineering|Third Year': 51, 'B. Tech Agricultural Engineering|Final Year': 34,
  'B. Tech Food Technology|Second Year': 74, 'B. Tech Food Technology|Third Year': 69,
  'B.Sc. Data Science|Second Year': 27, 'B.Sc. Data Science|Third Year': 17,
  'BCA|Second Year': 73, 'BCA|Third Year': 81,
  'MCA (Plain)|Second Year': 61,
  'M.Sc. Food Science and Technology|Second Year': 27,
  'M.Sc. Organic Chemistry|Second Year': 9,
  'M.Sc. Analytical Chemistry|Second Year': 6,
  'BBA|Second Year': 49, 'BBA|Third Year': 35,
  'MBA|Second Year': 89,
  'MBA-ABM|Second Year': 34,
  'MBA-PHM|Second Year': 27
};
window.ACTUAL = {
  "2026-12-09|1": {
    "BTDS032301 : Applied Statistics": {r: 71, b: 0},
    "BTCSE022301 / BECSE002301 / BTCSE012301 : Data Structure": {r: 0, b: 4},
    "BTAIML002309 : Applied Statistics": {r: 0, b: 26},
    "BTAIML032301 : Applied Statistics": {r: 164, b: 0},
    "BCA022301 : IT Project Management": {r: 73, b: 0},
    "BTCSE032301 : Data Structures": {r: 141, b: 0},
    "MCAP012301 : Machine Learning": {r: 61, b: 0},
    "AE002401 : Tractor and Automotive Engines": {r: 0, b: 4},
    "BTFT012402 : Human Nutrition": {r: 0, b: 3},
    "BBA012401 / BBA022401 : International Business": {r: 0, b: 1},
    "MABM001401 / R0MABM001401 : Introduction to Business Analytics": {r: 0, b: 1},
    "BSDS002301 : Introduction to Data Science": {r: 27, b: 0}
  },
  "2026-12-09|2": {
    "BCA023501 : Machine Learning": {r: 81, b: 0},
    "BSDS003501 : Natural Language Processing": {r: 17, b: 0},
    "BTDS043501 : Ethics for Data Sciences": {r: 56, b: 0},
    "BTAIML043501 : Artificial Neural Networks": {r: 187, b: 0},
    "BTCSE043501 : AWS Cloud Computing-II": {r: 174, b: 0}
  },
  "2026-12-09|3": {
    "BTCSE024701 : MOOC Course – I (Generative AI)": {r: 137, b: 0},
    "BTAIML024701 : MOOC Course – I (Generative AI)": {r: 51, b: 0},
    "BTDS024701 : MOOC Course – I (Generative AI)": {r: 27, b: 0}
  },
  "2026-12-10|1": {
    "AE012302 : Thermodynamics, Refrigeration and Air Conditioning": {r: 49, b: 0},
    "AE002302 : Principles of Agronomy": {r: 0, b: 5},
    "BTFT022301 : Food Biochemistry": {r: 71, b: 0},
    "BTFT012301 : Food Biochemistry": {r: 0, b: 5},
    "FST012301 : Food Quality and Laws": {r: 27, b: 0},
    "ACH002101 : Electrochemical and Radio Analytical Methods of Analysis": {r: 6, b: 0},
    "OCH002101 : Theoretical Organic Chemistry": {r: 8, b: 0},
    "BBA022301 : Fundamentals of HRM": {r: 50, b: 0},
    "MBA012301 : Strategic Management": {r: 89, b: 0},
    "R0MABM001301 : Strategic Management for Agri Business Enterprises": {r: 34, b: 0},
    "MPM001301 : Strategic Management": {r: 27, b: 0},
    "BTCSE022401 : Computer Organization & Architecture": {r: 0, b: 6},
    "BTAIML032401 / BTAIML022401 / BTAIML002401 : Linear Algebra": {r: 0, b: 64},
    "BTDS032401 / BTDS022401 / BEDS002401 : Linear Algebra for Data Science": {r: 0, b: 16},
    "BCA022401 : Programming with C#": {r: 0, b: 1},
    "BCA012401 : Programming with Java": {r: 0, b: 3}
  },
  "2026-12-10|2": {
    "AE003501 : Tractor Systems and Controls": {r: 53, b: 0},
    "BTFT013501 : Food Process Engineering-II": {r: 70, b: 0},
    "BBA023501 : Introduction to Operation & Production Management": {r: 35, b: 0},
    "BCA013601 : C# Programming": {r: 0, b: 5}
  },
  "2026-12-10|3": {
    "AE004701 : Precision Agriculture and System Management": {r: 34, b: 0},
    "BTFT014701 : Current Topics in Food Science and Technology": {r: 35, b: 0}
  },
  "2026-12-11|1": {
    "BTCSE022302 / BTCSE012302 : Design and Analysis of Algorithm": {r: 0, b: 17},
    "BTAIML002302 : Data Structures": {r: 0, b: 2},
    "BCA002302 : Relational Database Management System": {r: 0, b: 2},
    "MCAP002302 : Advance Web Technology": {r: 0, b: 1},
    "AE002404 : Groundwater, Wells and Pumps": {r: 0, b: 3},
    "BBA012402 / BBA022402 : Business Mathematics": {r: 0, b: 2},
    "BSDS002302 : Introduction to Machine Learning": {r: 27, b: 0},
    "MCAP012302 : Advance Web Technology": {r: 61, b: 0},
    "BTDS032302 : Data Structure": {r: 71, b: 0},
    "BTAIML032302 : Data Structure": {r: 164, b: 0},
    "BTCSE032302 : Design and Analysis of Algorithms": {r: 141, b: 0},
    "BCA022302 : Relational Database Management": {r: 73, b: 0}
  },
  "2026-12-11|2": {
    "AE003604 : Minor Irrigation and Command Area Development": {r: 0, b: 2},
    "BTFT013609 : Research Methodology": {r: 0, b: 1},
    "BTDS033502 : Machine Learning Techniques": {r: 0, b: 1},
    "BSDS003502 : Deep Learning": {r: 17, b: 0},
    "BTDS043502 : Machine Learning Techniques": {r: 56, b: 0},
    "BTAIML043502 : Machine Learning Techniques": {r: 185, b: 0},
    "BCA023502 : Mobile Application Development": {r: 81, b: 0},
    "BTCSE043502E1 : Elective – I (Information Network Security) (Self-Learning)": {r: 173, b: 0}
  },
  "2026-12-11|3": {
    "BTCSE024702 : MOOC Course – II (Introduction to Large Language Model)": {r: 143, b: 0},
    "BTAIML024702 : MOOC Course – II (Introduction to Large Language Model)": {r: 51, b: 0},
    "BTDS024702 : MOOC Course – II (Introduction to Large Language Model)": {r: 27, b: 0}
  },
  "2026-12-14|1": {
    "BTCSE022402 : AWS Cloud Computing-I": {r: 0, b: 7},
    "BTAIML032403 : Introduction to Internet of Things": {r: 0, b: 8},
    "BTAIML022403 : Introduction to Big Data": {r: 0, b: 1},
    "BTDS032403 : Internet of Things": {r: 0, b: 1},
    "BSDS002402 : Machine Learning Techniques": {r: 0, b: 2},
    "BCA022402 / BCA012402 / BCA002402 : Programming with Python": {r: 0, b: 1},
    "BTFT012302 : Fruits and Vegetable Processing": {r: 0, b: 1},
    "ACH002102 : Advanced Analytical Techniques": {r: 6, b: 0},
    "OCH002102 : Stereochemistry and Asymmetric Synthesis": {r: 8, b: 0},
    "FST012302 : Advances Analytical Techniques in Food": {r: 27, b: 0},
    "MPM001302 : Drug Regulatory Affairs & Intellectual Property Rights": {r: 27, b: 0},
    "R0MABM001302 : Banking and Financial Services": {r: 34, b: 0},
    "BBA022302 : Management Accounting*": {r: 50, b: 0},
    "AE012305 : Irrigation Engineering": {r: 49, b: 0},
    "BTFT022302 : Fruits and Vegetable Processing": {r: 71, b: 0},
    "MBA012302 : International Business Management": {r: 89, b: 0}
  },
  "2026-12-14|2": {
    "BCA013602 : Mobile Application Development": {r: 0, b: 4},
    "BBA013503 : Research Methodology": {r: 0, b: 1},
    "BBA023502 : Research Methodology": {r: 35, b: 0},
    "AE003504 : Post-Harvest Engineering of Cereals, Pulses and Oil Seeds*": {r: 53, b: 0},
    "BTFT013502 : Food Packaging Technology": {r: 70, b: 0}
  },
  "2026-12-14|3": {
    "AE004705 : Waste and By-products Utilization": {r: 34, b: 0},
    "BTFT014702 : Food Industrial Economics and Management": {r: 35, b: 0}
  },
  "2026-12-15|1": {
    "BTCSE012303 / BECSE002303 / BECSE205 : Object-Oriented Programming using C++": {r: 0, b: 1},
    "BTAIML002303 : Object Oriented Programming using C++": {r: 0, b: 3},
    "BCA002303 / BCA022303 : Object Oriented Programming with C++": {r: 0, b: 3},
    "BCA002303 : Programming Using Java": {r: 0, b: 3},
    "BTFT012401 : Food Process Engineering-I": {r: 0, b: 4},
    "BBA012404 / BBA022403 : Introduction to Strategic Management": {r: 0, b: 2},
    "BSDS002303 : Big Data": {r: 27, b: 0},
    "BCA022303 : Java Programming": {r: 73, b: 0},
    "BTDS032303 : Object Oriented Programming using C++": {r: 71, b: 0},
    "BTAIML032303 : Object Oriented Programming using C++": {r: 154, b: 0},
    "MCAP012303E : Elective – II (Cloud Computing)": {r: 61, b: 0},
    "BTCSE032303 : Object Oriented Programming using C++": {r: 10, b: 0}
  },
  "2026-12-15|2": {
    "AE003606 : Precision Farming Techniques for Protected Cultivation": {r: 0, b: 2},
    "BTFT013602 : Meat, Poultry & Fish Processing Technology": {r: 0, b: 1},
    "BTDS033503 / BTDS003503 : Cloud Computing": {r: 0, b: 1},
    "BTAIML033503 / BTAIML003503 : Cloud Computing": {r: 0, b: 1},
    "BSDS003503 : Internet Of Things": {r: 17, b: 0},
    "BTDS043503 : Cloud Computing": {r: 56, b: 0},
    "BTAIML043503 : Cloud Computing for AI": {r: 185, b: 0},
    "BTCSE043504 : Python Programming": {r: 173, b: 0},
    "BCA023503E : Elective – I (Cyber Security)": {r: 81, b: 0}
  },
  "2026-12-16|1": {
    "AE002308 : Electrical Machines and Power Utilization": {r: 0, b: 1},
    "BTFT012303 : Food Additives and Preservatives": {r: 0, b: 2},
    "BTCSE022403 : Compiler Design": {r: 0, b: 2},
    "BTAIML032404 : Project Management": {r: 0, b: 5},
    "BTAIML022404 : Introduction to Artificial Intelligence": {r: 0, b: 1},
    "BTDS032404 : Project Management": {r: 0, b: 1},
    "BCA022403 : Cloud Computing": {r: 0, b: 2},
    "ACH002103 : Organic Industrial Analysis": {r: 6, b: 0},
    "OCH002103 : Advanced Synthetic Methods in Organic Chemistry": {r: 8, b: 0},
    "FST012303 : Meat, Fish and Poultry Processing Technology": {r: 27, b: 0},
    "MPM001303 : Pharma Logistics and Supply Chain Management": {r: 27, b: 0},
    "MBAH012005 : Performance Management System": {r: 13, b: 0},
    "R0MABM001303 : Agri Logistics and Supply Chain Management": {r: 34, b: 0},
    "BBA022303 : Entrepreneurship Development": {r: 50, b: 0},
    "AE012308 : Electrical Machines and Power Utilization": {r: 49, b: 0},
    "BTFT022303 : Food Additives and Preservatives": {r: 71, b: 0}
  },
  "2026-12-16|2": {
    "BCA013603E : Elective – I (Machine Learning)": {r: 0, b: 2},
    "BBA023503 : Logistics & Supply Chain Management": {r: 35, b: 0},
    "AE003506 : Soil and Water Conservation Engineering": {r: 53, b: 0},
    "BTFT013503 : Nutraceuticals and Functional Foods": {r: 70, b: 0}
  },
  "2026-12-16|3": {
    "AE004703 : Landscape Irrigation Design and Management": {r: 34, b: 0}
  },
  "2026-12-17|1": {
    "BTCSE032304 : Software Quality Assurance and Testing (Self-Learning)": { online: true, r: 141 },
    "BTAIML032304 : Introduction to Artificial Intelligence (Self-Learning)": { online: true, r: 164 },
    "BTDS032304 : Introduction to Data Science (Self-Learning)": { online: true, r: 71 },
    "BTCSE022304 / BECSE002304 / BTCSE012304 / BECSE207 : Software Quality Assurance and Testing": { r: 0, b: 6 },
    "BCA022304 : Design & Implementation of Algorithms": { r: 73, b: 0 },
    "BCA002304 : Design and Implementation of Algorithms": { r: 0, b: 6 },
    "BSDS002304 : Data Structure": { r: 27, b: 0 },
    "MCAP012304 : Mobile Application Development": { r: 61, b: 0 },
    "AE002407 : Applied Electronics and Instrumentation": { r: 0, b: 2 },
    "BTFT012405 : Processing Technology of Cereals, Pulses & Oilseeds": { r: 0, b: 3 },
    "MABM001404 / R0MABM001404 : Food Technology and Processing Management": { r: 0, b: 1 }
  },
  "2026-12-17|2": {
    "MCAS012301 : Prompt Engineering": { online: true, r: 204 },
    "BTCSE043509 : C# .Net": { r: 173, b: 0 },
    "BTCSE023509 : C# Programming": { r: 0, b: 1 },
    "BTAIML043504 : Big Data Analytics": { r: 185, b: 0 },
    "BTDS043504 : Big Data Analytics": { r: 56, b: 0 },
    "BSDS003504 : Research Methodology": { r: 17, b: 0 },
    "BCA023504 : Unstructured Database": { r: 81, b: 0 },
    "AE003608 : Water Harvesting and Soil Conservation Structures": { r: 0, b: 1 },
    "BTFT013604 : New Food Product Development": { r: 0, b: 1 }
  },
  "2026-12-18|1": {
    "AE012306 : Soil Mechanics*": { r: 49, b: 0 },
    "AE002306 : Soil Mechanics*": { r: 0, b: 1 },
    "BTFT022304 : Processing of Milk and Milk Products": { r: 71, b: 0 },
    "BTFT012304 : Processing of Milk and Milk Products": { r: 0, b: 2 },
    "FST012304 : Dairy Technology": { r: 27, b: 0 },
    "ACH002104 : Advanced Spectroscopic Methods": { r: 6, b: 0 },
    "OCH002104 : Advanced Spectroscopic Methods": { r: 8, b: 0 },
    "BBA022304 : Business Law": { r: 50, b: 0 },
    "BBA012305 : Business Law": { r: 0, b: 2 },
    "MBAB012002 : Marketing Analytics": { r: 18, b: 0 },
    "R0MABM001304 : Farm Business Management": { r: 34, b: 0 },
    "MABM001304 : Farm Business Management": { r: 0, b: 1 },
    "MPM001304 : Pharma Industry in International Marketing": { r: 27, b: 0 },
    "BTCSE022404 / BTCSE002404 : Relational Database Management System": { r: 0, b: 16 },
    "BTAIML032405 / BTAIML022405 / BTAIML002405 : Introduction to Machine Learning": { r: 0, b: 15 },
    "BTDS032405 / BTDS022405 / BEDS002405 : Introduction to Machine Learning": { r: 0, b: 1 },
    "BCA022404 : Introduction to Internet of Things": { r: 0, b: 1 }
  },
  "2026-12-18|2": {
    "AE003505 : Drainage Engineering*": { r: 53, b: 1 },
    "BTFT013504 : Food Quality, Safety Standards and Certification": { r: 70, b: 0 },
    "BBAF023001 : Corporate Accounting": { r: 17, b: 0 },
    "BCA013604 : Cyber Security": { r: 0, b: 2 },
    "BCA013607 : Computational Mathematics": { r: 0, b: 25 }
  },
  "2026-12-18|3": {
    "AE004702 : Food Packaging Technology": { r: 34, b: 0 }
  }
};
window.STUDENTS = {};
window.CLASS_BACKLOG = {};
window.CODE_BACKLOG = {};

/* Distinct students (unique PRNs) who have appeared, cumulative up to and including each session.
   From the Block Finder seating (window.SEATING). all = distinct students; reg = with a regular paper;
   back = with a backlog paper; both = with both. Update when the Block Finder adds a session. */
window.UNIQUE = {
  "2026-12-09|1": { all: 576, reg: 537, back: 39, both: 0 },
  "2026-12-09|2": { all: 1066, reg: 1052, back: 39, both: 25 },
  "2026-12-09|3": { all: 1277, reg: 1267, back: 39, both: 29 },
  "2026-12-10|1": { all: 1649, reg: 1628, back: 112, both: 91 },
  "2026-12-10|2": { all: 1796, reg: 1786, back: 116, both: 106 },
  "2026-12-10|3": { all: 1865, reg: 1855, back: 116, both: 106 },
  "2026-12-11|1": { all: 1866, reg: 1855, back: 135, both: 124 },
  "2026-12-11|2": { all: 1867, reg: 1855, back: 138, both: 126 },
  "2026-12-11|3": { all: 1873, reg: 1861, back: 138, both: 126 },
  "2026-12-14|1": { all: 1873, reg: 1861, back: 142, both: 130 },
  "2026-12-14|2": { all: 1876, reg: 1861, back: 145, both: 130 },
  "2026-12-14|3": { all: 1876, reg: 1861, back: 145, both: 130 },
  "2026-12-15|1": { all: 1876, reg: 1861, back: 147, both: 132 },
  "2026-12-15|2": { all: 1876, reg: 1861, back: 147, both: 132 },
  "2026-12-16|1": { all: 1876, reg: 1861, back: 148, both: 133 },
  "2026-12-16|2": { all: 1877, reg: 1861, back: 149, both: 133 },
  "2026-12-16|3": { all: 1877, reg: 1861, back: 149, both: 133 },
  "2026-12-17|1": { all: 1881, reg: 1861, back: 155, both: 135 },
  "2026-12-17|2": { all: 2085, reg: 2065, back: 156, both: 136 },
  "2026-12-18|1": { all: 2085, reg: 2065, back: 164, both: 144 },
  "2026-12-18|2": { all: 2100, reg: 2065, back: 179, both: 144 },
  "2026-12-18|3": { all: 2100, reg: 2065, back: 179, both: 144 }
};
