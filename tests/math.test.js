const { sumar, restar, multiplicar, dividir } = require('../src/math');

describe('math', () => {
  test('sumar dos enteros positivos', () => {
    expect(sumar(2, 3)).toBe(5);
  });

  test('restar da resultado correcto', () => {
    expect(restar(10, 4)).toBe(6);
  });

  test('multiplicar funciona con cero', () => {
    expect(multiplicar(7, 0)).toBe(0);
  });

  test('sumar con números negativos', () => {
    expect(sumar(-5, 3)).toBe(-2);
  });

  test('multiplicar negativos da positivo', () => {
    expect(multiplicar(-3, -4)).toBe(12);
  });

  test('dividir caso normal', () => {
    expect(dividir(10, 2)).toBe(5);
  });

  test('dividir con resultado decimal', () => {
    expect(dividir(7, 2)).toBe(3.5);
  });

  test('dividir por cero lanza error', () => {
    expect(() => dividir(5, 0)).toThrow();
  });
});
