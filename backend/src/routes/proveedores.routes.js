// RUTA: src/routes/proveedores.routes.js
const { Router } = require('express');
const { body } = require('express-validator');
const { handleValidationErrors } = require('../middlewares/validation');
const proveedoresController = require('../controllers/proveedoresController');

const router = Router();

const proveedorValidationRules = [
  body('nombre').notEmpty().withMessage('El campo "nombre" es obligatorio.').isString(),
  body('telefono').optional({ nullable: true }).isArray().withMessage('El teléfono debe ser un array.'),
  body('telefono.*').optional({ nullable: true }).isString().withMessage('Cada teléfono debe ser un string.'),
  body('datos_pago').optional({ nullable: true }).isArray().withMessage('Los datos de pago deben ser un array.'),
];

router.get('/', proveedoresController.getAllProveedores);
router.get('/:id', proveedoresController.getProveedorById);
router.post('/', proveedorValidationRules, handleValidationErrors, proveedoresController.createProveedor);
router.put('/:id', proveedorValidationRules, handleValidationErrors, proveedoresController.updateProveedor);
router.delete('/:id', proveedoresController.deleteProveedor);

module.exports = router;