// Módulo con las operaciones matemáticas básicas que expone la API.
// Por ahora no validamos entradas, eso lo dejamos para más adelante.

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    throw new Error('División por cero');
  }
  return a / b;
}

module.exports = { sumar, restar, multiplicar, dividir };
