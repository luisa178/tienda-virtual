<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PasswordResetController;
use App\Http\Controllers\ProductoController;
use App\Http\Controllers\CategoriaController;
use App\Http\Middleware\RoleMiddleware;
use App\Http\Controllers\CarritoController;
use App\Http\Controllers\PedidoController;
use App\Http\Controllers\PagoController;
use App\Http\Controllers\DireccionController;
use App\Http\Controllers\ConfiguracionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ReporteController;
use App\Http\Controllers\PerfilController;
use App\Http\Controllers\ConfiguracionPasswordController;




// Rutas de autenticación (registro, login, logout, usuario actual)

Route::prefix('auth')->group(function () {
    
    // Rutas públicas
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    Route::post('reset-password-request', [PasswordResetController::class, 'requestReset']);
    Route::get('reset-password/{token}', [PasswordResetController::class, 'showReset']);
    Route::post('reset-password', [PasswordResetController::class, 'reset']);

    // Rutas protegidas
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);
    });
});


// Rutas para listar, ver, crear, actualizar y eliminar productos y categorías
// Protegidas por autenticación y autorización basada en roles


/// ===============================
// ADMIN — CRUD completo
// ===============================
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::post('productos', [ProductoController::class, 'store']);
    Route::put('productos/{id}', [ProductoController::class, 'update']);
    Route::put('/productos/{id}/estado', [ProductoController::class, 'cambiarEstado']);
    Route::delete('productos/{id}', [ProductoController::class, 'destroy']);
    Route::apiResource('categorias', CategoriaController::class);
    Route::put('categorias/{id}/estado', [CategoriaController::class, 'cambiarEstado']);
});

// ===============================
// CLIENTE AUTENTICADO
// ===============================
Route::middleware('auth:sanctum')->group(function () {
    // Productos
    Route::get('productos', [ProductoController::class, 'index']);
    Route::get('productos/{id}', [ProductoController::class, 'show']);

    
    
    
});

// ===============================
// RUTAS PÚBLICAS (sin login)
// ===============================
Route::get('/productos-public', [ProductoController::class, 'indexPublic']);
Route::get('/productos-public/mas-vendidos', [ProductoController::class, 'masVendidos']);
Route::get('/configuracion/public', [ConfiguracionController::class, 'publicIndex']);
Route::get('categorias', [CategoriaController::class, 'index']);
Route::get('categorias/{id}', [CategoriaController::class, 'show']);

// Rutas para el carrito de compras

Route::middleware(['auth:sanctum', 'role:cliente'])->group(function () {
    Route::get('/carrito', [CarritoController::class, 'index']);
    Route::post('/carrito', [CarritoController::class, 'store']);
    Route::delete('/carrito/clear', [CarritoController::class, 'clear']);
    Route::put('/carrito/{carrito}', [CarritoController::class, 'update']);
    Route::delete('/carrito/{carrito}', [CarritoController::class, 'destroy']);
});

// Rutas para los pedidos

// CLIENTE
Route::middleware(['auth:sanctum', 'role:cliente'])->group(function () {
    Route::post('/pedidos', [PedidoController::class, 'store']);        // crear pedido
    Route::get('/pedidos', [PedidoController::class, 'index']);         // listar mis pedidos
    Route::get('/pedidos/{pedido}', [PedidoController::class, 'show']); // ver un pedido
    Route::post('/pedidos/checkout', [PedidoController::class, 'storeCheckout']); // crear pedido desde checkout
});

// ADMIN
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/admin/pedidos', [PedidoController::class, 'adminIndex']);
    Route::get('/admin/pedidos/{pedido}', [PedidoController::class, 'adminShow']);
    Route::put('/admin/pedidos/{pedido}/estado', [PedidoController::class, 'adminUpdateEstado']);
});

// Rutas para el perfil de usuario

Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/perfil', [PerfilController::class, 'show']);
    Route::put('/perfil', [PerfilController::class, 'update']);
});

// Direcciones

Route::middleware(['auth:sanctum'])->group(function () {

    // CRUD de Direcciones (solo usuarios autenticados)
    Route::get('direcciones', [DireccionController::class, 'index']);
    Route::post('direcciones', [DireccionController::class, 'store']);
    Route::get('direcciones/{direccion}', [DireccionController::class, 'show']);
    Route::put('direcciones/{direccion}', [DireccionController::class, 'update']);
    Route::delete('direcciones/{direccion}', [DireccionController::class, 'destroy']);
});

//-------------------------------------// Rutas para la configuración de contraseña //-----------------------------------------------

    Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/configuracion/password', [ConfiguracionPasswordController::class, 'cambiarPassword']);
}); 



//-------------------------------------// Rutas para la configuración del sitio //-----------------------------------------------

// Ruta pública (home)

Route::get('/configuracion/public', [ConfiguracionController::class, 'publicIndex']);

// Rutas protegidas para admin

Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/configuracion', [ConfiguracionController::class, 'index']);
    Route::put('/configuracion', [ConfiguracionController::class, 'update']);
    Route::post('/configuracion/banner', [ConfiguracionController::class, 'uploadBanner']);
    Route::post('/configuracion/login', [ConfiguracionController::class, 'uploadLoginImage']);
    Route::put('/configuracion/politicas', [ConfiguracionController::class, 'updatePoliticas']);
    Route::put('/configuracion/contacto', [ConfiguracionController::class, 'updateContacto']);
    Route::put('/configuracion/sobre-nosotros', [ConfiguracionController::class, 'updateSobreNosotros']);
    Route::put('/configuracion/ofertas', [ConfiguracionController::class, 'updateOfertasMasVendidos']);
});




// Dashboard (solo admin)

Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/admin/dashboard', [DashboardController::class, 'dashboard']);
});

//  Reportes (solo admin)
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/admin/reportes', [ReporteController::class, 'index']);
});

// ============================================================
// Rutas públicas (visibles sin iniciar sesión)
// ============================================================

// Listar categorías y productos públicamente
Route::get('/categorias-public', [CategoriaController::class, 'indexPublic']);
Route::get('/categorias-public/{id}', [CategoriaController::class, 'showPublic']);

Route::get('/productos-public', [ProductoController::class, 'indexPublic']);
Route::get('/productos-public/{id}', [ProductoController::class, 'showPublic']);



