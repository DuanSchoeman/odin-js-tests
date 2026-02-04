import reverseString from '../src/reverseString.js';

describe('reverse string', () => {
    test('Main case', () => {
        expect(reverseString('duan')).toBe('naud');
    });

    test('integer case', () => {
        expect(reverseString(1234)).toBe('4321');
    });

    test('with space case', () => {
        expect(reverseString('duan is cool')).toBe('looc si naud');
    });

  });