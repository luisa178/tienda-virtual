<?php

namespace App\Http\Controllers;

use App\Models\Pedido;
use App\Models\DetallePedido;
use App\Models\Carrito;
use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class PedidoController extends Controller
{
    // ============================================================
    // CLIENTE: Crear pedido a partir del carrito
    // ============================================================
    public function store(Request $request)
    {
        $userId = Auth::id();

        $carritoItems = Carrito::with('producto')
            ->where('user_id', $userId)
            ->get();

        if ($carritoItems->isEmpty()) {
            return response()->json(['message' => 'El carrito está vacío'], 400);
        }

        $pedido = DB::transaction(function () use ($userId, $carritoItems) {

            //  Validaciones previas
            foreach ($carritoItems as $item) {
                if (!$item->producto) {
                    abort(422, "El producto {$item->producto_id} no existe.");
                }
                if ($item->cantidad <= 0) {
                    abort(422, "Cantidad inválida para el producto {$item->producto_id}.");
                }
            }

            //  Crear pedido
            $pedido = Pedido::create([
                'user_id' => $userId,
                'estado'  => 'pendiente',
                'total'   => 0,
            ]);

            $total = 0;

            //  Transferir ítems del carrito a detalle_pedidos
            foreach ($carritoItems as $item) {
                $producto = $item->producto;

                $precioUnitario = (float) $producto->precio_venta;
                $subtotal = $precioUnitario * (int) $item->cantidad;
                $total += $subtotal;

                DetallePedido::create([
                    'pedido_id'       => $pedido->id,
                    'producto_id'     => $producto->id,
                    'cantidad'        => $item->cantidad,
                    'precio_unitario' => $precioUnitario,
                    'subtotal'        => $subtotal,
                ]);
            }

            //  Actualizar total
            $pedido->update(['total' => $total]);

            //  Vaciar carrito
            Carrito::where('user_id', $userId)->delete();

            return $pedido->load(['detalles.producto']);
        });

        return response()->json([
            'message' => 'Pedido creado exitosamente',
            'pedido'  => $pedido
        ], 201);
    }

    // ============================================================
    // CLIENTE: Crear pedido desde checkout con datos completos
    // ============================================================
    public function storeCheckout(Request $request)
{
    $userId = Auth::id();

    $data = $request->validate([
        'nombre_completo' => 'required|string',
        'documento'       => 'nullable|string',
        'direccion'       => 'required|string',
        'barrio'          => 'required|string',
        'ciudad'          => 'required|string',

        'metodo_pago'     => 'required|string', // nequi, daviplata, etc

        'subtotal'        => 'required|numeric',
        'envio'           => 'required|numeric',
        'total'           => 'required|numeric',
        'items'           => 'required|array|min:1',
    ]);

    $pedido = Pedido::create([
        'user_id'        => $userId,
        'estado'         => 'pendiente',
        'total'          => $data['total'],

        'nombre_completo'=> $data['nombre_completo'],
        'documento'      => $data['documento'],
        'direccion'      => $data['direccion'],
        'barrio'         => $data['barrio'],
        'ciudad'         => $data['ciudad'],

        'metodo_pago'    => $data['metodo_pago'],
        'subtotal'       => $data['subtotal'],
        'envio'          => $data['envio'],
    ]);

    foreach ($data['items'] as $item) {
        DetallePedido::create([
            'pedido_id' => $pedido->id,
            'producto_id' => $item['producto_id'],
            'cantidad' => $item['cantidad'],
            'precio_unitario' => $item['precio_unitario'],
            'subtotal' => $item['cantidad'] * $item['precio_unitario'],
        ]);
    }

    // Redirección a WhatsApp
    $mensaje = urlencode("Hola, quiero confirmar el pedido #{$pedido->id}.\nTotal: {$pedido->total}\nPago por: {$pedido->metodo_pago}");
    $telefono = "573205269856"; // tu número
    $whatsapp_url = "https://wa.me/{$telefono}?text={$mensaje}";

    return response()->json([
        'message' => 'Pedido registrado correctamente',
        'whatsapp_url' => $whatsapp_url,
        'pedido' => $pedido,
    ]);
}

    // ============================================================
// CLIENTE: Listar mis pedidos (con filtros, búsqueda y paginación)
// ============================================================
public function index(Request $request)
{
    $userId = Auth::id();

    $query = Pedido::with(['detalles.producto'])
        ->where('user_id', $userId);

    // 🔍 Búsqueda por ID del pedido
    if ($request->filled('search')) {
        $search = trim($request->search);
        $query->where('id', 'like', "%{$search}%");
    }

    // 🎯 Filtro por estado
    if ($request->filled('estado') && $request->estado !== 'todos') {
        $query->where('estado', $request->estado);
    }

    // 🔢 Paginación
    $perPage = (int) $request->get('per_page', 6);
    if ($perPage <= 0) $perPage = 6;

    $pedidos = $query
        ->orderByDesc('id')
        ->paginate($perPage);

    return response()->json($pedidos);
}


    // ============================================================
    // CLIENTE: Ver detalle de mi pedido
    // ============================================================
    public function show(Pedido $pedido)
    {
        if ($pedido->user_id !== Auth::id()) {
            abort(403, 'Acceso denegado.');
        }

        return response()->json($pedido->load(['detalles.producto']));
    }

    // ============================================================
    // ADMIN: Listar todos los pedidos con filtros
    // ============================================================
    public function adminIndex(Request $request)
    {
        $query = Pedido::with(['user'])->withCount('detalles');

        // 🔍 Filtro de búsqueda (por ID o datos del cliente)
        if ($request->filled('search')) {
            $search = trim($request->get('search'));
            $query->where(function ($q) use ($search) {
                $q->where('id', 'like', "%{$search}%")
                  ->orWhereHas('user', function ($userQuery) use ($search) {
                      $userQuery->where('nombre', 'like', "%{$search}%")
                                ->orWhere('apellido', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%");
                  });
            });
        }

        // Filtro por estado
        if ($request->filled('estado') && $request->estado !== '') {
            $query->where('estado', $request->estado);
        }

       if ($request->filled('fecha_inicio')) {
    try {
        $fechaInicio = \Carbon\Carbon::parse($request->fecha_inicio, 'America/Bogota')->startOfDay();
        $fechaFin = $request->filled('fecha_fin')
            ? \Carbon\Carbon::parse($request->fecha_fin, 'America/Bogota')->endOfDay()
            : $fechaInicio->copy()->endOfDay();

        $query->whereBetween('created_at', [$fechaInicio->timezone('UTC'), $fechaFin->timezone('UTC')]);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Formato de fecha inválido',
            'error' => $e->getMessage(),
        ], 422);
    }
}


        // Ordenar y paginar
        $perPage = (int) $request->get('per_page', 10);
        if ($perPage <= 0) $perPage = 10;

        $pedidos = $query->orderByDesc('id')->paginate($perPage);

        return response()->json($pedidos);
    }

    // ============================================================
    // ADMIN: Ver detalle de un pedido
    // ============================================================
    public function adminShow(Pedido $pedido)
    {
        return response()->json($pedido->load(['user', 'detalles.producto']));
    }

    // ============================================================
    // ADMIN: Cambiar estado de un pedido
    // ============================================================
    public function adminUpdateEstado(Request $request, Pedido $pedido)
    {
        $data = $request->validate([
            'estado' => 'required|in:pendiente,pagado,enviado,cancelado',
        ]);

        $pedido->update(['estado' => $data['estado']]);

        return response()->json([
            'message' => 'Estado actualizado correctamente',
            'pedido'  => $pedido
        ]);
    }
}
