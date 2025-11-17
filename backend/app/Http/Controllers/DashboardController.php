<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Producto;
use App\Models\Pedido;
use App\Models\DetallePedido;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function dashboard()
    {
        $user = auth('sanctum')->user();

        if (!$user || $user->rol !== 'admin') {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        // Totales
        $totalVentas = Pedido::whereIn('estado', ['pagado', 'enviado'])->sum('total');
        $totalPedidos = Pedido::whereIn('estado', ['pagado', 'enviado'])->count();
        $totalProductos = Producto::count();
        $ventasMes = Pedido::whereIn('estado', ['pagado', 'enviado'])
            ->whereMonth('created_at', now()->month)
            ->sum('total');

        // Pedidos recientes (últimos 5)
        $pedidosRecientes = Pedido::with('user:id,nombre,apellido')
            ->orderByDesc('created_at')
            ->take(5)
            ->get()
            ->map(function ($pedido) {
                return [
                    'id' => $pedido->id,
                    'cliente' => $pedido->user->nombre . ' ' . $pedido->user->apellido,
                    'estado' => $pedido->estado,
                    'total' => $pedido->total,
                    'fecha' => $pedido->created_at->format('Y-m-d'),
                ];
            });

        // Productos más vendidos
        $topProductos = DetallePedido::join('productos', 'detalle_pedidos.producto_id', '=', 'productos.id')
            ->select(
                'productos.nombre',
                DB::raw('SUM(detalle_pedidos.cantidad) as total_vendido')
            )
            ->groupBy('productos.nombre')
            ->orderByDesc('total_vendido')
            ->limit(5)
            ->get();

        // Últimos productos vendidos
        $ultimosVendidos = DetallePedido::join('productos', 'detalle_pedidos.producto_id', '=', 'productos.id')
            ->select(
                'productos.nombre as producto',
                'detalle_pedidos.created_at as fecha'
            )
            ->orderByDesc('detalle_pedidos.created_at')
            ->limit(5)
            ->get()
            ->map(function ($venta) {
                return [
                    'producto' => $venta->producto,
                    'fecha' => Carbon::parse($venta->fecha)->format('Y-m-d'),
                ];
            });

        /*
        |--------------------------------------------------------------------------
        | 🚀 Ventas semanales — CORREGIDO
        |--------------------------------------------------------------------------
        | Crea los 7 días de la semana aunque no haya ventas.
        | Esto evita que la gráfica quede vacía.
        */
        
        // Crear estructura de 7 días (Lunes a Domingo)
        $dias = collect();
        for ($i = 6; $i >= 0; $i--) {
            $fecha = now()->subDays($i);
            $dias->push([
                'fecha' => $fecha->format('Y-m-d'),
                'dia' => $fecha->format('l'),  // Monday, Tuesday...
                'total' => 0
            ]);
        }

        // Obtener ventas reales por día
        $ventas = Pedido::whereIn('estado', ['pagado', 'enviado'])
            ->whereBetween('created_at', [now()->subDays(6)->startOfDay(), now()->endOfDay()])
            ->select(
                DB::raw("DATE(created_at) as fecha"),
                DB::raw("SUM(total) as total")
            )
            ->groupBy('fecha')
            ->pluck('total', 'fecha');

        // Traducciones
        $diasTrad = [
            'Monday' => 'Lunes',
            'Tuesday' => 'Martes',
            'Wednesday' => 'Miércoles',
            'Thursday' => 'Jueves',
            'Friday' => 'Viernes',
            'Saturday' => 'Sábado',
            'Sunday' => 'Domingo',
        ];

        // Insertar ventas reales en el arreglo base
        $ventasSemanales = $dias->map(function ($item) use ($ventas, $diasTrad) {
            return [
                'dia' => $diasTrad[$item['dia']] ?? $item['dia'],
                'total' => $ventas[$item['fecha']] ?? 0
            ];
        });

        return response()->json([
            'total_ventas' => $totalVentas,
            'ventas_mes' => $ventasMes,
            'total_pedidos' => $totalPedidos,
            'total_productos' => $totalProductos,
            'pedidos_recientes' => $pedidosRecientes,
            'top_productos' => $topProductos,
            'ultimos_vendidos' => $ultimosVendidos,
            'ventas_semanales' => $ventasSemanales,
        ]);
    }
}
