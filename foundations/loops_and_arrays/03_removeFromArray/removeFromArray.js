const removeFromArray = function (arr) {
    let arrR = Array.from(arguments).slice(1);
    return arr.filter(item => !arrR.includes(item))
};

// Do not edit below this line
module.exports = removeFromArray;
