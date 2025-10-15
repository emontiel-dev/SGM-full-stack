// RUTA: src/routes/cargas.routes.js
const { Router } = require('express');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middlewares/validation');
const cargasController = require('../controllers/cargasController');

const router = Router();

const createCargaRules = [
  body('proveedor_id').isString().notEmpty().withMessage('El proveedor_id es obligatorio.'),
  body('cantidad_solicitada').isInt({ gt: 0 }).withMessage('La cantidad solicitada debe ser un entero > 0.'),
  body('tamano_promedio_por_pollo').isFloat({ gt: 0 }).withMessage('El tamaño promedio debe ser un número > 0.'),
  body('precio_por_kg').isFloat({ gt: 0 }).withMessage('El precio por kg debe ser un número > 0.'),
  body('merma_traslado').optional().isInt({ gte: 0 }).withMessage('La merma no puede ser negativa.')
];

const updateEstadoPagoRules = [
  body('estado_pago').isIn(['pendiente', 'pagado']).withMessage('El valor solo puede ser "pendiente" o "pagado".')
];

router.get('/', cargasController.getAllCargas);
router.get('/stock', cargasController.getStock); // IMPORTANTE: Antes de /:id
router.get('/:id', cargasController.getCargaById);
router.post('/', createCargaRules, handleValidationErrors, cargasController.createCarga);
router.patch('/:id/estado-pago', updateEstadoPagoRules, handleValidationErrors, cargasController.updateEstadoPago);

module.exports = router;