<?php

namespace App\Http\Controllers;

use App\Models\Carrito;
use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CarritoController extends Controller
{
    // Listar productos del carrito del usuario autenticado
    public function index()
    {
        $items = Carrito::with('producto')
            ->where('user_id', Auth::id())
            ->get();

        return response()->json($items);
    }

    // Agregar producto al carrito
    public function store(Request $request)
    {
        $data = $request->validate([
            'producto_id' => 'required|exists:productos,id',
            'cantidad' => 'required|integer|min:1',
        ]);

        $carrito = Carrito::updateOrCreate(
            [
                'user_id' => Auth::id(),
                'producto_id' => $data['producto_id'],
            ],
            [
                'cantidad' => \DB::raw('cantidad + ' . $data['cantidad']),
            ]
        );

        return response()->json([
            'message' => 'Producto agregado al carrito',
            'carrito' => $carrito
        ], 201);
    }

    // Actualizar cantidad de un producto
    public function update(Request $request, Carrito $carrito)
    {
        $this->authorizeCarrito($carrito);

        $data = $request->validate([
            'cantidad' => 'required|integer|min:1',
        ]);

        $carrito->update(['cantidad' => $data['cantidad']]);

        return response()->json([
            'message' => 'Cantidad actualizada',
            'carrito' => $carrito
        ]);
    }

    // Eliminar producto del carrito
    public function destroy(Carrito $carrito)
    {
        $this->authorizeCarrito($carrito);

        $carrito->delete();

        return response()->json(['message' => 'Producto eliminado del carrito']);
    }

    // Vaciar todo el carrito
    public function clear()
    {
        $carrito = Carrito::where('user_id', Auth::id())->first();

        if (!$carrito) {
            return response()->json(['message' => 'No se encontró carrito'], 404);
        }

        $carrito->delete();

        return response()->json(['message' => 'Carrito vaciado']);
    }
    
    // Verificación para evitar que un usuario manipule otro carrito
    private function authorizeCarrito(Carrito $carrito)
    {
        if ($carrito->user_id !== Auth::id()) {
            abort(403, 'Acceso denegado');
        }
    }
}
