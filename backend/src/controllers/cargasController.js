// RUTA: src/controllers/cargasController.js
const supabase = require('../config/supabase');
const { generateShortId } = require('../utils/shortId');
const calculosService = require('../services/calculosService');

class CargasController {
  async getAllCargas(req, res) {
    try {
      const { data, error } = await supabase
        .from('cargas')
        .select('*, proveedor:proveedores(nombre)')
        .order('fecha_llegada', { ascending: false });

      if (error) throw error;
      res.status(200).json(data);
    } catch (error) {
      console.error('Error al obtener cargas:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async getCargaById(req, res) {
    const { id } = req.params;
    try {
      const { data: carga, error } = await supabase
        .from('cargas')
        .select(`*,proveedor:proveedores(nombre),metadatos_carga(*),metadatos_piezas(*),metadatos_subproductos(*),metadatos_cortes(*)`)
        .eq('id', id)
        .single();

      if (error) {
        if (error.code === 'PGRST116') return res.status(404).json({ error: 'Carga no encontrada.' });
        throw error;
      }

      res.status(200).json(carga);
    } catch (error) {
      console.error(`Error al obtener carga ${id}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async createCarga(req, res) {
    const { proveedor_id, cantidad_solicitada, tamano_promedio_por_pollo, precio_por_kg, merma_traslado = 0 } = req.body;
    try {
      const [{ data: constantesRaw, error: errConst }, { data: matrizDespiece, error: errMatriz }, { data: composicionSubproductos, error: errComp }, { data: recetasData, error: errRecetas }] = await Promise.all([
        supabase.from('constantes').select('*'),
        supabase.from('matriz_despiece').select('*'),
        supabase.from('composicion_subproductos').select('*'),
        supabase.from('recetas_cortes').select('*, componentes:componentes_corte(*)')
      ]);

      if (errConst || errMatriz || errComp || errRecetas) {
        throw new Error('Error al obtener las reglas de negocio de la base de datos.');
      }
      const constantes = constantesRaw.reduce((acc, c) => ({ ...acc, [c.clave]: c.valor_numerico }), {});

      const datosCargaParaCalculo = { pesoVivoKg: tamano_promedio_por_pollo, precioVivoPorKg: precio_por_kg };
      const resultadoCanal = calculosService.calcularCostoCanal(datosCargaParaCalculo, constantes);
      const resultadosPiezas = calculosService.calcularDespieceDigital(resultadoCanal, matrizDespiece);

      let resultadosSubproductos = [];
      for (const pieza of resultadosPiezas) {
        const subproductosDePieza = calculosService.calcularSubproductos(pieza, composicionSubproductos);
        resultadosSubproductos.push(...subproductosDePieza);
      }

      const catalogoCostos = new Map();
      resultadosPiezas.forEach(p => catalogoCostos.set(p.codigo_pieza, { peso_kg: p.peso_pieza_kg, costo_por_kg: p.costo_por_kg_pieza }));
      resultadosSubproductos.forEach(s => catalogoCostos.set(s.codigo_subproducto, { peso_kg: s.peso_subproducto_kg, costo_por_kg: s.costo_por_kg_subproducto }));

      const resultadosCortes = calculosService.calcularCortes(recetasData, catalogoCostos);

      const costoTotalCarga = cantidad_solicitada * tamano_promedio_por_pollo * precio_por_kg;
      const rpcParams = {
        _carga_id: generateShortId(),
        _proveedor_id: proveedor_id,
        _cantidad_solicitada: cantidad_solicitada,
        _tamano_promedio_por_pollo: tamano_promedio_por_pollo,
        _precio_por_kg: precio_por_kg,
        _merma_traslado: merma_traslado,
        _costo_total_carga: costoTotalCarga,
        _movimiento_inicial_id: generateShortId(),
        _metadatos_carga_json: { ...datosCargaParaCalculo, ...resultadoCanal },
        _metadatos_piezas_json: resultadosPiezas,
        _metadatos_subproductos_json: resultadosSubproductos,
        _metadatos_cortes_json: resultadosCortes
      };

      const { data: cargaCreada, error: rpcError } = await supabase.rpc('crear_carga_completa', rpcParams);
      if (rpcError) throw rpcError;
      res.status(201).json({ message: 'Carga registrada y calculada exitosamente.', data: cargaCreada[0] });
    } catch (error) {
      console.error('Error catastrófico al crear la carga:', error.message);
      res.status(500).json({ error: 'No se pudo completar la operación. Revise los logs del servidor.' });
    }
  }

  // --- NUEVO MÉTODO ---
  async getStock(req, res) {
    try {
      const { data, error } = await supabase.rpc('get_stock_total_pollos');
      if (error) throw error;
      res.status(200).json({ stock_total_pollos_vivos: data });
    } catch (error) {
      console.error('Error al obtener el stock:', error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  // --- NUEVO MÉTODO ---
  async updateEstadoPago(req, res) {
    const { id } = req.params;
    const { estado_pago } = req.body;
    try {
      const { data, error } = await supabase.from('cargas').update({ estado_pago }).eq('id', id).select().single();
      if (error) {
        if (error.code === 'PGRST116') return res.status(404).json({ error: 'Carga no encontrada para actualizar.' });
        throw error;
      }
      res.status(200).json(data);
    } catch (error) {
      console.error(`Error al actualizar estado de pago de la carga ${id}:`, error.message);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }
}

module.exports = new CargasController();