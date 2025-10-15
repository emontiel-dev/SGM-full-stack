class CalculosService {

  /**
   * Calcula el costo y peso de un pollo en canal.
   * @param {object} datosCarga - Datos de la carga.
   * @param {number} datosCarga.pesoVivoKg - Peso promedio del pollo vivo.
   * @param {number} datosCarga.precioVivoPorKg - Precio de compra del pollo vivo por kg.
   * @param {object} constantes - Objeto con las constantes del negocio.
   * @param {number} constantes.gastos_adquisicion_por_kg
   * @param {number} constantes.rendimiento_pct
   * @param {number} constantes.costo_fijo_procesamiento_por_pollo
   * @returns {object} Objeto con los resultados del cálculo del canal.
   */
  calcularCostoCanal(datosCarga, constantes) {
    const { pesoVivoKg, precioVivoPorKg } = datosCarga;
    const { gastos_adquisicion_por_kg, rendimiento_pct, costo_fijo_procesamiento_por_pollo } = constantes;

    // 1. Costo Vivo Adquirido por kg
    const costoVivoAdquiridoPorKg = precioVivoPorKg + gastos_adquisicion_por_kg;

    // 2. Costo Total de la Materia Prima
    const costoTotalMateriaPrima = pesoVivoKg * costoVivoAdquiridoPorKg;

    // 3. Costo Total del Pollo en Canal
    const costoTotalCanal = costoTotalMateriaPrima + costo_fijo_procesamiento_por_pollo;

    // 4. Peso Final del Pollo en Canal
    const pesoCanalKg = pesoVivoKg * (rendimiento_pct / 100);

    // 5. Costo por Kg del Pollo en Canal
    const costoCanalPorKg = costoTotalCanal / pesoCanalKg;

    return {
      costoTotalCanal,
      pesoCanalKg,
      costoCanalPorKg,
    };
  }

  /**
   * Distribuye el costo y peso del canal entre las piezas primarias.
   * @param {object} resultadoCanal - El resultado de calcularCostoCanal.
   * @param {number} resultadoCanal.costoTotalCanal
   * @param {number} resultadoCanal.pesoCanalKg
   * @param {Array<object>} matrizDespiece - La matriz de despiece desde la BD.
   * @returns {Array<object>} Un array con los datos calculados para cada pieza.
   */
  calcularDespieceDigital(resultadoCanal, matrizDespiece) {
    const { costoTotalCanal, pesoCanalKg } = resultadoCanal;
    const resultadosPiezas = [];

    for (const pieza of matrizDespiece) {
      const pesoPiezaKg = pesoCanalKg * (pieza.porcentaje_peso / 100);
      const costoPiezaTotal = costoTotalCanal * (pieza.porcentaje_costo / 100);
      // Se previene división por cero, aunque con datos válidos no debería ocurrir.
      const costoPorKgPieza = pesoPiezaKg > 0 ? costoPiezaTotal / pesoPiezaKg : 0;

      resultadosPiezas.push({
        codigo_pieza: pieza.codigo_pieza,
        nombre_pieza: pieza.nombre_pieza,
        peso_pieza_kg: pesoPiezaKg,
        costo_pieza_total: costoPiezaTotal,
        costo_por_kg_pieza: costoPorKgPieza,
      });
    }
    return resultadosPiezas;
  }

    /**
   * Calcula los costos y pesos de los subproductos de una pieza.
   * @param {object} piezaPadre - Una pieza del resultado de calcularDespieceDigital.
   * @param {Array<object>} composiciones - Lista de todas las composiciones de subproductos.
   * @returns {Array<object>} Un array con los datos calculados para cada subproducto.
   */
  calcularSubproductos(piezaPadre, composiciones) {
    const resultadosSubproductos = [];
    const composicionParaPieza = composiciones.filter(c => c.pieza_padre_codigo === piezaPadre.codigo_pieza);

    if (composicionParaPieza.length === 0) return [];

    // Determinar si es modelo de absorción (al menos un subproducto no tiene % de costo)
    const esModeloAbsorcion = composicionParaPieza.some(c => c.costo_distribucion_porcentaje === null);

    if (esModeloAbsorcion) {
        const subproductoPrincipal = composicionParaPieza.find(c => c.es_principal);
        if (!subproductoPrincipal) {
            // Caso de error: modelo de absorción sin subproducto principal definido.
            // Por seguridad, se distribuye por peso.
            console.warn(`Advertencia: Modelo de absorción para ${piezaPadre.codigo_pieza} sin subproducto principal. Se distribuye costo por peso.`);
        }

        for (const subproductoDef of composicionParaPieza) {
            const pesoSubproductoKg = piezaPadre.peso_pieza_kg * (subproductoDef.rendimiento_porcentaje / 100);
            let costoSubproductoTotal = 0;

            if (subproductoPrincipal && subproductoDef.codigo_subproducto === subproductoPrincipal.codigo_subproducto) {
                // La pieza principal absorbe el 100% del costo
                costoSubproductoTotal = piezaPadre.costo_pieza_total;
            } else {
                // Las otras piezas (desperdicio) tienen costo 0
                costoSubproductoTotal = 0;
            }
            
            const costoPorKgSubproducto = pesoSubproductoKg > 0 ? costoSubproductoTotal / pesoSubproductoKg : 0;

            resultadosSubproductos.push({
                codigo_pieza_padre: piezaPadre.codigo_pieza,
                codigo_subproducto: subproductoDef.codigo_subproducto,
                nombre_subproducto: subproductoDef.nombre_subproducto,
                peso_subproducto_kg: pesoSubproductoKg,
                costo_subproducto_total: costoSubproductoTotal,
                costo_por_kg_subproducto: costoPorKgSubproducto,
                modelo_usado: 'absorcion',
            });
        }
    } else { // Modelo de Distribución de Valor
        for (const subproductoDef of composicionParaPieza) {
            const pesoSubproductoKg = piezaPadre.peso_pieza_kg * (subproductoDef.rendimiento_porcentaje / 100);
            const costoSubproductoTotal = piezaPadre.costo_pieza_total * (subproductoDef.costo_distribucion_porcentaje / 100);
            const costoPorKgSubproducto = pesoSubproductoKg > 0 ? costoSubproductoTotal / pesoSubproductoKg : 0;
            
            resultadosSubproductos.push({
                codigo_pieza_padre: piezaPadre.codigo_pieza,
                codigo_subproducto: subproductoDef.codigo_subproducto,
                nombre_subproducto: subproductoDef.nombre_subproducto,
                peso_subproducto_kg: pesoSubproductoKg,
                costo_subproducto_total: costoSubproductoTotal,
                costo_por_kg_subproducto: costoPorKgSubproducto,
                modelo_usado: 'distribucion',
            });
        }
    }
    return resultadosSubproductos;
  }

  /**
   * Calcula el costo y peso de los cortes compuestos.
   * @param {Array<object>} recetasCortes - Las recetas con sus componentes.
   * @param {Map<string, object>} catalogoCostos - Un mapa con 'codigo_pieza' -> { peso_kg, costo_por_kg }.
   * @returns {Array<object>} Un array con los datos calculados para cada corte.
   */
  calcularCortes(recetasCortes, catalogoCostos) {
    const resultadosCortes = [];

    for (const receta of recetasCortes) {
      let pesoTotalCorteKg = 0;
      let costoTotalCorte = 0;
      let piezasTotalesCorte = 0;

      for (const componente of receta.componentes) {
        const infoComponente = catalogoCostos.get(componente.codigo_pieza);

        if (infoComponente) {
          const pesoComponenteKg = infoComponente.peso_kg * componente.cantidad_piezas;
          const costoComponente = pesoComponenteKg * infoComponente.costo_por_kg;
          
          pesoTotalCorteKg += pesoComponenteKg;
          costoTotalCorte += costoComponente;
          piezasTotalesCorte += componente.cantidad_piezas;
        }
      }

      const costoPorKgCorte = pesoTotalCorteKg > 0 ? costoTotalCorte / pesoTotalCorteKg : 0;

      resultadosCortes.push({
        codigo_corte: receta.codigo_corte,
        nombre_corte: receta.nombre_corte,
        piezas_totales: piezasTotalesCorte,
        peso_total_kg: pesoTotalCorteKg,
        costo_total: costoTotalCorte,
        costo_por_kg: costoPorKgCorte,
      });
    }
    return resultadosCortes;
  }
}

// Exportamos una única instancia de la clase.
module.exports = new CalculosService();