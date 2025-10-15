// RUTA: src/controllers/proveedoresController.js
const supabase = require('../config/supabase');
const { generateShortId } = require('../utils/shortId');

class ProveedoresController {
  async getAllProveedores(req, res) {
    try {
      const { data, error } = await supabase.from('proveedores').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      res.status(200).json(data);
    } catch (error) {
      console.error('Error al obtener proveedores:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async getProveedorById(req, res) {
    const { id } = req.params;
    try {
      const { data, error } = await supabase.from('proveedores').select('*').eq('id', id).single();
      if (error) {
        if (error.code === 'PGRST116') { return res.status(404).json({ error: 'Proveedor no encontrado.' }); }
        throw error;
      }
      res.status(200).json(data);
    } catch (error) {
      console.error(`Error al obtener proveedor ${id}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async createProveedor(req, res) {
    const { nombre, telefono, datos_pago, nombre_negocio } = req.body;
    try {
      const nuevoProveedor = { id: generateShortId(), nombre, telefono, datos_pago, nombre_negocio };
      const { data, error } = await supabase.from('proveedores').insert(nuevoProveedor).select().single();
      if (error) throw error;
      res.status(201).json(data);
    } catch (error) {
      console.error('Error al crear proveedor:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async updateProveedor(req, res) {
    const { id } = req.params;
    const { nombre, telefono, datos_pago, nombre_negocio } = req.body;
    try {
      const { data, error } = await supabase.from('proveedores').update({ nombre, telefono, datos_pago, nombre_negocio }).eq('id', id).select().single();
      if (error) {
        if (error.code === 'PGRST116') { return res.status(404).json({ error: 'Proveedor no encontrado para actualizar.' }); }
        throw error;
      }
      res.status(200).json(data);
    } catch (error) {
      console.error(`Error al actualizar proveedor ${id}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async deleteProveedor(req, res) {
    const { id } = req.params;
    try {
      const { error, count } = await supabase.from('proveedores').delete({ count: 'exact' }).eq('id', id);
      if (error) throw error;
      if (count === 0) { return res.status(404).json({ error: 'Proveedor no encontrado para eliminar.' }); }
      res.status(204).send();
    } catch (error) {
      console.error(`Error al eliminar proveedor ${id}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }
}

module.exports = new ProveedoresController();