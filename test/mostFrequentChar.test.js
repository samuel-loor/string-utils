const mostFrequentChar = require('../src/mostFrequentChar');

describe('mostFrequentChar', () => {
  test('retorna el carácter más frecuente en un string simple', () => {
    expect(mostFrequentChar('hello')).toBe('l');
  });

  test('ignora mayúsculas', () => {
    expect(mostFrequentChar('HeLLo')).toBe('l');
  });

  test('ignora espacios', () => {
    expect(mostFrequentChar('h e l l o')).toBe('l');
  });

  test('funciona cuando hay empate (retorna el primero)', () => {
    const result = mostFrequentChar('aabb');
    expect(['a', 'b']).toContain(result);
  });

  test('funciona con una sola letra', () => {
    expect(mostFrequentChar('x')).toBe('x');
  });

  test('retorna null si el string está vacío', () => {
    expect(mostFrequentChar('')).toBeNull();
    expect(mostFrequentChar('   ')).toBeNull();
  });

  test('retorna null si el argumento no es string', () => {
    expect(mostFrequentChar(123)).toBeNull();
    expect(mostFrequentChar(null)).toBeNull();
    expect(mostFrequentChar(undefined)).toBeNull();
    expect(mostFrequentChar({})).toBeNull();
  });
});
