const repeatString = function(string, num) {
let stringT = "";
if(num < 0){
    return "ERROR";
}
    for (let i = 0; i < num; i++) {
        stringT += string
    }
    return stringT;

};

// Do not edit below this line
module.exports = repeatString;
