// RUTA: src/controllers/configuracionController.js
const supabase = require('../config/supabase');

class ConfiguracionController {
  async getConstantes(req, res) {
    try {
      const { data, error } = await supabase.from('constantes').select('*');
      if (error) throw error;
      res.status(200).json(data);
    } catch (error) {
      console.error('Error al obtener constantes:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async updateConstante(req, res) {
    const { clave } = req.params;
    const { valor_numerico, valor_texto } = req.body;
    try {
      const { data, error } = await supabase
        .from('constantes')
        .update({ valor_numerico, valor_texto })
        .eq('clave', clave)
        .select().single();
      if (error) {
        if (error.code === 'PGRST116') return res.status(404).json({ error: `Constante con clave "${clave}" no encontrada.` });
        throw error;
      }
      res.status(200).json(data);
    } catch (error) {
      console.error(`Error al actualizar constante ${clave}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async getMatrizDespiece(req, res) {
    try {
      const { data, error } = await supabase.from('matriz_despiece').select('*').order('codigo_pieza');
      if (error) throw error;
      res.status(200).json(data);
    } catch (error) {
      console.error('Error al obtener la matriz de despiece:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async updatePiezaMatriz(req, res) {
    const { codigo_pieza } = req.params;
    const { porcentaje_peso, porcentaje_costo } = req.body;
    try {
      const { data, error } = await supabase.rpc('update_matriz_despiece_atomic', {
        _codigo_pieza: codigo_pieza,
        _porcentaje_peso: porcentaje_peso,
        _porcentaje_costo: porcentaje_costo
      });

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      res.status(200).json(data);
    } catch (error) {
      console.error(`Error al actualizar pieza ${codigo_pieza}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  // --- NUEVO MÉTODO AÑADIDO CORRECTAMENTE ---
  async updateMatrizBatch(req, res) {
    const { updates } = req.body; // Se espera un array de actualizaciones
    try {
      const { data, error } = await supabase.rpc('update_matriz_batch', { updates });
      if (error) {
        return res.status(400).json({ error: error.message });
      }
      res.status(200).json(data);
    } catch (error)
    {
      console.error('Error al actualizar matriz en lote:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }
} // <-- El método debe estar ANTES de esta llave de cierre de la clase

module.exports = new ConfiguracionController();