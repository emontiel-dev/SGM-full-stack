// Importar la función necesaria desde la librería de Supabase
const { createClient } = require('@supabase/supabase-js');

// Cargar las variables de entorno de forma segura
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// --- Verificación de Seguridad ---
// Es una buena práctica asegurarse de que las variables de entorno críticas existan.
// Si no se encuentran, la aplicación se detendrá inmediatamente con un error claro.
if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Error crítico: Las variables de entorno de Supabase (URL y SERVICE_ROLE_KEY) no están definidas. Revisa tus Secrets.');
}

// Crear una única instancia del cliente de Supabase para ser usada en toda la aplicación.
// Usamos la SERVICE_ROLE_KEY para que el backend tenga acceso total a la base de datos.
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    // Deshabilitamos la persistencia de sesión en el lado del servidor.
    persistSession: false
  }
});

// Exportar la instancia del cliente para que otros módulos puedan usarla.
module.exports = supabase;