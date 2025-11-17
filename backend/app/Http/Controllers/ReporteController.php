<?php

namespace App\Http\Controllers;

use App\Models\DetallePedido;
use App\Models\Pedido;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class ReporteController extends Controller
{
    public function index(Request $request)
{
    $categoriaId = $request->get('categoria_id');
    $fechaFiltro = $request->get('fecha'); // YYYY-MM-DD

    // Base de consulta: solo pedidos pagados o enviados
    $detalles = DetallePedido::query()
        ->join('pedidos', 'detalle_pedidos.pedido_id', '=', 'pedidos.id')
        ->join('productos', 'detalle_pedidos.producto_id', '=', 'productos.id')
        ->whereIn('pedidos.estado', ['pagado', 'enviado']);

    // 🔹 FILTRO POR CATEGORÍA
    if ($categoriaId) {
        $detalles->where('productos.categoria_id', $categoriaId);
    }

    // 🔹 FILTRO POR FECHA (mes seleccionado)
    if ($fechaFiltro) {
        try {
            $fecha = Carbon::parse($fechaFiltro);
            $detalles->whereYear('pedidos.created_at', $fecha->year)
                    ->whereMonth('pedidos.created_at', $fecha->month);
        } catch (\Exception $e) {
            // Si la fecha no es válida, no aplica el filtro
        }
    }

    // ------------------------------
    // TOTALES
    // ------------------------------

    $totalVentas = (clone $detalles)->sum('detalle_pedidos.subtotal');
    $totalPedidos = Pedido::whereIn('estado', ['pagado', 'enviado'])->count();
    $ticketPromedio = $totalPedidos > 0 ? round($totalVentas / $totalPedidos) : 0;

    // ------------------------------
    // VENTAS MENSUALES
    // ------------------------------

    $ventasMensuales = (clone $detalles)
        ->select(
            DB::raw("DATE_FORMAT(pedidos.created_at, '%Y-%m') as mes"),
            DB::raw("SUM(detalle_pedidos.subtotal) as total_ventas"),
            DB::raw("COUNT(DISTINCT pedidos.id) as total_pedidos")
        )
        ->groupBy('mes')
        ->orderBy('mes', 'asc')
        ->get();

    // ------------------------------
    // TOP PRODUCTOS
    // ------------------------------

    $topProductos = (clone $detalles)
        ->select(
            'productos.nombre',
            DB::raw('SUM(detalle_pedidos.cantidad) as total_vendido'),
            DB::raw('SUM(detalle_pedidos.subtotal) as total_generado')
        )
        ->groupBy('productos.nombre')
        ->orderByDesc('total_vendido')
        ->limit(10)
        ->get();

    // ------------------------------
    // TOP CATEGORÍAS
    // ------------------------------

    $topCategorias = (clone $detalles)
        ->join('categorias', 'productos.categoria_id', '=', 'categorias.id')
        ->select(
            'categorias.nombre',
            DB::raw('SUM(detalle_pedidos.cantidad) as total_vendido'),
            DB::raw('SUM(detalle_pedidos.subtotal) as total_generado')
        )
        ->groupBy('categorias.nombre')
        ->orderByDesc('total_generado')
        ->limit(10)
        ->get();

    return response()->json([
        'total_ventas' => $totalVentas,
        'total_pedidos' => $totalPedidos,
        'ticket_promedio' => $ticketPromedio,
        'ventas_mensuales' => $ventasMensuales,
        'top_productos' => $topProductos,
        'top_categorias' => $topCategorias,
    ]);
}


}
