// RUTA: src/routes/index.js
const { Router } = require('express');

const proveedoresRoutes = require('./proveedores.routes');
const cargasRoutes = require('./cargas.routes');
const movimientosRoutes = require('./movimientos.routes');
const configuracionRoutes = require('./configuracion.routes'); // <-- AÑADIDO

const router = Router();

router.use('/proveedores', proveedoresRoutes);
router.use('/cargas', cargasRoutes);
router.use('/movimientos', movimientosRoutes);
router.use('/configuracion', configuracionRoutes); // <-- AÑADIDO

module.exports = router;