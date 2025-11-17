# 📦 API Carrito de Compras — Laravel 11 + Sanctum

Módulo para que usuarios con rol **cliente** gestionen su carrito. Todas las rutas están protegidas con `auth:sanctum` y `role:cliente`.

## 🔧 Requisitos y encabezados (todas las rutas)
- Base URL: http://127.0.0.1:8000  (ajústala según tu entorno)
- Headers obligatorios:
    Authorization: Bearer {TOKEN}
    Accept: application/json
    Content-Type: application/json

## 🗃️ Modelo de datos (según DER)
- Tabla: `carrito`
  - id (PK)
  - user_id (FK → users.id, on delete cascade)
  - producto_id (FK → productos.id, on delete cascade)
  - cantidad (int, min 1)
  - timestamps
- Restricción única: (user_id, producto_id) para evitar duplicados
- Relaciones:
  - Carrito belongsTo User
  - Carrito belongsTo Producto
- Respuestas incluyen el objeto `producto` (con `with('producto')`) para facilitar al frontend.

## 🛣️ Rutas (resumen rápido)
| Método | Ruta                  | Descripción                                  | Auth |
|------: |---------------------- |----------------------------------------------|:---:|
| GET    | /api/carrito          | Listar ítems del carrito del usuario         | ✅  |
| POST   | /api/carrito          | Agregar ítem (o incrementar cantidad si existe) | ✅ |
| PUT    | /api/carrito/{id}     | Actualizar cantidad de un ítem               | ✅  |
| DELETE | /api/carrito/{id}     | Eliminar un ítem del carrito                 | ✅  |
| DELETE | /api/carrito/clear    | Vaciar todo el carrito del usuario           | ✅  |

> `{id}` es el **ID del ítem** en la tabla `carrito`.

## 📌 Endpoints detallados

### 1) Listar productos del carrito
- Método: GET
- URL: /api/carrito
- Headers:
    Authorization: Bearer {TOKEN}
    Accept: application/json
- Respuesta 200 (ejemplo):
    [
      {
        "id": 1,
        "user_id": 3,
        "producto_id": 5,
        "cantidad": 2,
        "producto": {
          "id": 5,
          "nombre": "Donas de Chocolate",
          "precio": 2500,
          "stock": 100,
          "categoria_id": 1
        }
      }
    ]
- cURL:
    curl -X GET "{BASE_URL}/api/carrito" \
      -H "Authorization: Bearer {TOKEN}" \
      -H "Accept: application/json"

### 2) Agregar producto al carrito (si ya existe, incrementa la cantidad)
- Método: POST
- URL: /api/carrito
- Headers:
    Authorization: Bearer {TOKEN}
    Accept: application/json
    Content-Type: application/json
- Body JSON (ejemplo):
    {
      "producto_id": 5,
      "cantidad": 2
    }
- Respuesta 201 (ejemplo):
    {
      "message": "Producto agregado al carrito",
      "carrito": {
        "id": 1,
        "user_id": 3,
        "producto_id": 5,
        "cantidad": 2,
        "created_at": "2025-09-30T21:00:00.000000Z",
        "updated_at": "2025-09-30T21:00:00.000000Z"
      }
    }
- cURL:
    curl -X POST "{BASE_URL}/api/carrito" \
      -H "Authorization: Bearer {TOKEN}" \
      -H "Accept: application/json" \
      -H "Content-Type: application/json" \
      -d '{"producto_id":5,"cantidad":2}'

### 3) Actualizar cantidad de un ítem del carrito
- Método: PUT
- URL: /api/carrito/{id}
- Parámetro de ruta:
    id → ID del ítem en la tabla `carrito`
- Headers:
    Authorization: Bearer {TOKEN}
    Accept: application/json
    Content-Type: application/json
- Body JSON (ejemplo):
    {
      "cantidad": 5
    }
- Respuesta 200 (ejemplo):
    {
      "message": "Cantidad actualizada",
      "carrito": {
        "id": 1,
        "user_id": 3,
        "producto_id": 5,
        "cantidad": 5,
        "updated_at": "2025-09-30T21:10:00.000000Z"
      }
    }
- cURL:
    curl -X PUT "{BASE_URL}/api/carrito/1" \
      -H "Authorization: Bearer {TOKEN}" \
      -H "Accept: application/json" \
      -H "Content-Type: application/json" \
      -d '{"cantidad":5}'

### 4) Eliminar un ítem del carrito
- Método: DELETE
- URL: /api/carrito/{id}
- Headers:
    Authorization: Bearer {TOKEN}
    Accept: application/json
- Respuesta 200 (ejemplo):
    {
      "message": "Producto eliminado del carrito"
    }
  (Algunas implementaciones devuelven 204 sin body; ambas son válidas)
- cURL:
    curl -X DELETE "{BASE_URL}/api/carrito/1" \
      -H "Authorization: Bearer {TOKEN}" \
      -H "Accept: application/json"

### 5) Vaciar carrito completo del usuario autenticado
- Método: DELETE
- URL: /api/carrito/clear
- Headers:
    Authorization: Bearer {TOKEN}
    Accept: application/json
- Respuesta 200 (ejemplo):
    {
      "message": "Carrito vaciado"
    }
- cURL:
    curl -X DELETE "{BASE_URL}/api/carrito/clear" \
      -H "Authorization: Bearer {TOKEN}" \
      -H "Accept: application/json"

## ✅ Validaciones y mensajes de error

### Reglas de validación
- producto_id: required, exists:productos,id
- cantidad: required, integer, min:1

### 422 — Datos inválidos (ejemplos)
- Producto inexistente:
    {
      "message": "The given data was invalid.",
      "errors": {
        "producto_id": ["The selected producto id is invalid."]
      }
    }
- Cantidad menor a 1:
    {
      "message": "The given data was invalid.",
      "errors": {
        "cantidad": ["The cantidad must be at least 1."]
      }
    }
- Campos faltantes:
    {
      "message": "The producto id field is required. (and 1 more error)",
      "errors": {
        "producto_id": ["The producto id field is required."],
        "cantidad": ["The cantidad field is required."]
      }
    }

### 401 — Unauthenticated
- Sin token o token inválido:
    {
      "message": "Unauthenticated."
    }

### 403 — Forbidden
- Intento de manipular ítem de otro usuario:
    {
      "message": "Acceso denegado"
    }

## 🧪 Casos de prueba recomendados
1. Carrito vacío: GET /api/carrito → []
2. Agregar producto válido: POST /api/carrito con producto_id existente y cantidad >= 1
3. Agregar el mismo producto de nuevo: POST /api/carrito con el mismo producto_id → incrementa cantidad (no duplica fila)
4. Actualizar cantidad: PUT /api/carrito/{id} con cantidad nueva
5. Eliminar ítem: DELETE /api/carrito/{id}
6. Vaciar carrito: DELETE /api/carrito/clear
7. Errores:
   - cantidad = 0 → 422
   - producto_id inexistente → 422
   - sin token → 401
   - ítem de otro usuario → 403

## 📝 Notas de implementación
- La combinación única (user_id, producto_id) evita duplicados y permite sumar cantidades al agregar el mismo producto.
- Incluir `with('producto')` en `index()` optimiza al frontend (nombre, precio, stock sin llamadas adicionales).
- Mantén `role:cliente` en el grupo de rutas del carrito para restringir el acceso correctamente.
