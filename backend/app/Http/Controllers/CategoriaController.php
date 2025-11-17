<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use Illuminate\Http\Request;

class CategoriaController extends Controller
{
    // Listar categorías (panel admin)
    public function index(Request $request)
    {
        $query = Categoria::query();

        // Buscar por nombre
        if ($request->filled('search')) {
            $query->where('nombre', 'like', "%{$request->get('search')}%");
        }

        // Ordenamiento
        if ($request->filled('sort_by')) {
            $sortBy = $request->get('sort_by', 'id');
            $sortDir = $request->get('sort_dir', 'asc');
            $query->orderBy($sortBy, $sortDir);
        } else {
            $query->orderBy('nombre', 'asc');
        }

        // Paginación
        $perPage = $request->get('per_page', 10);
        $categorias = $query->paginate($perPage);

        return response()->json($categorias);
    }

    // Listar categorías públicas (solo activas)
    public function indexPublic()
    {
        $categorias = Categoria::where('estado', true)
            ->orderBy('nombre', 'asc')
            ->get(['id', 'nombre', 'descripcion']);

        return response()->json($categorias);
    }

    // Crear categoría (solo admin)
    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'estado' => 'boolean',
        ]);

        $categoria = Categoria::create([
            'nombre' => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado' => $request->estado ?? true,
        ]);

        return response()->json([
            'message' => 'Categoría creada correctamente',
            'data' => $categoria,
        ], 201);
    }

    // Mostrar categoría (panel admin)
    public function show($id)
    {
        $categoria = Categoria::findOrFail($id);
        return response()->json($categoria);
    }

    // Mostrar categoría pública con productos activos
    public function showPublic($id)
    {
        $categoria = Categoria::where('estado', true)
            ->with(['productos' => function ($query) {
                $query->where('estado', true)
                      ->select('id', 'nombre', 'precio_venta', 'precio_oferta', 'imagen_destacada', 'categoria_id');
            }])
            ->find($id);

        if (!$categoria) {
            return response()->json(['message' => 'Categoría no encontrada'], 404);
        }

        // Convertir rutas de imágenes a URLs públicas
        foreach ($categoria->productos as $producto) {
            if ($producto->imagen_destacada) {
                $producto->imagen_destacada = asset('storage/' . $producto->imagen_destacada);
            }
        }

        return response()->json($categoria);
    }

    // Actualizar categoría
    public function update(Request $request, $id)
    {
        $categoria = Categoria::findOrFail($id);

        $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'estado' => 'boolean',
        ]);

        $categoria->update($request->only(['nombre', 'descripcion', 'estado']));

        return response()->json([
            'message' => 'Categoría actualizada correctamente',
            'data' => $categoria,
        ], 200);
    }

    // Cambiar estado (activar/desactivar)
    public function cambiarEstado($id, Request $request)
    {
        $categoria = Categoria::findOrFail($id);

        $categoria->estado = $request->input('estado', !$categoria->estado);
        $categoria->save();

        return response()->json([
            'message' => 'Estado de la categoría actualizado correctamente',
            'data' => $categoria,
        ]);
    }

    // Eliminar categoría
    public function destroy($id)
    {
        $categoria = Categoria::findOrFail($id);
        $categoria->delete();

        return response()->json([
            'message' => 'Categoría eliminada correctamente',
        ], 200);
    }
}

