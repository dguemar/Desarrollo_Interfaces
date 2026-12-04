// 📧 Validador de Emails — TDD nivel medio

function validarEmail(email) {
  // Comprobar si está vacío o no se ha pasado argumento
  if (email === undefined || email === null || email === '') {
    throw new Error('El email no puede estar vacío');
  }

  // Comprobar que sea un string
  if (typeof email !== 'string') {
    throw new Error('El email debe ser un string');
  }

  // Eliminar espacios al principio y al final
  email = email.trim();

  // Comprobar que no esté vacío después de limpiar
  if (email === '') {
    throw new Error('El email no puede estar vacío');
  }

  // Expresión regular para validar emails
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Devolver siempre true o false
  return regex.test(email);
}

module.exports = { validarEmail };