/* Number of students appearing, by course code. Empty until the data is uploaded.
   Either a single number, or regular and backlog separately:
     'BTCSE032301': 62,
     'AE012302': { r: 58, b: 4 },
   A paper listed with several codes (e.g. "BTCSE022301 / BECSE002301 : Data Structure") adds up all its codes. */
window.STUDENTS = {};
