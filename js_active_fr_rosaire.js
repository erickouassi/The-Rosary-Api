/** Data List */

const years = [
  require("./french/fr_data_rosaire_2025.js"),
  require("./french/fr_data_rosaire_2026.js"),
  require("./french/fr_data_rosaire_2027.js"),
];

const newArray = years.flat();

// console.log(newArray);

module.exports = newArray;


/** Data List*/
/* const array1 = require("./french/fr_data_rosaire_2025.js");
const array2 = require("./french/fr_data_rosaire_2026.js");

const newArray = array1.concat(array2);


//console.log(newArray);

module.exports = newArray;
*/

