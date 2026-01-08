const isPalindrome = require('../src/isPalindrome');

describe('isPalindrome', () => {
  test('retorna true para un palíndromo simple', () => {
    expect(isPalindrome('ana')).toBe(true);
  });

  test('retorna true ignorando mayúsculas', () => {
    expect(isPalindrome('Ana')).toBe(true);
  });

  test('retorna true ignorando espacios', () => {
    expect(isPalindrome('an a')).toBe(true);
  });

  test('retorna false si no es palíndromo', () => {
    expect(isPalindrome('hello')).toBe(false);
  });

  test('retorna true para frases palíndromas con espacios', () => {
    expect(isPalindrome('anita lava la tina')).toBe(true);
  });

  test('retorna null si el string está vacío', () => {
    expect(isPalindrome('')).toBeNull();
    expect(isPalindrome('   ')).toBeNull();
  });

  test('retorna null si el argumento no es string', () => {
    expect(isPalindrome(123)).toBeNull();
    expect(isPalindrome(null)).toBeNull();
    expect(isPalindrome(undefined)).toBeNull();
    expect(isPalindrome({})).toBeNull();
  });
});
