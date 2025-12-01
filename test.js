
const { fromEuroToDollar, fromDollarToYen, fromYenToPound } = require('./app.js');


test("One euro should be 1.07 dollars", function() {
    expect(fromEuroToDollar(3.5)).toBe(3.5 * 1.07);
    });


    test("One dollar should convert correctly to Japanese Yen", function() {
        // Cálculo esperado: (1 USD → EUR) * JPY
            const expected = (1 / 1.07) * 156.5;

                expect(fromDollarToYen(1)).toBeCloseTo(expected);
                });


                test("One yen should convert correctly to British Pounds", function() {
                    // Cálculo esperado: (1 JPY → EUR) * GBP
                        const expected = (1 / 156.5) * 0.87;

                            expect(fromYenToPound(1)).toBeCloseTo(expected);
                            });
                            