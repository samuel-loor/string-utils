// Devuelve el carácter que más veces se repite en el string.
// Ignora espacios
// No distingue entre mayúsculas y minúsculas
// En caso de empate, devuelve el primer carácter que aparece

function mostFrequentChar(str) {
  if (typeof str !== 'string' || str.replace(/\s+/g, '').length === 0) {
    return null;
  }
  let normalizedStr = str.toLowerCase().replace(/\s+/g, '').split('');
  let countedCharacters = {};
  let maxNumber = 0;
  let mostFrequent = '';
  normalizedStr.forEach((element) => {
    if (countedCharacters[element]) {
      countedCharacters[element]++;
    } else {
      countedCharacters[element] = 1;
    }
  });

  for (let character of normalizedStr) {
    if (countedCharacters[character] > maxNumber) {
      maxNumber = countedCharacters[character];
      mostFrequent = character;
    }
  }
  return mostFrequent;
}
module.exports = mostFrequentChar;
