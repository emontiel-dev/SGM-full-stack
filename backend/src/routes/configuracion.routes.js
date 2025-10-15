// RUTA: src/routes/configuracion.routes.js
const { Router } = require('express');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middlewares/validation');
const configuracionController = require('../controllers/configuracionController');

const router = Router();

// --- Rutas de Constantes ---
router.get('/constantes', configuracionController.getConstantes);
router.put('/constantes/:clave',
  [
    body('valor_numerico').optional({ nullable: true }).isFloat().withMessage('El valor debe ser numérico.'),
    body('valor_texto').optional({ nullable: true }).isString().withMessage('El valor debe ser texto.'),
  ],
  handleValidationErrors,
  configuracionController.updateConstante
);

// Dentro de configuracion.routes.js, añade esta nueva ruta
router.put('/matriz-despiece',
  [
    body('updates').isArray({ min: 1 }).withMessage('Se requiere un array de actualizaciones.'),
    body('updates.*.codigo_pieza').isString().notEmpty().withMessage('Cada actualización debe tener un codigo_pieza.'),
    body('updates.*.porcentaje_peso').isFloat({ min: 0, max: 100 }).withMessage('El porcentaje de peso debe ser un número entre 0 y 100.'),
    body('updates.*.porcentaje_costo').isFloat({ min: 0, max: 100 }).withMessage('El porcentaje de costo debe ser un número entre 0 y 100.')
  ],
  handleValidationErrors,
  configuracionController.updateMatrizBatch
);

// --- Rutas de Matriz de Despiece ---
router.get('/matriz-despiece', configuracionController.getMatrizDespiece);
router.put('/matriz-despiece/:codigo_pieza',
  [
    body('porcentaje_peso').isFloat({ min: 0, max: 100 }).withMessage('El porcentaje de peso debe ser un número entre 0 y 100.'),
    body('porcentaje_costo').isFloat({ min: 0, max: 100 }).withMessage('El porcentaje de costo debe ser un número entre 0 y 100.')
  ],
  handleValidationErrors,
  configuracionController.updatePiezaMatriz
);

module.exports = router;