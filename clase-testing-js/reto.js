// 🎮 RETO FINAL: FizzBuzz
function fizzBuzz(n) {
  // Comprobar que sea un número entero positivo
  if (typeof n !== 'number' || !Number.isInteger(n) || n <= 0) {
    throw new Error('El argumento debe ser un número entero positivo');
  }

  // Si es divisible entre 3 y 5
  if (n % 3 === 0 && n % 5 === 0) {
    return 'FizzBuzz';
  }

  // Si es divisible entre 3
  if (n % 3 === 0) {
    return 'Fizz';
  }

  // Si es divisible entre 5
  if (n % 5 === 0) {
    return 'Buzz';
  }

  // Si no es divisible entre ninguno
  return String(n);
}

module.exports = { fizzBuzz };