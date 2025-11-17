# ⚙️ MÓDULO DE CONFIGURACIÓN — DOCUMENTACIÓN API (Laravel 11 + Sanctum)

Este módulo permite al administrador centralizar la información general del sistema, incluyendo los datos de contacto, logo, banner principal, políticas de la tienda, redes sociales y selección de productos destacados.  
Los clientes pueden consultar esta información en el frontend.

---

## 🔹 Endpoints

### Público / Cliente
| Método | Endpoint | Descripción |
|:--------|:----------|:-------------|
| GET | `/api/configuracion` | Obtener la configuración actual del sistema |

### Administrador
| Método | Endpoint | Descripción |
|:--------|:----------|:-------------|
| POST | `/api/configuracion` | Actualizar la configuración general (solo admin) |
| PUT | `/api/configuracion` | Actualizar la configuración general (solo admin, alternativa a POST) |

---

## 🔹 Estructura de datos

| Campo | Descripción |
|:------|:-------------|
| nombre_tienda | Nombre visible de la tienda |
| telefono_contacto | Teléfono o WhatsApp de contacto |
| correo_contacto | Correo de soporte o atención |
| direccion_tienda | Dirección física |
| moneda | Moneda usada (COP, USD, etc.) |
| mensaje_whatsapp | Texto base del mensaje para confirmar pedidos |
| logo_url | URL o imagen del logo |
| banner_inicio | Imagen principal del banner del inicio |
| instagram_url | Enlace al perfil de Instagram |
| tiktok_url | Enlace al perfil de TikTok |
| politica_envios | Texto o enlace de políticas de envío |
| politica_devoluciones | Texto o enlace de políticas de devoluciones |
| terminos_condiciones | Texto o enlace de términos y condiciones |
| ofertas_visibles | Array de IDs de productos destacados como ofertas |
| mostrar_mas_vendidos | Booleano que indica si se muestra la sección de más vendidos |
| mas_vendidos_manual | Array de IDs de productos destacados manualmente |

---

## 🔹 Obtener configuración (Público)

**GET** `/api/configuracion`

**Descripción:**  
Devuelve la configuración actual del sistema para mostrarla en el frontend.

**Headers**
```
Accept: application/json
```

**Response 200**
```json
{
  "nombre_tienda": "Donas Luisa",
  "telefono_contacto": "+57 3100000000",
  "correo_contacto": "soporte@donasluisa.com",
  "direccion_tienda": "Calle 123 #45-67 Bogotá",
  "moneda": "COP",
  "mensaje_whatsapp": "Hola, quiero confirmar mi pedido 🧁",
  "logo_url": "http://127.0.0.1:8000/storage/logos/logo_donas.png",
  "banner_inicio": "http://127.0.0.1:8000/storage/banners/banner_donas.jpg",
  "instagram_url": "https://www.instagram.com/donasluisa",
  "tiktok_url": "https://www.tiktok.com/@donasluisa",
  "politica_envios": "Envíos en 24-48h con mensajería local.",
  "politica_devoluciones": "Devoluciones dentro de 7 días.",
  "terminos_condiciones": "La compra implica aceptación de términos.",
  "ofertas_visibles": [1, 3, 5],
  "mostrar_mas_vendidos": true,
  "mas_vendidos_manual": [7, 8]
}
```

---

## 🔹 Actualizar configuración (Administrador)

**POST** `/api/configuracion`

**Descripción:**  
Permite al administrador actualizar los datos generales del sistema, incluyendo imágenes y políticas.

**Headers**
```
Authorization: Bearer {{token_admin}}
Accept: application/json
Content-Type: multipart/form-data
```

**Body (form-data):**
| Key | Value | Tipo |
|:----|:-------|:------|
| nombre_tienda | Donas Luisa | Text |
| telefono_contacto | +57 3100000000 | Text |
| correo_contacto | soporte@donasluisa.com | Text |
| direccion_tienda | Calle 123 #45-67 Bogotá | Text |
| moneda | COP | Text |
| mensaje_whatsapp | Hola, quiero confirmar mi pedido 🧁 | Text |
| instagram_url | https://www.instagram.com/donasluisa | Text |
| tiktok_url | https://www.tiktok.com/@donasluisa | Text |
| politica_envios | Envíos en 24-48h con mensajería local. | Text |
| politica_devoluciones | Aceptamos devoluciones dentro de 7 días. | Text |
| terminos_condiciones | La compra implica aceptación de términos. | Text |
| ofertas_visibles[] | 1 | Text |
| ofertas_visibles[] | 3 | Text |
| mostrar_mas_vendidos | true | Text |
| banner_inicio | *(Seleccionar archivo de imagen)* | File |
| logo_url | *(Seleccionar archivo de imagen)* | File |

**Response 200**
```json
{
  "message": "Configuración actualizada correctamente",
  "data": {
    "id": 1,
    "nombre_tienda": "Donas Luisa",
    "banner_inicio": "http://127.0.0.1:8000/storage/banners/banner_donas.jpg",
    "logo_url": "http://127.0.0.1:8000/storage/logos/logo_donas.png",
    "moneda": "COP",
    "ofertas_visibles": [1,3,5]
  }
}
```

**Errores comunes**
| Código | Mensaje | Causa |
|:--------|:----------|:--------|
| 401 | No autenticado | Falta el token o sesión expirada |
| 403 | No autorizado | Usuario autenticado pero no admin |
| 405 | Método no permitido | Enviando GET en lugar de POST o PUT |
| 422 | Datos inválidos | Faltan campos o formato incorrecto |
| 500 | Error interno | Error en servidor o subida de archivo |

---

## 🔹 Notas importantes

- Solo **un registro** de configuración debe existir.
- El **admin** puede modificar todos los campos.
- Los **clientes** solo pueden consultar (`GET /api/configuracion`).
- Los archivos se guardan en `storage/app/public/logos` y `storage/app/public/banners`.
- Ejecutar `php artisan storage:link` para habilitar acceso público.
- Los campos tipo array (`ofertas_visibles`, `mas_vendidos_manual`) se envían como `[]`.

---

## 🔹 Flujo de prueba en Postman

1. Iniciar sesión como **admin** y obtener el token.  
2. Probar `GET /api/configuracion` → Ver configuración actual.  
3. Probar `POST /api/configuracion` con datos y archivos → Actualizar configuración.  
4. Probar `GET /api/configuracion` nuevamente → Confirmar cambios.  
5. Probar con un token de cliente → Verificar acceso solo lectura.

---

## 🔹 Notas finales

- El campo `rol` del usuario debe ser `"admin"` para modificar la configuración.  
- Este módulo reemplaza la necesidad de modificar información manualmente desde la base de datos.  
- Se recomienda incluir validaciones adicionales en el frontend para campos obligatorios.
