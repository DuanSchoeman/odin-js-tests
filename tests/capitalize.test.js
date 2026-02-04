import capitalize from '../src/capitalize.js';

describe('capitalize function', () => {
    test('Main case', () => {
        expect(capitalize('duan')).toBe('Duan');
    });

    test('integer case', () => {
        expect(capitalize('1duan')).toBe('1duan')
    });

    test('empty case', () => {
        expect(capitalize('')).toBe('')
    });
  
  });