// app.js


let oneEuroIs = {
    "JPY": 156.5, 
    "USD": 1.07,
    "GBP": 0.87
};


const fromEuroToDollar = (valueInEuro) => {
    return valueInEuro * oneEuroIs.USD;
};


const fromDollarToYen = (valueInDollar) => {
    // Convertimos de Dólar → Euro
    const valueInEuro = valueInDollar / oneEuroIs.USD;

    
    return valueInEuro * oneEuroIs.JPY;
};


const fromYenToPound = (valueInYen) => {
    // Convertimos de Yen → Euro
    const valueInEuro = valueInYen / oneEuroIs.JPY;

 
    return valueInEuro * oneEuroIs.GBP;
};


module.exports = { fromEuroToDollar, fromDollarToYen, fromYenToPound };
