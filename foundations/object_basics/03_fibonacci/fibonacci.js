const fibonacci = function(fibonacciA) {
    let letzteZiffer = 0;
    let vorletzteZiffer = 1;
    let fibonacciZ = 0;
    if(isNaN(fibonacciA) || fibonacciA < 0 || fibonacciA === 0 || typeof fibonacciA !== "number"){
        return "OOPS";
    }else {
        for (let i = 0; i < fibonacciA; i++) {
            letzteZiffer = fibonacciZ + vorletzteZiffer;
            fibonacciZ = vorletzteZiffer;
            vorletzteZiffer = letzteZiffer;

        }
        return fibonacciZ;
    }
};

// Do not edit below this line
module.exports = fibonacci;
