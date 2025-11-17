# 🔐 API - Autenticación (Sanctum)

Este módulo gestiona la autenticación de usuarios mediante **Laravel Sanctum**.  
Incluye **registro, login, logout, usuario actual** y **recuperación de contraseña por email** usando tokens seguros.

---

## 📑 Endpoints

### 1) Registro de Usuario
**URL:** `POST /api/auth/register`  
**Auth requerida:** ❌ No  
**Descripción:** Crea un nuevo usuario con rol `cliente`.

**Request (JSON):**
```json
{
  "nombre": "Luisa",
  "apellido": "Sanabria",
  "email": "luisa@test.com",
  "password": "123456",
  "password_confirmation": "123456"
}
```

**Response 201 (JSON):**
```json
{
  "success": true,
  "message": "Registro exitoso",
  "data": {
    "user": {
      "id": 12,
      "nombre": "Luisa",
      "apellido": "Sanabria",
      "email": "luisa@test.com",
      "rol": "cliente",
      "created_at": "2025-09-15T21:00:00Z"
    },
    "token": "eyJ0eXAiOiJKV1QiLCJhbGciOi...",
    "token_type": "Bearer"
  }
}
```

**Errores comunes:**
- `422 Unprocessable Entity` → email ya registrado o password muy corto.

---

### 2) Login
**URL:** `POST /api/auth/login`  
**Auth requerida:** ❌ No  
**Descripción:** Autentica al usuario y devuelve un token Bearer.

**Request (JSON):**
```json
{
  "email": "luisa@test.com",
  "password": "123456"
}
```

**Response 200 (JSON):**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "user": {
      "id": 12,
      "nombre": "Luisa",
      "apellido": "Sanabria",
      "email": "luisa@test.com",
      "rol": "cliente"
    },
    "token": "eyJ0eXAiOiJKV1QiLCJhbGciOi...",
    "token_type": "Bearer"
  }
}
```

**Errores comunes:**
- `401 Unauthorized` → credenciales incorrectas.  
- `422 Unprocessable Entity` → datos faltantes.

---

### 3) Usuario Actual
**URL:** `GET /api/auth/me`  
**Auth requerida:** ✅ Sí (Bearer `<token>`)  
**Descripción:** Devuelve la información del usuario autenticado.

**Headers:**
```
Authorization: Bearer <token>
Accept: application/json
```

**Response 200 (JSON):**
```json
{
  "success": true,
  "data": {
    "id": 12,
    "nombre": "Luisa",
    "apellido": "Sanabria",
    "email": "luisa@test.com",
    "rol": "cliente",
    "created_at": "2025-09-15T21:00:00Z"
  }
}
```

**Errores comunes:**
- `401 Unauthorized` → token no enviado o inválido.

---

### 4) Logout
**URL:** `POST /api/auth/logout`  
**Auth requerida:** ✅ Sí (Bearer `<token>`)  
**Descripción:** Revoca el token actual (cierra sesión).

**Headers:**
```
Authorization: Bearer <token>
Accept: application/json
```

**Response 200 (JSON):**
```json
{
  "success": true,
  "message": "Sesión cerrada correctamente"
}
```

**Errores comunes:**
- `401 Unauthorized` → token inválido o expirado.

---

### 5) Solicitud de Recuperación de Contraseña
**URL:** `POST /api/auth/reset-password-request`  
**Auth requerida:** ❌ No  
**Descripción:** Envía al correo del usuario un link con token para restablecer la contraseña.

**Request (JSON):**
```json
{
  "email": "luisa@test.com"
}
```

**Response 200 (JSON):**
```json
{
  "success": true,
  "message": "Hemos enviado un link de recuperación a tu correo (si existe)."
}
```

**Errores comunes:**
- `422 Unprocessable Entity` → formato de email inválido.

---

### 6) Validar Token de Recuperación
**URL:** `GET /api/auth/reset-password/{token}?email=luisa@test.com`  
**Auth requerida:** ❌ No  
**Descripción:** Valida el token antes de mostrar el formulario de cambio de contraseña.

**Ejemplo de link enviado al correo:**
```
http://127.0.0.1:8000/api/auth/reset-password/408bd0ef748a1592...?email=luisa@test.com
```

**Response 200 (JSON):**
```json
{
  "success": true,
  "message": "Token válido",
  "email": "luisa@test.com"
}
```

**Errores comunes:**
- `400 Bad Request` → token inválido o expirado.  
- `422 Unprocessable Entity` → no se envió el email en la URL.

---

### 7) Restablecer Contraseña
**URL:** `POST /api/auth/reset-password`  
**Auth requerida:** ❌ No  
**Descripción:** El usuario envía su nueva contraseña junto con el token recibido en el correo.

**Request (JSON):**
```json
{
  "token": "408bd0ef748a1592d248763866402bd02014dae1884eb2be99cae7682c8e27cb",
  "email": "luisa@test.com",
  "password": "nueva123456",
  "password_confirmation": "nueva123456"
}
```

**Response 200 (JSON):**
```json
{
  "success": true,
  "message": "La contraseña ha sido restablecida correctamente"
}
```

**Errores comunes:**
- `400 Bad Request` → token inválido o expirado.  
- `422 Unprocessable Entity` → contraseñas no coinciden o no cumplen requisitos.

---

## 📌 Consideraciones Técnicas

- Laravel almacena los tokens en la tabla `password_reset_tokens`.  
- El token tiene caducidad (por defecto 60 minutos).  
- El link se envía al correo registrado usando la configuración SMTP en `.env`.  
- Seguridad: los tokens solo se pueden usar **una vez**.  
- Autenticación de usuarios con **Bearer Tokens** de Sanctum.  
- Roles soportados:  
  - `admin` → acceso completo.  
  - `cliente` → acceso limitado.  

---

## ✅ Checklist de QA

- [x] Register crea un usuario nuevo con rol cliente.  
- [x] Login devuelve un token válido.  
- [x] `/me` devuelve información del usuario autenticado.  
- [x] Logout invalida el token.  
- [x] Reset-password-request envía link al correo.  
- [x] Reset-password/{token} valida el token.  
- [x] Reset-password cambia la contraseña y permite login con la nueva.  
- [x] Token usado o expirado no funciona.  

---

✍️ Equipo de desarrollo - 2025



