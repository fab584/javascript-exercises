let zahl1 = 0;
let zahl2 = 0;
let arr = [];
let ergebniss = 0;
const add = function(zahl1, zahl2) {
	return ergebniss = zahl1 + zahl2;
};

const subtract = function(zahl1, zahl2) {
  return ergebniss = zahl1 - zahl2;
};

const sum = function(arr) {
  let ergebniss = 0;
  for (let i = 0; i < arr.length; i++) {
    ergebniss += arr.at(i);
  }
	return ergebniss;
};

const multiply = function(arr) {
  let ergebniss = 1;
  for (let i = 0; i < arr.length; i++) {
    ergebniss *= arr.at(i);
  }
  return ergebniss;
};

const power = function(zahl1, zahl2) {
  let ergebniss = 0;
  return ergebniss = Math.pow(zahl1, zahl2);
};

const factorial = function(zahl1) {
  let ergebniss = 1;
  ergebniss = zahl1;
 for(let i = zahl1; zahl1 > 0; i--){
   ergebniss *= i;
 }
 return ergebniss;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
