const getTheTitles = function(books) {
let arrA = [];
    for (let i = 0; i < books.length; i++) {
        arrA[i] = books[i].title

    }
    return arrA;
};

// Do not edit below this line
module.exports = getTheTitles;
