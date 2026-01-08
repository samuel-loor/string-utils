const capitalizeWords = require('../src/capitalizeWords');

describe('capitalizeWords', () => {
  test('capitaliza una sola palabra', () => {
    expect(capitalizeWords('hello')).toBe('Hello');
  });

  test('capitaliza varias palabras', () => {
    expect(capitalizeWords('hello world')).toBe('Hello World');
  });

  test('funciona con mayúsculas y minúsculas mezcladas', () => {
    expect(capitalizeWords('hELLo WoRLD')).toBe('Hello World');
  });

  test('elimina espacios al inicio y al final', () => {
    expect(capitalizeWords('   hello world   ')).toBe('Hello World');
  });

  test('retorna string vacío si el string está vacío', () => {
    expect(capitalizeWords('')).toBe('');
  });

  test('retorna null si el argumento no es string', () => {
    expect(capitalizeWords(123)).toBeNull();
    expect(capitalizeWords(null)).toBeNull();
    expect(capitalizeWords(undefined)).toBeNull();
    expect(capitalizeWords({})).toBeNull();
  });
});
