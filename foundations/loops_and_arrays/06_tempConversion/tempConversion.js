let temperaturUmgerechnet = 0;
const convertToCelsius = function (tempF) {
  temperaturUmgerechnet = (tempF -32)* (5/9)
  return Math.round(temperaturUmgerechnet*10)/10;
};

const convertToFahrenheit = function(tempC) {
  temperaturUmgerechnet = tempC*(9/5) + 32;
  return Math.round(temperaturUmgerechnet * 10)/10;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
