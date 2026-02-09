// Tasas de conversión
let oneEuroIs = {
    "JPY": 156.5, // yen japonés
    "USD": 1.07,  // dólar estadounidense
    "GBP": 0.87,  // libra esterlina
}

// De Euro a Dólar (ya la tenías)
const fromEuroToDollar = function(valueInEuro) {
    return valueInEuro * 1.07;
}

// De Dólar a Yen
const fromDollarToYen = function(valueInDollar) {
    // Convertimos el dólar a euro primero (valor / 1.07)
    let valueInEuro = valueInDollar / 1.07;
    // Luego de euro a yen
    let valueInYen = valueInEuro * 156.5;
    return valueInYen;
}

// De Yen a Libra
const fromYenToPound = function(valueInYen) {
    // Convertimos el yen a euro primero (valor / 156.5)
    let valueInEuro = valueInYen / 156.5;
    // Luego de euro a libra
    let valueInPound = valueInEuro * 0.87;
    return valueInPound;
}

// Exportamos todas las funciones
module.exports = { 
    fromEuroToDollar, 
    fromDollarToYen, 
    fromYenToPound 
};