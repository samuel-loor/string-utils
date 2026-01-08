const countVowels = require('../src/countVowels');

describe('countVowels', () => {
  test('cuenta vocales en un string normal', () => {
    expect(countVowels('hello')).toBe(2);
  });

  test('cuenta vocales en mayúsculas', () => {
    expect(countVowels('HELLO')).toBe(2);
  });

  test('cuenta vocales mezcladas', () => {
    expect(countVowels('JavaScript')).toBe(3);
  });

  test('ignora espacios', () => {
    expect(countVowels('h e l l o')).toBe(2);
  });

  test('retorna 0 si el string está vacío', () => {
    expect(countVowels('')).toBe(0);
  });

  test('retorna 0 si no hay vocales', () => {
    expect(countVowels('bcdfg')).toBe(0);
  });

  test('retorna null si el argumento no es string', () => {
    expect(countVowels(123)).toBeNull();
    expect(countVowels(null)).toBeNull();
    expect(countVowels(undefined)).toBeNull();
    expect(countVowels({})).toBeNull();
  });
});
