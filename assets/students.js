/* Students appearing.
   CLASS_STUDENTS: class strength by programme and year (from "ATU 2026-2027 UG & PG Student Count", Dec 2026).
     Applies to the regular (Part I) papers of that class. "Final Year" = Fourth Year for B.Tech.
   STUDENTS: optional exact counts by course code; where a code is listed here it is used instead.
     'BTCSE032301': 62,   or   'AE012302': { r: 58, b: 4 },
   Update these numbers as final counts arrive. */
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
/* CLASS_BACKLOG: backlog candidates by programme and class label as shown in the timetable, e.g.
     'B. Tech CSE|Second Year Sem-IV (Backlog)': 12,   'B. Tech CSE|Second Year Sem-III': 5  (backlog in an odd-semester paper) */
window.CLASS_BACKLOG = {};
/* Exact counts by course code (from the super-backlog attendance lists, Nov-Dec 2026, generated 08/12/2026). */
window.STUDENTS = {
  'AE002401': { r: 0, b: 4 },    // B.Tech Agricultural Engg Sem-IV: Tractor and Automotive Engines, 09/12 S1
  'BTFT012402': { r: 0, b: 3 },  // B.Tech Food Technology Sem-IV: Human Nutrition, 09/12 S1
  'BBA012401': { r: 0, b: 1 },   // BBA Sem-IV: International Business (BBA012401 / BBA022401), 09/12 S1
  'BTFT013603': { r: 0, b: 1 },  // B.Tech Food Technology Sem-VI: Food Biotechnology, 09/12 S2
  'BBAF013001': { r: 0, b: 2 }   // BBA Sem-VI: Corporate Accounting, 09/12 S2
};
