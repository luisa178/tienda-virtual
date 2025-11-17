# 📊 MÓDULO DE DASHBOARD ADMINISTRATIVO — DOCUMENTACIÓN API (Laravel 11 + Sanctum)

Este módulo ofrece una vista general del estado de la tienda virtual. Permite al **administrador** consultar métricas y estadísticas clave como la cantidad de usuarios, productos, pedidos, ventas totales, últimos pedidos y ventas mensuales.

---

## 🔹 Endpoints

| Rol | Método | Endpoint | Descripción |
|:-----|:--------|:----------|:-------------|
| Admin | GET | `/api/admin/dashboard` | Devuelve estadísticas generales de la tienda |

---

## 🔹 Descripción del Endpoint

**GET** `/api/admin/dashboard`

### Requiere autenticación (token de admin)
```
Authorization: Bearer {{token_admin}}
Accept: application/json
```

---

## 🔹 Ejemplo de respuesta exitosa

**Response 200**
```json
{
  "usuarios": 25,
  "productos": 48,
  "pedidos": 36,
  "ventas_totales": 285000,
  "pedidos_por_estado": [
    { "estado": "pendiente", "cantidad": 10 },
    { "estado": "confirmado", "cantidad": 20 },
    { "estado": "cancelado", "cantidad": 6 }
  ],
  "ultimos_pedidos": [
    {
      "id": 36,
      "user_id": 2,
      "total": 18000,
      "estado": "confirmado",
      "created_at": "2025-10-15T20:00:00.000000Z",
      "usuario": {
        "id": 2,
        "nombre": "Luisa",
        "apellido": "Sanabria",
        "email": "cliente@donasluisa.com"
      }
    }
  ],
  "ventas_mensuales": [
    { "mes": 9, "total": 95000 },
    { "mes": 10, "total": 190000 }
  ]
}
```

---

## 🔹 Estructura de la información

| Campo | Tipo | Descripción |
|:-------|:------|:-------------|
| `usuarios` | integer | Cantidad total de usuarios registrados |
| `productos` | integer | Cantidad total de productos activos |
| `pedidos` | integer | Total de pedidos realizados |
| `ventas_totales` | decimal | Suma de todos los pedidos confirmados |
| `pedidos_por_estado` | array | Conteo de pedidos agrupados por estado |
| `ultimos_pedidos` | array | Últimos 5 pedidos con información del usuario |
| `ventas_mensuales` | array | Totales de ventas agrupados por mes |

---

## 🔹 Ejemplo de error

**Response 403 — No autorizado**
```json
{
  "message": "No autorizado"
}
```

**Response 401 — No autenticado**
```json
{
  "message": "No autenticado"
}
```

**Response 500 — Error interno**
```json
{
  "error": "Call to undefined relationship: usuario"
}
```

---

## 🔹 Notas importantes

- Solo **usuarios con rol = 'admin'** pueden acceder al endpoint.  
- Requiere el middleware `auth:sanctum` activo.  
- Las consultas agregadas usan funciones de Laravel (`count()`, `sum()`, `groupBy()`), por lo que se recomienda contar con datos reales en las tablas `pedidos` y `pedido_detalles`.  
- El campo `estado` en la tabla `pedidos` debe tener valores consistentes (`pendiente`, `confirmado`, `cancelado`).  
- Los datos de ventas mensuales se calculan con base en `created_at` y el campo `total` de los pedidos confirmados.  

---

## 🔹 Flujo de prueba en Postman

1. Iniciar sesión con un usuario **admin** y guardar el token.  
2. Enviar una petición **GET** a `/api/admin/dashboard` con el header:  
   ```
   Authorization: Bearer {{token_admin}}
   ```  
3. Verificar que la respuesta incluya totales y estadísticas.  
4. Probar con un token de cliente para confirmar que devuelva `403 No autorizado`.  

---

## 🔹 Uso en el frontend (Dashboard visual)

El endpoint `/api/admin/dashboard` puede alimentar un panel de control donde se muestren:

- Tarjetas con totales (`usuarios`, `productos`, `pedidos`, `ventas_totales`)
- Gráfico de ventas por mes (`ventas_mensuales`)
- Tabla de últimos pedidos (`ultimos_pedidos`)
- Distribución de pedidos por estado (`pedidos_por_estado`)

---

## 🔹 Ejemplo visual esperado

**Dashboard Admin (React / Blade):**
```
┌──────────────────────────────┐
│ Usuarios: 25 │ Productos: 48 │
│ Pedidos: 36  │ Ventas: $285.000 │
├──────────────────────────────┤
│ [ Gráfico de ventas mensuales ] │
│ [ Tabla de últimos pedidos ]    │
└──────────────────────────────┘
```

---

## 🔹 Conclusión

Este módulo resume la información más importante de la tienda para que el administrador pueda tomar decisiones rápidas y monitorear el rendimiento general.  
Forma parte esencial del **panel administrativo**, junto con los módulos de configuración, productos y pedidos.
