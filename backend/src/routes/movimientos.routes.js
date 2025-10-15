// RUTA: src/routes/movimientos.routes.js
const { Router } = require('express');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middlewares/validation');
const movimientosController = require('../controllers/movimientosController');

const router = Router();

const createMovimientoRules = [
  body('carga_id').isString().notEmpty().withMessage('El campo "carga_id" es obligatorio.'),
  body('tipo').isIn(['salida']).withMessage('Solo se pueden crear movimientos de tipo "salida".'),
  body('cantidad').isInt({ gt: 0 }).withMessage('La cantidad debe ser un entero > 0.')
];

router.post('/', createMovimientoRules, handleValidationErrors, movimientosController.createMovimiento);
router.get('/carga/:cargaId', movimientosController.getMovimientosPorCarga);

module.exports = router;