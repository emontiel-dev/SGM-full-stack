// RUTA: src/controllers/movimientosController.js
const supabase = require('../config/supabase');
const { generateShortId } = require('../utils/shortId');

class MovimientosController {
  async getMovimientosPorCarga(req, res) {
    const { cargaId } = req.params;
    try {
      const { data, error } = await supabase.from('movimientos').select('*').eq('carga_id', cargaId).order('fecha', { ascending: false });
      if (error) throw error;
      res.status(200).json(data);
    } catch (error) {
      console.error(`Error al obtener movimientos para la carga ${cargaId}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async createMovimiento(req, res) {
    const { carga_id, tipo, cantidad, notas } = req.body;
    try {
      const nuevoMovimiento = { id: generateShortId(), carga_id, tipo, cantidad, notas };
      const { data, error } = await supabase.from('movimientos').insert(nuevoMovimiento).select().single();
      if (error) throw error;
      res.status(201).json(data);
    } catch (error) {
      console.error('Error al crear movimiento:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }
}

module.exports = new MovimientosController();