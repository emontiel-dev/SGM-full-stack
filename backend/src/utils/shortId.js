// Se importa 'customAlphabet' de la librería 'nanoid' versión 3, que es compatible con CommonJS.
const { customAlphabet } = require('nanoid');

// Definimos un alfabeto claro y sin ambigüedades.
// Solo números y letras mayúsculas para evitar confusiones (ej. 1 y l, O y 0).
const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Creamos una función generadora de IDs configurada con nuestro alfabeto y una longitud de 5.
// Esto generará IDs como 'A1B2C', '9ZXYW', etc.
const nanoid = customAlphabet(ALPHABET, 5);

/**
 * Genera un ID único, corto y alfanumérico de 5 caracteres.
 * @returns {string} Un ID de 5 caracteres. Ejemplo: "X3K8V".
 */
const generateShortId = () => {
  return nanoid();
};

// Exportamos la función para que pueda ser utilizada en otras partes de la aplicación.
module.exports = {
  generateShortId
};