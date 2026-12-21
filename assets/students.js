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
/* Student counts per paper for every session: QP Pre-Check Sheet, ESE Dec 2026 (Juno present-student status).
   r = regular, b = backlog (2023 + 2024 batches). Online papers keep the actual online count from the Block Finder.
   The QP sheet row "BCA002303/BCA022303 OOP with C++" (15 Dec, Session I) repeats the Java Programming figures and is not counted again. */
window.ACTUAL = {
  "2026-12-09|1": {
    "BTCSE032301 : Data Structures": { r: 141, b: 0 },
    "BTCSE022301 / BECSE002301 / BTCSE012301 : Data Structure": { r: 0, b: 7 },
    "BTAIML032301 : Applied Statistics": { r: 166, b: 22 },
    "BTAIML002309 : Applied Statistics": { r: 0, b: 4 },
    "BTAIML002301 : Transform Calculus, Fourier Series and Numerical Transformation": { r: 0, b: 0 },
    "BTDS032301 : Applied Statistics": { r: 71, b: 6 },
    "BTDS002301 : Transform Calculus, Fourier Series and Numerical": { r: 0, b: 0 },
    "BSDS002301 : Introduction to Data Science": { r: 27, b: 0 },
    "BCA022301 : IT Project Management": { r: 73, b: 0 },
    "BCA002301 : IT Project Management": { r: 0, b: 0 },
    "MCAP012301 : Machine Learning": { r: 61, b: 0 },
    "MCAP002301 / MCA002302 : Machine Learning": { r: 0, b: 0 },
    "AE002401 : Tractor and Automotive Engines": { r: 0, b: 4 },
    "BTFT012402 : Human Nutrition": { r: 0, b: 3 },
    "BBA012401 / BBA022401 : International Business": { r: 0, b: 1 },
    "MABM001401 / R0MABM001401 : Introduction to Business Analytics": { r: 0, b: 1 }
  },
  "2026-12-09|2": {
    "BTCSE043501 : AWS Cloud Computing-II": { r: 173, b: 0 },
    "BTCSE023501 : AWS Cloud Computing-II": { r: 0, b: 1 },
    "BTAIML043501 : Artificial Neural Networks": { r: 185, b: 0 },
    "BTAIML033501 : Artificial Neural Network": { r: 0, b: 0 },
    "BTDS043501 : Ethics for Data Sciences": { r: 56, b: 0 },
    "BTDS033501 / BTDS002309 : Ethics for Data Science": { r: 0, b: 0 },
    "BSDS003501 : Natural Language Processing": { r: 17, b: 0 },
    "BCA023501 : Machine Learning": { r: 81, b: 0 },
    "BCA003505 : Machine Learning": { r: 0, b: 0 },
    "BCA003505 : E-Commerce Technology": { r: 0, b: 0 },
    "AE003603 : Food Quality, Safety Standards & Certification": { r: 0, b: 0 },
    "BTFT013603 : Food Biotechnology": { r: 0, b: 1 },
    "BBAF013001 : Corporate Accounting": { r: 0, b: 2 },
    "MBA002401 / MBA012401 : Evolution of Business Enterprises from Asia": { r: 0, b: 0 }
  },
  "2026-12-09|3": {
    "BTCSE024701 : MOOC Course – I (Generative AI)": { r: 137, b: 0 },
    "BTCSE034701 : MOOC – I (Generative AI)": { r: 0, b: 0 },
    "BTAIML024701 : MOOC Course – I (Generative AI)": { r: 51, b: 0 },
    "BTAIML034701 : MOOC – I (Generative AI)": { r: 0, b: 0 },
    "BTDS024701 : MOOC Course – I (Generative AI)": { r: 0, b: 0 },
    "BTDS034701 : MOOC – I (Generative AI)": { r: 27, b: 0 }
  },
  "2026-12-10|1": {
    "AE012302 : Thermodynamics, Refrigeration and Air Conditioning": { r: 49, b: 0 },
    "AE002302 : Principles of Agronomy": { r: 0, b: 5 },
    "BTFT022301 : Food Biochemistry": { r: 71, b: 0 },
    "BTFT012301 : Food Biochemistry": { r: 0, b: 5 },
    "FST012301 : Food Quality and Laws": { r: 27, b: 0 },
    "ACH002101 : Electrochemical and Radio Analytical Methods of Analysis": { r: 6, b: 0 },
    "OCH002101 : Theoretical Organic Chemistry": { r: 8, b: 0 },
    "BBA022301 : Fundamentals of HRM": { r: 50, b: 0 },
    "BBA012301 : Fundamentals of HRM": { r: 0, b: 0 },
    "MBA012301 : Strategic Management": { r: 89, b: 0 },
    "MBA002301 : Strategic Management": { r: 0, b: 0 },
    "R0MABM001301 : Strategic Management for Agri Business Enterprises": { r: 34, b: 0 },
    "MABM001301 : Strategic Management for Agri Business Enterprises": { r: 0, b: 0 },
    "MPM001301 : Strategic Management": { r: 27, b: 0 },
    "BTCSE022401 : Computer Organization & Architecture": { r: 0, b: 7 },
    "BTCSE002401 : Design and Analysis of Algorithm": { r: 0, b: 0 },
    "BTAIML032401 / BTAIML022401 / BTAIML002401 : Linear Algebra": { r: 0, b: 64 },
    "BTDS032401 / BTDS022401 / BEDS002401 : Linear Algebra for Data Science": { r: 0, b: 16 },
    "BSDS002401 : Information Security": { r: 0, b: 0 },
    "BCA022401 : Programming with C#": { r: 0, b: 1 },
    "BCA012401 : Programming with Java": { r: 0, b: 3 },
    "BCA002401 : Web Technology": { r: 0, b: 0 },
    "MCA002401 : .Net Programming": { r: 0, b: 0 }
  },
  "2026-12-10|2": {
    "AE003501 : Tractor Systems and Controls": { r: 53, b: 1 },
    "BTFT013501 : Food Process Engineering-II": { r: 70, b: 0 },
    "BBA023501 : Introduction to Operation & Production Management": { r: 35, b: 0 },
    "BBA013501 : Introduction to Operation & Production Management": { r: 0, b: 0 },
    "BTCSE023601 : Dev Ops Development": { r: 0, b: 0 },
    "BTCSE003601 : Machine Learning": { r: 0, b: 0 },
    "BTAIML033601 : Deep Learning": { r: 0, b: 0 },
    "BTAIML023601 / BTAIML003601 : Machine Learning Techniques": { r: 0, b: 0 },
    "BTDS033601 / BTDS023601 / BTDS003601 : Deep Learning / Machine Learning Techniques": { r: 0, b: 0 },
    "BCA013601 : C# Programming": { r: 0, b: 5 },
    "BCA003601 : Data Science": { r: 0, b: 0 },
    "MBA002402 / MBA012402 : Entrepreneurship Development": { r: 0, b: 0 }
  },
  "2026-12-10|3": {
    "AE004701 : Precision Agriculture and System Management": { r: 34, b: 0 },
    "BTFT014701 : Current Topics in Food Science and Technology": { r: 36, b: 0 }
  },
  "2026-12-11|1": {
    "BTCSE032302 : Design and Analysis of Algorithms": { r: 141, b: 0 },
    "BTCSE022302 / BTCSE012302 : Design and Analysis of Algorithm": { r: 0, b: 18 },
    "BTAIML032302 : Data Structure": { r: 166, b: 1 },
    "BTAIML002302 : Data Structures": { r: 0, b: 1 },
    "BTDS032302 : Data Structure": { r: 71, b: 0 },
    "BTDS002302 : Data Structure": { r: 0, b: 0 },
    "BSDS002302 : Introduction to Machine Learning": { r: 27, b: 0 },
    "BCA022302 : Relational Database Management": { r: 0, b: 2 },
    "BCA002302 : Relational Database Management System": { r: 0, b: 0 },
    "MCAP012302 : Advance Web Technology": { r: 61, b: 0 },
    "MCAP002302 : Advance Web Technology": { r: 0, b: 1 },
    "MCA002301 : Computer Networks and Security": { r: 0, b: 0 },
    "AE002404 : Groundwater, Wells and Pumps": { r: 0, b: 3 },
    "BTFT012403 : Bakery, Confectionary & Snacks Technology": { r: 0, b: 0 },
    "BBA012402 / BBA022402 : Business Mathematics": { r: 0, b: 2 },
    "MABM001402 / R0MABM001402 : Agri Input Marketing Management": { r: 0, b: 0 }
  },
  "2026-12-11|2": {
    "BTCSE043502E1 : Elective – I (Information Network Security) (Self-Learning)": { online: true, r: 173 },
    "BTCSE023502E : Elective – I (ARVR / INS)": { r: 0, b: 0 },
    "BECSE003502E : Elective – I": { r: 0, b: 0 },
    "BTAIML043502 : Machine Learning Techniques": { r: 185, b: 0 },
    "BTAIML033502 : Machine Learning Techniques": { r: 0, b: 0 },
    "BTDS043502 : Machine Learning Techniques": { r: 56, b: 0 },
    "BTDS033502 : Machine Learning Techniques": { r: 0, b: 1 },
    "BSDS003502 : Deep Learning": { r: 17, b: 0 },
    "BCA023502 : Mobile Application Development": { r: 81, b: 0 },
    "BCA003502 : Mobile Application Development": { r: 0, b: 0 },
    "AE003604 : Minor Irrigation and Command Area Development": { r: 0, b: 2 },
    "BTFT013609 : Research Methodology": { r: 0, b: 1 }
  },
  "2026-12-11|3": {
    "BTCSE024702 : MOOC Course – II (Introduction to Large Language Model)": { r: 137, b: 0 },
    "BTCSE034702 : MOOC – II (Introduction to Large Language Models)": { r: 0, b: 0 },
    "BTAIML024702 : MOOC Course – II (Introduction to Large Language Model)": { r: 51, b: 0 },
    "BTAIML034702 : MOOC – II (Introduction to Large Language Models)": { r: 0, b: 0 },
    "BTDS024702 : MOOC Course – II (Introduction to Large Language Model)": { r: 0, b: 0 },
    "BTDS034702 : MOOC – II (Introduction to Large Language Models)": { r: 27, b: 0 }
  },
  "2026-12-14|1": {
    "AE012305 : Irrigation Engineering": { r: 49, b: 0 },
    "AE002305 : Irrigation Engineering": { r: 0, b: 0 },
    "BTFT022302 : Fruits and Vegetable Processing": { r: 71, b: 0 },
    "BTFT012302 : Fruits and Vegetable Processing": { r: 0, b: 1 },
    "FST012302 : Advances Analytical Techniques in Food": { r: 27, b: 0 },
    "ACH002102 : Advanced Analytical Techniques": { r: 6, b: 0 },
    "OCH002102 : Stereochemistry and Asymmetric Synthesis": { r: 8, b: 1 },
    "BBA022302 : Management Accounting*": { r: 50, b: 0 },
    "BBA012302 : Management Accounting*": { r: 0, b: 0 },
    "MBA012302 : International Business Management": { r: 89, b: 0 },
    "MBA002302 : International Business Management": { r: 0, b: 0 },
    "R0MABM001302 : Banking and Financial Services": { r: 34, b: 0 },
    "MABM001304 : Banking and Financial Services": { r: 0, b: 0 },
    "MPM001302 : Drug Regulatory Affairs & Intellectual Property Rights": { r: 27, b: 0 },
    "BTCSE022402 : AWS Cloud Computing-I": { r: 0, b: 8 },
    "BTCSE002402 : Computer Graphics": { r: 0, b: 0 },
    "BTAIML032403 : Introduction to Internet of Things": { r: 0, b: 8 },
    "BTAIML022403 : Introduction to Big Data": { r: 0, b: 1 },
    "BTAIML002403 : Web Development": { r: 0, b: 0 },
    "BTDS032403 : Internet of Things": { r: 0, b: 1 },
    "BTDS022403 : Introduction to Big Data": { r: 0, b: 0 },
    "BEDS002403 : Web Development for Data Science": { r: 0, b: 0 },
    "BSDS002402 : Machine Learning Techniques": { r: 0, b: 2 },
    "BCA022402 / BCA012402 / BCA002402 : Programming with Python": { r: 0, b: 1 },
    "MCA002402 : A. I. and Applications": { r: 0, b: 0 }
  },
  "2026-12-14|2": {
    "AE003504 : Post-Harvest Engineering of Cereals, Pulses and Oil Seeds*": { r: 53, b: 0 },
    "BTFT013502 : Food Packaging Technology": { r: 70, b: 0 },
    "BBA023502 : Research Methodology": { r: 35, b: 0 },
    "BBA013503 : Research Methodology": { r: 0, b: 1 },
    "BTCSE003501 : Compiler Design": { r: 0, b: 0 },
    "BTCSE023602E : Elective – II (Machine Learning)": { r: 0, b: 3 },
    "BTCSE003602E : Elective – II (Internet of Things)": { r: 0, b: 0 },
    "BTAIML003602 : Data Visualization": { r: 0, b: 0 },
    "BTDS003602 / BTDS033602 : Data Visualization": { r: 0, b: 0 },
    "BCA013602 : Mobile Application Development": { r: 0, b: 4 },
    "BCA003602 : Advanced Web Development": { r: 0, b: 0 }
  },
  "2026-12-14|3": {
    "AE004705 : Waste and By-products Utilization": { r: 34, b: 0 },
    "BTFT014702 : Food Industrial Economics and Management": { r: 36, b: 0 }
  },
  "2026-12-15|1": {
    "BTCSE032303 : Object Oriented Programming using C++": { r: 141, b: 0 },
    "BTCSE012303 / BECSE002303 / BECSE205 : Object-Oriented Programming using C++": { r: 0, b: 1 },
    "BTAIML032303 : Object Oriented Programming using C++": { r: 166, b: 2 },
    "BTAIML002303 : Object Oriented Programming using C++": { r: 0, b: 1 },
    "BTDS032303 : Object Oriented Programming using C++": { r: 71, b: 0 },
    "BTDS002303 : Object Oriented Programming using C++": { r: 0, b: 0 },
    "BSDS002303 : Big Data": { r: 27, b: 0 },
    "BCA022303 : Java Programming": { r: 73, b: 4 },
    "BCA002303 : Programming Using Java": { r: 0, b: 0 },
    "BCA002303 / BCA022303 : Object Oriented Programming with C++": { r: 0, b: 0 },
    "MCAP012303E : Elective – II (Cloud Computing)": { r: 61, b: 0 },
    "MCAP002303E / MCA002303 : Program Elective – II": { r: 0, b: 0 },
    "AE002409 : Entrepreneurship Development and Business Management": { r: 0, b: 6 },
    "BTFT012401 : Food Process Engineering-I": { r: 0, b: 4 },
    "BBA012404 / BBA022403 : Introduction to Strategic Management": { r: 0, b: 2 },
    "R0MABM001403 : International Trade and Sustainability Governance": { r: 0, b: 0 }
  },
  "2026-12-15|2": {
    "BTCSE043504 : Python Programming": { r: 173, b: 0 },
    "BTCSE003504 / BECSE003504 / BTCSE023504 : Python Programming": { r: 0, b: 0 },
    "BTAIML043503 : Cloud Computing for AI": { r: 185, b: 0 },
    "BTAIML033503 / BTAIML003503 : Cloud Computing": { r: 0, b: 1 },
    "BTDS043503 : Cloud Computing": { r: 56, b: 0 },
    "BTDS033503 / BTDS003503 : Cloud Computing": { r: 0, b: 1 },
    "BSDS003503 : Internet Of Things": { r: 17, b: 0 },
    "BCA023503E : Elective – I (Cyber Security)": { r: 81, b: 0 },
    "BCA003503 : Elective – I (IoT)": { r: 0, b: 0 },
    "AE003606 : Precision Farming Techniques for Protected Cultivation": { r: 0, b: 2 },
    "BTFT013602 : Meat, Poultry & Fish Processing Technology": { r: 0, b: 1 }
  },
  "2026-12-16|1": {
    "AE012308 : Electrical Machines and Power Utilization": { r: 49, b: 0 },
    "AE002308 : Electrical Machines and Power Utilization": { r: 0, b: 1 },
    "BTFT022303 : Food Additives and Preservatives": { r: 71, b: 0 },
    "BTFT012303 : Food Additives and Preservatives": { r: 0, b: 2 },
    "FST012303 : Meat, Fish and Poultry Processing Technology": { r: 27, b: 0 },
    "ACH002103 : Organic Industrial Analysis": { r: 6, b: 0 },
    "OCH002103 : Advanced Synthetic Methods in Organic Chemistry": { r: 8, b: 0 },
    "BBA022303 : Entrepreneurship Development": { r: 50, b: 0 },
    "BBA012304 : Entrepreneurship Development": { r: 0, b: 0 },
    "MBAH012005 : Performance Management System": { r: 13, b: 0 },
    "MBAH002005 : Performance Management System": { r: 0, b: 0 },
    "R0MABM001303 : Agri Logistics and Supply Chain Management": { r: 34, b: 0 },
    "MABM001303 : Agri Logistics and Supply Chain Management": { r: 0, b: 0 },
    "MPM001303 : Pharma Logistics and Supply Chain Management": { r: 27, b: 0 },
    "BTCSE022403 : Compiler Design": { r: 0, b: 3 },
    "BTCSE002403 : Automata Theory": { r: 0, b: 0 },
    "BTAIML032404 : Project Management": { r: 0, b: 5 },
    "BTAIML022404 : Introduction to Artificial Intelligence": { r: 0, b: 1 },
    "BTAIML002404 : Software Engineering": { r: 0, b: 0 },
    "BTDS032404 : Project Management": { r: 0, b: 1 },
    "BTDS022404 : Introduction to Data Science": { r: 0, b: 0 },
    "BEDS002404 : Software Engineering": { r: 0, b: 0 },
    "BSDS002403 : Data Visualization": { r: 0, b: 0 },
    "BCA022403 : Cloud Computing": { r: 0, b: 2 },
    "BCA012403 / BCA002403 : Unstructured Database": { r: 0, b: 0 },
    "MCA002403E : Program Elective – III (Cloud Computing)": { r: 0, b: 0 }
  },
  "2026-12-16|2": {
    "AE003506 : Soil and Water Conservation Engineering": { r: 53, b: 0 },
    "BTFT013503 : Nutraceuticals and Functional Foods": { r: 70, b: 0 },
    "BBA023503 : Logistics & Supply Chain Management": { r: 35, b: 0 },
    "BBAF013502 : Introduction to Information System": { r: 0, b: 0 },
    "BTCSE023603 / BTCSE003603 : C# .Net Programming": { r: 0, b: 1 },
    "BTAIML033603 / BTAIML023603 / BTAIML003603 : Natural Language Processing": { r: 0, b: 0 },
    "BTDS033603 / BTDS023603 / BTDS003603 : Natural Language Processing": { r: 0, b: 0 },
    "BCA013603E : Elective – I (Machine Learning)": { r: 0, b: 2 },
    "BCA003603E : Elective – II": { r: 0, b: 0 }
  },
  "2026-12-16|3": {
    "AE004703 : Landscape Irrigation Design and Management": { r: 34, b: 0 }
  },
  "2026-12-17|1": {
    "BTCSE032304 : Software Quality Assurance and Testing (Self-Learning)": { online: true, r: 141 },
    "BTCSE022304 / BECSE002304 / BTCSE012304 / BECSE207 : Software Quality Assurance and Testing": { r: 0, b: 7 },
    "BTAIML032304 : Introduction to Artificial Intelligence (Self-Learning)": { online: true, r: 164 },
    "BTDS032304 : Introduction to Data Science (Self-Learning)": { online: true, r: 71 },
    "BSDS002304 : Data Structure": { r: 27, b: 0 },
    "BCA022304 : Design & Implementation of Algorithms": { r: 73, b: 6 },
    "BCA002304 : Design and Implementation of Algorithms": { r: 0, b: 0 },
    "MCAP012304 : Mobile Application Development": { r: 61, b: 0 },
    "MCAP002304 / MCA002304 : Mobile Application Development": { r: 0, b: 0 },
    "AE002407 : Applied Electronics and Instrumentation": { r: 0, b: 5 },
    "BTFT012405 : Processing Technology of Cereals, Pulses & Oilseeds": { r: 0, b: 3 },
    "BBA012405 / BBA022404 : Introduction to Financial Management": { r: 0, b: 1 },
    "MABM001404 / R0MABM001404 : Food Technology and Processing Management": { r: 0, b: 1 }
  },
  "2026-12-17|2": {
    "MCAS012301 : Prompt Engineering": { online: true, r: 204 },
    "BTCSE043509 : C# .Net": { r: 173, b: 0 },
    "BTCSE023509 : C# Programming": { r: 0, b: 1 },
    "BTAIML043504 : Big Data Analytics": { r: 185, b: 0 },
    "BTAIML033504 / BTAIML003504 : Introduction to IoT": { r: 0, b: 0 },
    "BTDS043504 : Big Data Analytics": { r: 56, b: 0 },
    "BTDS033504 : Introduction to IoT": { r: 0, b: 0 },
    "BSDS003504 : Research Methodology": { r: 17, b: 0 },
    "BCA023504 : Unstructured Database": { r: 81, b: 0 },
    "BCA003501 : C# Programming": { r: 0, b: 0 },
    "AE003608 : Water Harvesting and Soil Conservation Structures": { r: 0, b: 1 },
    "BTFT013604 : New Food Product Development": { r: 0, b: 1 },
    "BBAH013002 : Recruitment and Selection": { r: 0, b: 0 }
  },
  "2026-12-18|1": {
    "AE012306 : Soil Mechanics*": { r: 49, b: 0 },
    "AE002306 : Soil Mechanics*": { r: 0, b: 1 },
    "BTFT022304 : Processing of Milk and Milk Products": { r: 71, b: 0 },
    "BTFT012304 : Processing of Milk and Milk Products": { r: 0, b: 2 },
    "FST012304 : Dairy Technology": { r: 27, b: 0 },
    "ACH002104 : Advanced Spectroscopic Methods": { r: 6, b: 0 },
    "OCH002104 : Advanced Spectroscopic Methods": { r: 8, b: 0 },
    "BBA022304 : Business Law": { r: 50, b: 2 },
    "BBA012305 : Business Law": { r: 0, b: 0 },
    "MBAB012002 : Marketing Analytics": { r: 18, b: 0 },
    "MBAB002002 : Marketing Analytics": { r: 0, b: 0 },
    "R0MABM001304 : Farm Business Management": { r: 34, b: 1 },
    "MABM001304 : Farm Business Management": { r: 0, b: 0 },
    "MPM001304 : Pharma Industry in International Marketing": { r: 27, b: 0 },
    "BTCSE022404 / BTCSE002404 : Relational Database Management System": { r: 0, b: 16 },
    "BTAIML032405 / BTAIML022405 / BTAIML002405 : Introduction to Machine Learning": { r: 0, b: 15 },
    "BTDS032405 / BTDS022405 / BEDS002405 : Introduction to Machine Learning": { r: 0, b: 1 },
    "BSDS002404 : Cloud Computing": { r: 0, b: 0 },
    "BCA022404 : Introduction to Internet of Things": { r: 0, b: 1 },
    "BCA012404 / BCA002404 : Theory of Computation": { r: 0, b: 0 },
    "MCA002404 : Advanced Web Technology": { r: 0, b: 0 }
  },
  "2026-12-18|2": {
    "AE003505 : Drainage Engineering*": { r: 53, b: 0 },
    "BTFT013504 : Food Quality, Safety Standards and Certification": { r: 70, b: 0 },
    "BBAF023001 : Corporate Accounting": { r: 17, b: 0 },
    "BBAF013004 : Indian Financial System": { r: 0, b: 0 },
    "BTCSE023604 / BTCSE003604 : Mobile Application Development": { r: 0, b: 0 },
    "BTAIML033604 / BTAIML023604 / BTAIML003604 : ETL Techniques": { r: 0, b: 0 },
    "BTDS033604 / BTDS023604 / BTDS003604 : ETL Techniques": { r: 0, b: 0 },
    "BCA013604 : Cyber Security": { r: 0, b: 2 },
    "BCA003504 : E-Commerce Technology": { r: 0, b: 0 },
    "BCA013607 : Computational Mathematics": { r: 0, b: 25 }
  },
  "2026-12-18|3": {
    "AE004702 : Food Packaging Technology": { r: 34, b: 0 }
  },
  "2026-12-19|1": {
    "BTCSE032305 : Automata Theory": { r: 141, b: 0 },
    "BTCSE022305 : Automata Theory": { r: 0, b: 115 },
    "BTCSE012305 : Theory of Computation": { r: 0, b: 1 },
    "BTAIML032305 : Relational Database Management System": { r: 166, b: 9 },
    "BTAIML002305 : Relational Database Management System": { r: 0, b: 1 },
    "BTDS032305 : Relational Database Management System": { r: 71, b: 2 },
    "BTDS002305 : Relational Database Management System": { r: 0, b: 0 },
    "BSDS002305 : Python Programming": { r: 27, b: 0 },
    "BCA022305 : Software Quality Assurance & Testing": { r: 73, b: 0 },
    "BCA002305 : Software Quality Assurance and Testing": { r: 0, b: 0 },
    "MCAP012305 : Project Management": { r: 61, b: 0 },
    "MCAP002305 : Project Management": { r: 0, b: 1 },
    "MCA002305 : Software Quality Assurance and Testing": { r: 0, b: 0 },
    "MCAS012302 : MERN Stack": { r: 204, b: 0 },
    "AE002406 : Fundamentals of Renewable Energy Sources": { r: 0, b: 0 },
    "BTFT012404 : Instrumental Technique in Food Analysis": { r: 0, b: 2 },
    "BBA012406 / BBA022405 : Managing Family Business": { r: 0, b: 0 },
    "MABM001405 / R0MABM001405 : Agri Value Chain Analysis": { r: 0, b: 1 }
  },
  "2026-12-19|2": {
    "BTCSE043510 : Big Data": { r: 173, b: 0 },
    "BTCSE023510 : Big Data": { r: 0, b: 0 },
    "BTAIML043505 : Program Elective – I (Image Processing) (Self-Learning)": { r: 185, b: 0 },
    "BTAIML003501 : Applied Statistics": { r: 0, b: 0 },
    "BTDS043505E : Program Elective – I (Self-Learning)": { r: 56, b: 0 },
    "BTDS003501 : Applied Statistics": { r: 0, b: 0 },
    "BCA023505 : Computational Mathematics": { r: 81, b: 0 },
    "AE003607 : Remote Sensing and GIS Applications": { r: 0, b: 0 },
    "BTFT013601 : Processing of Spices & Plantation Crops": { r: 0, b: 1 }
  },
  "2026-12-21|1": {
    "AE012307 : Building Construction and Cost Estimation*": { r: 49, b: 0 },
    "AE002307 : Building Construction and Cost Estimation*": { r: 0, b: 2 },
    "BTFT022305 : Heat and Mass Transfer": { r: 71, b: 0 },
    "BTFT012305 : Heat and Mass Transfer": { r: 0, b: 1 },
    "FST012305 : New Food Product Development": { r: 27, b: 0 },
    "BBA022305 : Fundamentals of Marketing Management*": { r: 50, b: 0 },
    "BBA012306 : Leadership Skills": { r: 0, b: 0 },
    "MBAM012004 : Strategic Marketing": { r: 55, b: 0 },
    "MBAM002004 : Strategic Marketing": { r: 0, b: 0 },
    "R0MABM001305 : Management of Cooperatives & FPO's": { r: 34, b: 0 },
    "MABM001308 : Agri. Finance": { r: 0, b: 0 },
    "MPM001305 : Consumer Behaviour": { r: 27, b: 0 },
    "BTCSE002405 / BTCSE022405 : Java Programming": { r: 0, b: 2 },
    "BTAIML022402 / BTAIML002402 : R Programming": { r: 0, b: 2 },
    "BTDS022402 / BEDS002402 : R Programming": { r: 0, b: 0 },
    "BSDS002405 : ETL for Data Analytics": { r: 0, b: 0 }
  },
  "2026-12-21|2": {
    "AE003502 : Farm Machinery and Equipment-I*": { r: 53, b: 0 },
    "BTFT013505 : Elective – I": { r: 70, b: 0 },
    "BBAF023002 : Principles of Taxation": { r: 17, b: 0 },
    "BBAF013002 : Principles of Taxation": { r: 0, b: 0 },
    "BTCSE023609 : Blockchain": { r: 0, b: 1 },
    "BTCSE023605 / BTCSE003605 : Cloud Computing": { r: 0, b: 0 },
    "BTAIML033605E / BTAIML023605E / BTAIML003605E : Elective – I (Image Processing)": { r: 0, b: 0 },
    "BTDS033605E : Program Elective – I (AR/VR)": { r: 0, b: 0 },
    "BTDS023605E : Elective – I (Predictive Analytics)": { r: 0, b: 0 },
    "BTDS003605E : Elective – I": { r: 0, b: 0 },
    "MBAM002005 / MBAM012005 : Digital Marketing & Analytics": { r: 0, b: 0 }
  },
  "2026-12-21|3": {
    "AE004704 : Flood and Control Measures": { r: 34, b: 0 }
  },
  "2026-12-22|1": {
    "BECSE002302 / BTCSE203 : Software Engineering": { r: 0, b: 0 },
    "BTAIML002304 : Theory of Computations": { r: 0, b: 1 },
    "BTDS002304 : Theory of Computation": { r: 0, b: 0 },
    "AE002405 : Watershed Hydrology": { r: 0, b: 0 },
    "BBA012403 / BBA022406 : Retail Management": { r: 0, b: 0 },
    "MABM001407 / R0MABM001407 : Agro Tourism": { r: 0, b: 0 }
  },
  "2026-12-22|2": {
    "BTAIML003502 : Introduction to Artificial Intelligence": { r: 0, b: 0 },
    "BTDS003502 : Introduction to Data Science": { r: 0, b: 0 },
    "AE003609 : Bio-energy Systems: Design and Applications": { r: 0, b: 0 },
    "BTFT013605 : Elective – II": { r: 0, b: 1 }
  },
  "2026-12-23|1": {
    "AE012303 : Machine Design": { r: 49, b: 0 },
    "AE002303 : Machine Design": { r: 0, b: 0 },
    "BBA022306 : Statistical Techniques for Management*": { r: 50, b: 0 },
    "BBA012303 : Statistical Techniques for Management*": { r: 0, b: 0 },
    "MBAH012009 : Labour Legislation and Industrial Relations": { r: 13, b: 0 },
    "MBAH002009 : Labour Legislation and Industrial Relations": { r: 0, b: 0 },
    "R0MABM001307 : Agri Import and Export Management": { r: 34, b: 0 },
    "MABM001307 : Agri Import and Export Management": { r: 0, b: 0 },
    "MPM001308 : Marketing 4.0 and CRM": { r: 27, b: 0 },
    "BTAIML032402 : Python Programming": { r: 0, b: 0 },
    "BTDS032402 : Python Programming": { r: 0, b: 0 },
    "MABM001403 : International Trade of Agri. Products": { r: 0, b: 0 }
  },
  "2026-12-23|2": {
    "AE003508 : Renewable Power Sources": { r: 53, b: 0 },
    "BBAM023001 : Services Marketing": { r: 17, b: 0 },
    "BBAM013001 : Services Marketing": { r: 0, b: 0 },
    "BTDS003504 : Introduction to Big Data": { r: 0, b: 0 },
    "MBAB002005 / MBAB012005 : Business Analytics Technology": { r: 0, b: 0 }
  },
  "2026-12-23|3": {
    "AE004706 : Python Programming": { r: 34, b: 0 }
  },
  "2026-12-28|1": {
    "AE012301 : Engineering Mathematics-III": { r: 49, b: 0 },
    "BBA022308 : MOOC": { r: 50, b: 0 },
    "MBAF012006 : Security Analysis and Portfolio Management": { r: 44, b: 0 },
    "MBAF002006 : Security Analysis and Portfolio Management": { r: 0, b: 1 },
    "MABM001307 : Agri. and Rural Marketing": { r: 0, b: 0 },
    "ACH002201 : Selective Techniques of Chemical Analysis": { r: 0, b: 0 },
    "OCH002201 : Drugs and Heterocycles": { r: 0, b: 0 },
    "BBA022408 : Design Thinking and Innovation": { r: 0, b: 0 }
  },
  "2026-12-28|2": {
    "BTCSE003505 / BECSE003505 : Web Development": { r: 0, b: 0 },
    "AE003503 : Dairy and Food Engineering": { r: 53, b: 1 },
    "BBAH023004 : Compensation Management": { r: 17, b: 0 },
    "BBAM013005 : Digital Marketing": { r: 0, b: 0 },
    "MBAH002006 / MBAH012006 : Employee Relations": { r: 0, b: 0 }
  },
  "2026-12-29|1": {
    "AE002408 : Theory of Structures": { r: 0, b: 1 }
  },
  "2026-12-29|2": {
    "AE003605 : Sprinkler and Micro Irrigation Systems": { r: 0, b: 0 },
    "MBAF002008 / MBAF012008 : Risk Management": { r: 0, b: 0 }
  },
  "2026-12-30|1": {
    "AE012309 : Communication Skills and Personality Development*": { r: 49, b: 0 },
    "AE002309 : Communication Skills and Personality Development*": { r: 0, b: 0 },
    "BBA012307 : Health and Wellness": { r: 0, b: 0 },
    "MBASL012003 : Warehouse & Inventory Management": { r: 48, b: 0 },
    "MBAIT002002 : Business System Analysis and Design": { r: 0, b: 0 },
    "ACH002202 : Environmental Chemistry": { r: 0, b: 0 },
    "OCH002202 : Designing of Organic Syntheses": { r: 0, b: 0 }
  },
  "2026-12-30|2": {
    "AE003509 : Artificial Intelligence in Agriculture*": { r: 53, b: 1 },
    "BBAH023005 : Human Resource Information System": { r: 17, b: 0 },
    "BBAH013005 : Human Resource Information System": { r: 0, b: 0 }
  },
  "2026-12-31|1": {
    "AE012304 : Engineering Properties of Agricultural Produce*": { r: 49, b: 0 },
    "AE002304 : Engineering Properties of Agricultural Produce*": { r: 0, b: 3 },
    "MBASL012001 : Strategic Supply Chain Management": { r: 48, b: 0 },
    "MBAIT002001 : Database Management and Admin.": { r: 0, b: 0 },
    "MABM001302 : Human Resource Competence and Capacity Building System": { r: 0, b: 0 }
  },
  "2026-12-31|2": {
    "AE003507 : Watershed Planning and Management*": { r: 53, b: 0 },
    "BBAM023004 : Brand Management": { r: 17, b: 0 },
    "BBAM013004 : Brand Management": { r: 0, b: 0 },
    "MBASL012010 : Retail & Agri Supply Chain": { r: 0, b: 0 }
  },
  "2027-01-01|1": {
    "MBAB012004 : Supply Chain Analytics": { r: 18, b: 0 },
    "MBAB002004 : Supply Chain Analytics": { r: 0, b: 0 },
    "AE002403 : Post-Harvest Engineering of Horticultural Crops": { r: 0, b: 2 }
  },
  "2027-01-01|2": {
    "BTCSE003503 / BECSE003503 : Computer Organization and Architecture": { r: 0, b: 0 },
    "BTAIML003505 : Python Programming": { r: 0, b: 0 },
    "BTDS003505 / BTDS03305 : Python Programming": { r: 0, b: 0 },
    "BBAT023001 : Tourism Concept & Practices": { r: 2, b: 0 },
    "AE003601 : Farm Machinery and Equipment-II": { r: 0, b: 1 },
    "BBAH013004 : Compensation Management": { r: 0, b: 0 }
  },
  "2027-01-01|3": {
    "BBA022407 : E-Commerce": { r: 0, b: 0 }
  },
  "2027-01-02|1": {
    "MBAM012003 : Services Marketing": { r: 55, b: 0 },
    "MBAM002003 : Services Marketing": { r: 0, b: 0 }
  },
  "2027-01-02|2": {
    "BBAT023003 : Tour Itinerary Planning and Design": { r: 2, b: 0 }
  },
  "2027-01-04|1": {
    "MBAF012001 : Advanced Financial Management": { r: 44, b: 0 },
    "MBAF002001 : Advanced Financial Management": { r: 0, b: 0 }
  },
  "2027-01-04|2": {
    "BBASC02301 : Retail Supply Chain & Store Operations Management": { r: 17, b: 0 }
  },
  "2027-01-05|2": {
    "BBASC02302 : Warehouse Automation & Smart Inventory Systems": { r: 17, b: 0 }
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
