/**
* Suma dos números y devuelve el resultado.
* @param {number} a - Primer sumando.
* @param {number} b - Segundo sumando.
* @returns {number} La suma de ambos números.
*/
function sumar(a, b) {
 return a + b;
}
/**
* Saluda a un usuario por su nombre.
* @param {string} nombre - Nombre de la persona.
* @param {boolean} [formal=false] - Indica si el saludo debe ser formal
(opcional).
* @returns {string} Mensaje de saludo personalizado.
*/
function saludar(nombre, formal = false) {
 return formal ? `Buenos días, ${nombre}.` : `¡Hola, ${nombre}!`;
}