# 🧾 MÓDULO DE PEDIDOS — DOCUMENTACIÓN API (Laravel 11 + Sanctum)

Este módulo permite a los clientes crear pedidos a partir del carrito de compras, consultar su historial de pedidos y ver los detalles de cada uno.  
Los administradores pueden listar todos los pedidos del sistema, filtrar por estado o usuario, ver detalles y actualizar su estado.

---

## 🔹 Endpoints

### Cliente
| Método | Endpoint | Descripción |
|:--------|:----------|:-------------|
| POST | `/api/pedidos` | Crear un pedido con los productos del carrito |
| GET | `/api/pedidos` | Listar los pedidos del cliente autenticado |
| GET | `/api/pedidos/{id}` | Ver el detalle de un pedido específico |

### Administrador
| Método | Endpoint | Descripción |
|:--------|:----------|:-------------|
| GET | `/api/admin/pedidos` | Listar todos los pedidos con filtros opcionales |
| GET | `/api/admin/pedidos/{id}` | Ver los detalles de un pedido |
| PUT | `/api/admin/pedidos/{id}/estado` | Actualizar el estado de un pedido |

---

## 🔹 Crear pedido (Cliente)

**POST** `/api/pedidos`

**Descripción:**  
Crea un pedido con los productos actuales del carrito del usuario. Copia los ítems a la tabla `detalle_pedidos`, calcula el total y vacía el carrito.

**Headers**
```
Authorization: Bearer {{token_cliente}}
Accept: application/json
Content-Type: application/json
```

**Body**
```
(vacío)
```

**Response 201**
```json
{
  "message": "Pedido creado exitosamente",
  "pedido": {
    "id": 1,
    "user_id": 3,
    "estado": "pendiente",
    "total": 7000,
    "detalles": [
      {
        "producto_id": 5,
        "cantidad": 2,
        "precio_unitario": 2500,
        "subtotal": 5000,
        "producto": {
          "nombre": "Dona de Chocolate"
        }
      }
    ]
  }
}
```

**Errores comunes**
| Código | Mensaje |
|:-------|:---------|
| 400 | El carrito está vacío |
| 422 | Cantidad inválida o producto inexistente |

---

## 🔹 Listar pedidos (Cliente)

**GET** `/api/pedidos`

**Descripción:**  
Devuelve todos los pedidos creados por el cliente autenticado, con soporte de paginación.

**Headers**
```
Authorization: Bearer {{token_cliente}}
Accept: application/json
```

**Response 200**
```json
{
  "current_page": 1,
  "data": [
    {
      "id": 1,
      "estado": "pendiente",
      "total": "7000.00",
      "detalles_count": 1,
      "created_at": "2025-10-04T21:00:00.000000Z"
    }
  ],
  "total": 1,
  "per_page": 10
}
```

**Parámetros opcionales**
| Parámetro | Descripción |
|:-----------|:-------------|
| `per_page` | Número de pedidos por página (default 10) |
| `page` | Página actual de la paginación |

---

## 🔹 Ver detalle de pedido (Cliente)

**GET** `/api/pedidos/{id}`

**Descripción:**  
Muestra la información detallada de un pedido del cliente autenticado.

**Headers**
```
Authorization: Bearer {{token_cliente}}
Accept: application/json
```

**Response 200**
```json
{
  "id": 1,
  "estado": "pendiente",
  "total": 7000,
  "detalles": [
    {
      "producto_id": 5,
      "cantidad": 2,
      "precio_unitario": 2500,
      "subtotal": 5000,
      "producto": {
        "nombre": "Dona de Chocolate"
      }
    }
  ]
}
```

**Errores comunes**
| Código | Mensaje |
|:-------|:---------|
| 403 | Acceso denegado (pedido de otro usuario) |
| 404 | Pedido no encontrado |

---

## 🔹 Listar todos los pedidos (Administrador)

**GET** `/api/admin/pedidos`

**Descripción:**  
Permite al administrador listar todos los pedidos existentes con filtros por estado o usuario.

**Headers**
```
Authorization: Bearer {{token_admin}}
Accept: application/json
```

**Parámetros opcionales**
| Parámetro | Descripción |
|:-----------|:-------------|
| `estado` | Filtra por estado (`pendiente`, `pagado`, `enviado`, `cancelado`) |
| `user_id` | Filtra por ID de usuario |
| `per_page` | Número de pedidos por página |

**Response 200**
```json
{
  "data": [
    {
      "id": 1,
      "user": { "id": 3, "name": "Cliente Ejemplo" },
      "estado": "pendiente",
      "total": "7000.00",
      "detalles_count": 1
    }
  ]
}
```

---

## 🔹 Ver detalle de pedido (Administrador)

**GET** `/api/admin/pedidos/{id}`

**Descripción:**  
Devuelve toda la información de un pedido específico, incluyendo usuario y productos asociados.

**Headers**
```
Authorization: Bearer {{token_admin}}
Accept: application/json
```

**Response 200**
```json
{
  "id": 1,
  "estado": "pendiente",
  "user": {
    "id": 3,
    "name": "Cliente Ejemplo"
  },
  "total": 7000,
  "detalles": [
    {
      "producto_id": 5,
      "cantidad": 2,
      "precio_unitario": 2500,
      "subtotal": 5000,
      "producto": {
        "nombre": "Dona de Chocolate"
      }
    }
  ]
}
```

---

## 🔹 Actualizar estado del pedido (Administrador)

**PUT** `/api/admin/pedidos/{id}/estado`

**Descripción:**  
Permite al administrador actualizar el estado de un pedido.  
Los estados válidos son: `pendiente`, `pagado`, `enviado` o `cancelado`.

**Headers**
```
Authorization: Bearer {{token_admin}}
Accept: application/json
Content-Type: application/json
```

**Body**
```json
{
  "estado": "enviado"
}
```

**Response 200**
```json
{
  "message": "Estado actualizado",
  "pedido": {
    "id": 1,
    "estado": "enviado"
  }
}
```

**Errores comunes**
| Código | Mensaje |
|:-------|:---------|
| 405 | Método incorrecto (GET en lugar de PUT) |
| 422 | Estado inválido |
| 404 | Pedido no encontrado |

---

## 🔹 Errores generales

| Código | Causa | Solución |
|:-------|:--------|:----------|
| 401 | Falta token o sesión expirada | Iniciar sesión y enviar token válido |
| 403 | Permisos insuficientes | Verificar rol del usuario (cliente o admin) |
| 404 | Ruta o recurso no encontrado | Revisar URL y parámetros |
| 405 | Método no permitido | Usar el método correcto (GET, POST, PUT) |
| 422 | Datos inválidos | Revisar el body enviado |

---

## 🔹 Flujo completo de prueba en Postman

1. El cliente inicia sesión con su cuenta.  
2. Agrega productos al carrito (`/api/carrito`).  
3. Crea un pedido con `POST /api/pedidos`.  
4. Lista sus pedidos con `GET /api/pedidos`.  
5. Visualiza un pedido con `GET /api/pedidos/{id}`.  
6. El administrador lista todos los pedidos con `GET /api/admin/pedidos`.  
7. Cambia el estado con `PUT /api/admin/pedidos/{id}/estado`.

---

## 🔹 Notas finales

- El sistema **no controla stock**, las ventas son completamente libres.  
- Los pedidos nuevos siempre se crean con estado **pendiente**.  
- El **total del pedido** se calcula automáticamente desde el carrito.  
- Los **administradores** pueden filtrar y actualizar el estado en cualquier momento.