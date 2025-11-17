# 📦 API – Productos y Categorías (Tienda Virtual)

> **Autenticación:** Bearer Token (Laravel Sanctum)  
> **Headers base (todas las requests protegidas):**  
>     Authorization: Bearer {token}  
>     Accept: application/json  
>     Content-Type: application/json (cuando aplica)  
> **Roles:**  
> - **admin** → CRUD completo  
> - **cliente** → solo listar y ver detalle de productos activos

---

## 🗂 Categorías

### 1) Listar categorías
**GET** `/api/categorias`  
**Headers:** (base)

**Response 200 (JSON):**
```json
[
  {
    "id": 1,
    "nombre": "Ropa",
    "descripcion": "Categoría de ropa",
    "estado": true,
    "created_at": "2025-09-23T21:00:00.000000Z",
    "updated_at": "2025-09-23T21:00:00.000000Z"
  }
]
```

---

### 2) Crear categoría (solo admin)
**POST** `/api/categorias`  
**Headers:** (base)  
**Body (JSON):**
```json
{
  "nombre": "Zapatos",
  "descripcion": "Calzado deportivo y casual",
  "estado": true
}
```

**Response 201 (JSON):**
```json
{
  "id": 2,
  "nombre": "Zapatos",
  "descripcion": "Calzado deportivo y casual",
  "estado": true,
  "created_at": "2025-09-23T21:05:00.000000Z",
  "updated_at": "2025-09-23T21:05:00.000000Z"
}
```

**Errores:** `422 Unprocessable Entity` (validación)

---

### 3) Ver categoría por ID
**GET** `/api/categorias/{id}`  
**Headers:** (base)

**Response 200 (JSON):**
```json
{
  "id": 2,
  "nombre": "Zapatos",
  "descripcion": "Calzado deportivo y casual",
  "estado": true,
  "created_at": "2025-09-23T21:05:00.000000Z",
  "updated_at": "2025-09-23T21:05:00.000000Z"
}
```

**Errores:** `404 Not Found` (ID inexistente)

---

### 4) Actualizar categoría (solo admin)
**PUT** `/api/categorias/{id}`  
**Headers:** (base)  
**Body (JSON):**
```json
{
  "nombre": "Zapatos Deportivos",
  "descripcion": "Todo tipo de calzado deportivo",
  "estado": true
}
```

**Response 200 (JSON):**
```json
{
  "id": 2,
  "nombre": "Zapatos Deportivos",
  "descripcion": "Todo tipo de calzado deportivo",
  "estado": true,
  "created_at": "2025-09-23T21:05:00.000000Z",
  "updated_at": "2025-09-23T21:10:00.000000Z"
}
```

---

### 5) Eliminar categoría (solo admin)
**DELETE** `/api/categorias/{id}`  
**Headers:** (base)

**Response:** `204 No Content`  
**Errores:** `404 Not Found`

---

### 6) Cambiar estado (activar/inactivar) (opcional, admin)
**PATCH** `/api/categorias/{id}/estado`  
**Headers:** (base)  
**Body (JSON):**
```json
{ "estado": false }
```

**Response 200 (JSON):**
```json
{
  "id": 2,
  "nombre": "Zapatos Deportivos",
  "estado": false
}
```

---

## 🛒 Productos

> **Reglas de visibilidad:**  
> - Listados y detalle visibles para **clientes** solo si `estado = true`.  
> - CRUD completo exclusivo de **admin**.

### 1) Listar productos (solo activos) + filtros
**GET** `/api/productos?categoria_id=1&q=nike&en_oferta=1`  
**Headers:** (base)  
**Query params opcionales:**  
- `categoria_id` (int) → filtra por categoría  
- `q` (string) → busca en `nombre`/`descripcion`  
- `en_oferta` (0/1) → filtra por oferta

**Response 200 (JSON):**
```json
[
  {
    "id": 1,
    "nombre": "Camiseta Nike",
    "descripcion": "Camiseta deportiva original",
    "precio_venta": "120000.00",
    "precio_oferta": "95000.00",
    "imagen_destacada": "uploads/camiseta.jpg",
    "galeria": ["uploads/camiseta1.jpg", "uploads/camiseta2.jpg"],
    "en_oferta": true,
    "estado": true,
    "categoria_id": 1,
    "created_at": "2025-09-23T21:20:00.000000Z",
    "updated_at": "2025-09-23T21:20:00.000000Z",
    "categoria": { "id": 1, "nombre": "Ropa" }
  }
]
```

---

### 2) Ver detalle de producto
**GET** `/api/productos/{id}`  
**Headers:** (base)

**Response 200 (JSON):**
```json
{
  "id": 2,
  "nombre": "Tenis Adidas",
  "descripcion": "Tenis deportivos de hombre",
  "precio_venta": "300000.00",
  "precio_oferta": "250000.00",
  "imagen_destacada": "uploads/tenis.jpg",
  "galeria": ["uploads/tenis1.jpg", "uploads/tenis2.jpg"],
  "en_oferta": true,
  "estado": true,
  "categoria_id": 2,
  "created_at": "2025-09-23T21:25:00.000000Z",
  "updated_at": "2025-09-23T21:25:00.000000Z",
  "categoria": { "id": 2, "nombre": "Zapatos Deportivos" }
}
```

**Errores:** `404 Not Found` (ID inexistente o `estado=false` para cliente)

---

### 3) Crear producto (solo admin)
**POST** `/api/productos`  
**Headers:** (base)  
**Body (JSON):**
```json
{
  "nombre": "Tenis Adidas",
  "descripcion": "Tenis deportivos de hombre",
  "precio_venta": 300000,
  "precio_oferta": 250000,
  "imagen_destacada": "uploads/tenis.jpg",
  "galeria": ["uploads/tenis1.jpg", "uploads/tenis2.jpg"],
  "en_oferta": true,
  "estado": true,
  "categoria_id": 2
}
```

**Response 201 (JSON):**
```json
{
  "id": 2,
  "nombre": "Tenis Adidas",
  "descripcion": "Tenis deportivos de hombre",
  "precio_venta": "300000.00",
  "precio_oferta": "250000.00",
  "imagen_destacada": "uploads/tenis.jpg",
  "galeria": ["uploads/tenis1.jpg", "uploads/tenis2.jpg"],
  "en_oferta": true,
  "estado": true,
  "categoria_id": 2,
  "created_at": "2025-09-23T21:25:00.000000Z",
  "updated_at": "2025-09-23T21:25:00.000000Z"
}
```

**Errores:** `422 Unprocessable Entity` (validación)

---

### 4) Actualizar producto (solo admin)
**PUT** `/api/productos/{id}`  
**Headers:** (base)  
**Body (JSON):**
```json
{
  "nombre": "Tenis Adidas Originales",
  "descripcion": "Tenis deportivos edición limitada",
  "precio_venta": 320000,
  "precio_oferta": 270000,
  "estado": true
}
```

**Response 200 (JSON):**
```json
{
  "id": 2,
  "nombre": "Tenis Adidas Originales",
  "descripcion": "Tenis deportivos edición limitada",
  "precio_venta": "320000.00",
  "precio_oferta": "270000.00",
  "imagen_destacada": "uploads/tenis.jpg",
  "galeria": ["uploads/tenis1.jpg", "uploads/tenis2.jpg"],
  "en_oferta": true,
  "estado": true,
  "categoria_id": 2,
  "created_at": "2025-09-23T21:25:00.000000Z",
  "updated_at": "2025-09-23T21:30:00.000000Z"
}
```

**Errores:** `404 Not Found`, `422 Unprocessable Entity`

---

### 5) Eliminar producto (solo admin)
**DELETE** `/api/productos/{id}`  
**Headers:** (base)

**Response:** `204 No Content`  
**Errores:** `404 Not Found`

---

### 6) Cambiar estado de producto (activar/inactivar) (opcional, admin)
**PATCH** `/api/productos/{id}/estado`  
**Headers:** (base)  
**Body (JSON):**
```json
{ "estado": false }
```

**Response 200 (JSON):**
```json
{
  "id": 2,
  "nombre": "Tenis Adidas Originales",
  "estado": false
}
```

---

## ✅ Reglas de validación (referencia)
**Categorías:**  
- `nombre` → required, string, max:255  
- `descripcion` → nullable, string  
- `estado` → boolean

**Productos:**  
- `nombre` → required, string, max:255  
- `precio_venta` → required, numeric, min:0  
- `precio_oferta` → nullable, numeric, min:0  
- `categoria_id` → required, exists:categorias,id  
- `imagen_destacada` → nullable, string (ruta/URL)  
- `galeria` → nullable, array de strings  
- `en_oferta`, `estado` → boolean

---

## ❗️Códigos de error comunes
- `401 Unauthorized` → token ausente/expirado  
- `403 Forbidden` → rol insuficiente (no admin)  
- `404 Not Found` → recurso no existe / no visible  
- `422 Unprocessable Entity` → validación fallida  
- `500 Internal Server Error` → error inesperado


---


---

## 📂 Categorías

### 1. Listar categorías (sin filtros)
- **GET** `http://127.0.0.1:8000/api/categorias`
- ✅ Respuesta esperada: listado paginado de categorías (`data`, `total`, `per_page`).

### 2. Búsqueda por nombre
- **GET** `http://127.0.0.1:8000/api/categorias?search=bebidas`
- ✅ Devuelve solo categorías que contengan “bebidas”.

### 3. Ordenar por nombre (ascendente)
- **GET** `http://127.0.0.1:8000/api/categorias?sort_by=nombre&sort_dir=asc`
- ✅ Categorías ordenadas alfabéticamente.

### 4. Paginación
- **GET** `http://127.0.0.1:8000/api/categorias?per_page=2&page=1`
- ✅ Devuelve solo 2 categorías por página.

---

## 📦 Productos

### 1. Listar productos (sin filtros)
- **GET** `http://127.0.0.1:8000/api/productos`
- ✅ Respuesta esperada: listado paginado con `data`, `total`, `per_page`.

### 2. Búsqueda por nombre o descripción
- **GET** `http://127.0.0.1:8000/api/productos?search=dona`
- ✅ Devuelve productos cuyo `nombre` o `descripcion` contengan “dona”.

### 3. Filtrar por categoría
- **GET** `http://127.0.0.1:8000/api/productos?categoria_id=1`
- ✅ Devuelve productos con `categoria_id = 1`.

### 4. Filtrar por rango de precios
- **GET** `http://127.0.0.1:8000/api/productos?precio_min=1000&precio_max=5000`
- ✅ Devuelve productos entre 1000 y 5000.

### 5. Ordenar por precio de venta (descendente)
⚠️ Usa el nombre real de tu columna en BD → si es `precio_venta`, debes usar ese campo.

- **GET** `http://127.0.0.1:8000/api/productos?sort_by=precio_venta&sort_dir=desc`
- ✅ Devuelve productos ordenados del más caro al más barato.

### 6. Paginación
- **GET** `http://127.0.0.1:8000/api/productos?per_page=5&page=2`
- ✅ Devuelve 5 productos por página, mostrando la página 2.

---

## ⚠️ Casos de error

### Parámetro inválido
- **GET** `http://127.0.0.1:8000/api/productos?per_page=abc`
- ✅ Respuesta esperada (422):
```json
{
  "message": "The given data was invalid.",
  "errors": {
    "per_page": ["The per page must be an integer."]
  }
}


