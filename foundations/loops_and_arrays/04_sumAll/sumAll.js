const sumAll = function (zahl1, zahl2) {

    if (Number.isInteger(zahl1) && Number.isInteger(zahl2) && zahl2 > 0 && zahl1 > 0) {
        let ergebniss = 0;
        if (zahl2 < zahl1) {
            while (zahl2 < zahl1 + 1) {
                ergebniss += zahl2;
                zahl2++;
            }

        } else {
            while (zahl1 < zahl2 + 1) {
                ergebniss += zahl1;
                zahl1++;
            }
        }
        return ergebniss;
    } else {
        return "ERROR"
    }
};

// Do not edit below this line
module.exports = sumAll;
