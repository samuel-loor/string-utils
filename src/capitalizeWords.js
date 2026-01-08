//Convierte la primera letra de cada palabra en mayúscula.

function capitalizeWords(str) {
  if (typeof str !== 'string') {
    return null;
  } else if (str.length === 0) {
    return '';
  }

  let strFormat = str.toLowerCase().trim().split(' ');
  let strUpperCase = [];
  strFormat.forEach((element) => {
    strUpperCase.push(element.charAt(0).toUpperCase() + element.slice(1));
  });
  return strUpperCase.join(' ');
}

module.exports = capitalizeWords;
