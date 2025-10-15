/**
 * @jest-environment node
 */
const request = require('supertest');
const app = require('../app'); // Importamos nuestra app de Express
const supabase = require('../src/config/supabase'); // Importamos supabase para la limpieza

// Usaremos un único describe para controlar el flujo de las pruebas
describe('Flujo completo de la API de Pollería Montiel', () => {
  
  let proveedorId;
  let cargaId;

  // --- Limpieza Final ---
  // afterAll se ejecutará una vez al final de todas las pruebas en este archivo.
  afterAll(async () => {
    // Es importante limpiar en orden inverso a la creación para evitar errores de FK
    if (cargaId) {
      await supabase.from('cargas').delete().eq('id', cargaId);
    }
    if (proveedorId) {
      await supabase.from('proveedores').delete().eq('id', proveedorId);
    }
  });

  // --- PRUEBAS DE PROVEEDORES ---
  test('1. POST /api/proveedores - Debería crear un nuevo proveedor', async () => {
    const response = await request(app)
      .post('/api/proveedores')
      .send({
        nombre: 'Proveedor de Prueba Jest',
        telefono: ['1234567890'],
        nombre_negocio: 'Jest Test Farm'
      });
    
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
    proveedorId = response.body.id; // ¡Crítico! Guardamos el ID para usarlo después.
    expect(proveedorId).toBeDefined();
  });

  test('2. GET /api/proveedores - Debería obtener la lista de proveedores', async () => {
    // Asegurarnos que proveedorId existe antes de continuar
    expect(proveedorId).toBeDefined();
    const response = await request(app).get('/api/proveedores');
    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.some(p => p.id === proveedorId)).toBe(true);
  });

  // --- PRUEBAS DE CARGAS ---
  test('3. POST /api/cargas - Debería fallar al crear una carga con un proveedor_id inexistente', async () => {
    const cargaData = {
      proveedor_id: 'FAKEID',
      cantidad_solicitada: 100,
      tamano_promedio_por_pollo: 2.5,
      precio_por_kg: 30.0
    };
    const response = await request(app).post('/api/cargas').send(cargaData);
    // Esperamos un error 500 porque la DB rechaza la FK. Es el comportamiento esperado.
    expect(response.statusCode).toBe(500); 
  });

  test('4. POST /api/cargas - Debería crear una nueva carga exitosamente', async () => {
    expect(proveedorId).toBeDefined(); // Verificación crucial
    const cargaData = {
      proveedor_id: proveedorId, // Usamos el ID real
      cantidad_solicitada: 100,
      tamano_promedio_por_pollo: 2.5,
      precio_por_kg: 30.0,
      merma_traslado: 5
    };
    const response = await request(app).post('/api/cargas').send(cargaData);
    
    // Verificamos la respuesta
    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe('Carga registrada y calculada exitosamente.');
    expect(response.body.data).toHaveProperty('id');
    cargaId = response.body.data.id; // ¡Crítico! Guardamos el ID de la carga.
    expect(cargaId).toBeDefined();
  });

  test('5. GET /api/cargas/:id - Debería obtener la carga creada con sus metadatos', async () => {
    expect(cargaId).toBeDefined();
    const response = await request(app).get(`/api/cargas/${cargaId}`);
    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(cargaId);
    expect(response.body).toHaveProperty('metadatos_carga');
    expect(response.body.metadatos_piezas.length).toBeGreaterThan(0);
  });

  // --- PRUEBAS DE MOVIMIENTOS ---
  test('6. POST /api/movimientos - Debería crear un nuevo movimiento de salida', async () => {
    expect(cargaId).toBeDefined();
    const movimientoData = {
      carga_id: cargaId,
      tipo: 'salida',
      cantidad: 20,
      notas: 'Salida de prueba Jest'
    };
    const response = await request(app).post('/api/movimientos').send(movimientoData);
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.cantidad).toBe(20);
  });

  test('7. GET /api/movimientos/carga/:cargaId - Debería obtener los movimientos de la carga', async () => {
    expect(cargaId).toBeDefined();
    const response = await request(app).get(`/api/movimientos/carga/${cargaId}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
    // Ahora debe haber 2: la 'entrada' automática y la 'salida' que creamos.
    expect(response.body.length).toBe(2); 
  });
}); 