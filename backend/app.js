// Carga las variables de entorno desde los Secrets de Replit o un archivo .env
require('dotenv').config();

// --- Importación de Módulos ---
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./src/routes'); // Importa el enrutador principal

// --- Inicialización de la Aplicación Express ---
const app = express();

// --- Middlewares Esenciales ---
// 1. Habilita CORS para permitir peticiones desde cualquier origen.
//    Para producción, se podría configurar para un origen específico: cors({ origin: 'https://mi-frontend.com' })
app.use(cors());

// 2. Parsea el cuerpo de las peticiones entrantes en formato JSON.
//    Esto es fundamental para que req.body funcione en las rutas POST y PUT.
app.use(express.json());

// --- Rutas de la API ---
// Monta el enrutador principal en el prefijo '/api'.
// Todas las rutas definidas en src/routes estarán bajo este prefijo.
// Ejemplo: GET /api/proveedores, POST /api/cargas
app.use('/api', apiRoutes);

// --- Endpoint de Verificación de Estado (Health Check) ---
// Una ruta simple para confirmar que el servidor está en línea.
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    message: 'Servidor de Pollería Montiel está funcionando.'
  });
});

// --- Manejo de Rutas no Encontradas (404) ---
// Este middleware se ejecuta si ninguna de las rutas anteriores coincide.
app.use((req, res) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

// --- Inicio del Servidor ---
//const PORT = process.env.PORT || 3001;
//app.listen(PORT, () => {
//  console.log(`🚀 Servidor de Pollería Montiel escuchando en el puerto ${PORT}`);
//  console.log(`🔗 Endpoint de Health Check disponible en: http://localhost:${PORT}/health`);
//});

// --- Inicio del Servidor ---
const PORT = process.env.PORT || 3000;

// Solo inicia el servidor si el archivo se ejecuta directamente
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor de Pollería Montiel escuchando en el puerto ${PORT}`);
    console.log(`🔗 Endpoint de Health Check disponible en: http://localhost:${PORT}/health`);
  });
}

// Exporta la aplicación para que pueda ser usada en las pruebas
module.exports = app;