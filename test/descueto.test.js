const { calcularPago } = require('./descueto');

describe('Función calcularPago', () => {
    // Caso 1: No aplica descuento (Monto <= 300)
    test('Debe retornar el mismo monto si es 300 o menos', () => {
        expect(calcularPago(300)).toBe(300);
        expect(calcularPago(150)).toBe(150);
    });

    // Caso 2: Aplica descuento (Monto > 300)
    test('Debe aplicar 10% de descuento si el monto es mayor a 300', () => {
        expect(calcularPago(400)).toBe(360);
        expect(calcularPago(1000)).toBe(900);
    });
});