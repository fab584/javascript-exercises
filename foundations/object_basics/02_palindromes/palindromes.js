let palidrome = "";
let palidromeR = [];
let palidromeV = [];
const palindromes = function (palidrome, palidromeR, palidromeV) {
    palidromeR = Array.from(palidrome);
    palidromeV = palidromeR.reverse();
    console.log(palidrome);

    if (palidromeR === palidromeV) {
        return true;
    } else {
        return false;
    }
};

// Do not edit below this line
module.exports = palindromes;
