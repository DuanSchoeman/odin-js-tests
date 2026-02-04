import calculator from '../src/calculator.js';

describe('calculator', () => {
    test('simple add', () => {
        expect(calculator.add(2,3)).toBe(5);
    });

    test('decimal add', () => {
        expect(calculator.add(2.3,3)).toBe(5.3);
    });

    test('simple subtract', () => {
        expect(calculator.subtract(3,2)).toBe(1);
    });

    test('decimal subtract', () => {
        expect(calculator.subtract(3.2,2)).toBe(1.2);
    });

    test('simple multiply', () => {
        expect(calculator.multiply(2,3)).toBe(6);
    });

    test('decimal multiply', () => {
        expect(calculator.multiply(2,3.5)).toBe(7);
    });

    test('simple devide', () => {
        expect(calculator.devide(4,2)).toBe(2);
    });

    test('decimal devide', () => {
        expect(calculator.devide(4.5,2)).toBe(2.25);
    });

  });