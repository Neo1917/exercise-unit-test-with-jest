// Importamos las funciones desde app.js
const { fromEuroToDollar, fromDollarToYen, fromYenToPound } = require('./app.js');

test("One euro should be 1.07 dollars", function() {
    expect(fromEuroToDollar(3.5)).toBe(3.745);
});

test("One dollar should be 146.26 yens", function() {
    // Si 1 euro son 1.07 dólares y 156.5 yenes, entonces 1 dólar es (1/1.07) * 156.5
    const yens = fromDollarToYen(1);
    const expected = (1 / 1.07) * 156.5;
    expect(yens).toBe(expected);
});

test("1000 yens should be approximately 5.55 pounds", function() {
    // Si 1 euro son 156.5 yenes y 0.87 libras, entonces 1000 yenes son (1000/156.5) * 0.87
    const pounds = fromYenToPound(1000);
    const expected = (1000 / 156.5) * 0.87;
    expect(pounds).toBe(expected);
});