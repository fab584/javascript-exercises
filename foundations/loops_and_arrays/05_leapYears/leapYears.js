const leapYears = function(year) {
let leap =  false;
if(year % 400 !== Infinity){
    leap = true;
}
return leap;
};

// Do not edit below this line
module.exports = leapYears;
