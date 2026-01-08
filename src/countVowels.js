// Cuenta cuántas vocales contiene un string.
// Ignora mayúsculas y espacios
// Retorna null si el argumento no es un string*/

function countVowels(str) {
  if (typeof str !== 'string') {
    return null;
  } else if (str.length === 0) {
    return 0;
  }
  let vowels = ['a', 'e', 'i', 'o', 'u'];
  let strFormat = str.toLowerCase().replace(/\s+/g, '').split('');
  let numbersVowels = 0;
  strFormat.forEach((element) => {
    if (vowels.includes(element)) {
      numbersVowels += 1;
    }
  });
  return numbersVowels;
}

module.exports = countVowels;
