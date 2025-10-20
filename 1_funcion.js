// 1_funcion.js
// Transformación de declaración a expresión de función
const example = function(a, b, c) {
  return a + b + c;
};

// Export (no obligatorio en browser) - solo para pruebas en node
if (typeof module !== 'undefined') module.exports = { example };