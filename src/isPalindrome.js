// Verifica si un string es un palíndromo.
// Ignora espacios
// No distingue entre mayúsculas y minúsculas

function isPalindrome(str) {
  if (typeof str !== 'string' || str.replace(/\s+/g, '').length === 0) {
    return null;
  }

  let normalizedStr = str.toLowerCase().replace(/\s+/g, '');
  let reverseStr = normalizedStr.split('').reverse().join('');
  return normalizedStr === reverseStr;
}
module.exports = isPalindrome;
