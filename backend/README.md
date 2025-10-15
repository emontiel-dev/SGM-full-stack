# API de Gestión - Pollería Montiel

Backend y API RESTful para el sistema de gestión de la Pollería Montiel. Centraliza la lógica de negocio para control de inventario, proveedores y cálculo automatizado de costos.

---

## Stack Tecnológico

-   **Backend:** Node.js, Express.js
-   **Base de Datos:** Supabase (PostgreSQL)
-   **Validación:** `express-validator`
-   **Entorno:** Replit

---

## Documentación de la API

**URL Base:** `/api`

### Respuestas de Error de Validación (400 Bad Request)

Si una solicitud contiene datos inválidos, la API responderá con un código `400` y un cuerpo JSON detallando los errores.
```json
{
  "errors": [
    {
      "type": "field",
      "value": -10,
      "msg": "La cantidad solicitada debe ser un entero > 0.",
      "path": "cantidad_solicitada",
      "location": "body"
    }
  ]
}
```

---

### Entidad: Proveedores (`/api/proveedores`)

-   **`GET /`**: Obtiene todos los proveedores.
-   **`GET /:id`**: Obtiene un proveedor por ID.
-   **`POST /`**: Crea un nuevo proveedor.
-   **`PUT /:id`**: Actualiza un proveedor.
-   **`DELETE /:id`**: Elimina un proveedor.

---

### Entidad: Cargas (`/api/cargas`)

-   **`GET /`**: Obtiene todas las cargas.
-   **`GET /stock`**: **(Nuevo)** Obtiene el inventario total de pollos vivos.
    -   **Respuesta Exitosa (200 OK):**
        ```json
        {
          "stock_total_pollos_vivos": 875
        }
        ```
-   **`GET /:id`**: Obtiene una carga con todos sus metadatos de costos.
-   **`POST /`**: Crea una nueva carga y calcula sus costos.
-   **`PATCH /:id/estado-pago`**: **(Nuevo)** Actualiza el estado de pago de una carga.
    -   **Body:**
        ```json
        {
          "estado_pago": "pagado"
        }
        ```
    -   **Validación:** El valor de `estado_pago` solo puede ser `pendiente` o `pagado`.

---

### Entidad: Movimientos (`/api/movimientos`)

-   **`GET /carga/:cargaId`**: Obtiene todos los movimientos de una carga.
-   **`POST /`**: Crea un nuevo movimiento de **salida** para una carga.
    -   **Validación:** El `tipo` solo puede ser `salida`. La `cantidad` debe ser mayor a 0.

---

### Entidad: Configuración (`/api/configuracion`)

**Nota:** Estos endpoints son para administradores y deben protegerse en una futura implementación con autenticación.

-   **`GET /constantes`**: Obtiene todas las constantes del negocio (ej. rendimiento, costos fijos).
-   **`PUT /constantes/:clave`**: Actualiza el valor de una constante específica.
-   **`GET /matriz-despiece`**: Obtiene la matriz de despiece completa.
-   **`PUT /matriz-despiece/:codigo_pieza`**: Actualiza los porcentajes de una pieza.
    -   **Validación Crítica:** La API (a través de la base de datos) rechazará la actualización si el total de `% peso` o `% costo` de toda la matriz deja de sumar 100%.
    -   **Body (Ejemplo):**
        ```json
        {
          "porcentaje_peso": 36.0,
          "porcentaje_costo": 51.0
        }
        ```
```