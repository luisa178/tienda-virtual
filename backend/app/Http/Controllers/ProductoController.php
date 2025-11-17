<?php

namespace App\Http\Controllers;

use App\Models\Producto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductoController extends Controller
{
    public function index(Request $request)
    {
        $query = Producto::query()->with('categoria');

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('nombre', 'like', '%' . $request->search . '%')
                    ->orWhere('descripcion', 'like', '%' . $request->search . '%');
            });
        }

        if ($request->filled('categoria_id')) {
            $query->where('categoria_id', $request->categoria_id);
        }

        switch ($request->input('orden', 'recientes')) {
            case 'nombre_asc':   $query->orderBy('nombre', 'asc'); break;
            case 'nombre_desc':  $query->orderBy('nombre', 'desc'); break;
            case 'precio_asc':   $query->orderBy('precio_venta', 'asc'); break;
            case 'precio_desc':  $query->orderBy('precio_venta', 'desc'); break;
            default:             $query->orderBy('id', 'desc'); break;
        }

        $productos = $query->paginate(10);

        $productos->getCollection()->transform(function ($producto) {
            $producto->imagen_destacada = $this->urlImagen($producto->imagen_destacada);
            $producto->galeria = $this->mapGaleria($producto->galeria);
            return $producto;
        });

        return response()->json($productos);
    }

    public function indexPublic(Request $request)
    {
        $query = Producto::query()->with('categoria:id,nombre');

        if ($request->has('ids')) {
            $ids = $request->input('ids');
            if (is_string($ids)) {
                $decoded = json_decode($ids, true);
                if (is_array($decoded)) {
                    $ids = $decoded;
                } else {
                    $ids = array_filter(preg_split('/[\s,]+/', trim($ids, '[]')));
                }
            }
            $ids = array_map('intval', (array) $ids);
            $query->whereIn('id', $ids);
        } else {
            $query->where('estado', true);
        }

        if ($request->filled('categoria_id')) {
            $query->where('categoria_id', $request->categoria_id);
        }

        $productos = $request->has('ids')
            ? $query->get()
            : $query->orderBy('id', 'desc')->paginate(12);

        $productos->transform(function ($producto) {
            $producto->imagen_destacada = $this->urlImagen($producto->imagen_destacada);
            $producto->galeria = $this->mapGaleria($producto->galeria);
            return $producto;
        });

        return response()->json(['data' => $productos]);
    }

    public function masVendidos()
    {
        $productos = Producto::where('estado', true)
            ->where('mas_vendido', true)
            ->with('categoria:id,nombre')
            ->orderBy('id', 'desc')
            ->take(10)
            ->get();

        $productos->transform(function ($producto) {
            $producto->imagen_destacada = $this->urlImagen($producto->imagen_destacada);
            $producto->galeria = $this->mapGaleria($producto->galeria);
            return $producto;
        });

        return response()->json(['data' => $productos]);
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'nombre' => 'required|string|max:255',
                'descripcion' => 'nullable|string',
                'sku' => 'nullable|string|max:50|unique:productos,sku',
                'talla' => 'nullable',
                'precio_venta' => 'required|numeric|min:0',
                'precio_oferta' => 'nullable|numeric|min:0',
                'categoria_id' => 'required|exists:categorias,id',
                'en_oferta' => 'boolean',
                'estado' => 'boolean',
                'mas_vendido' => 'boolean',
                'imagen_destacada' => 'nullable|image|max:2048',
                'galeria.*' => 'nullable|image|max:2048',
            ]);

            $tallaRaw = $request->input('talla');

            if (is_string($tallaRaw)) {
                $decoded = json_decode($tallaRaw, true);
                if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                    $talla = array_values(array_filter($decoded));
                } else {
                    $talla = [$tallaRaw];
                }
            } elseif (is_array($tallaRaw)) {
                $talla = array_values(array_filter($tallaRaw));
            } else {
                $talla = [];
            }

            $producto = new Producto();
            $producto->nombre = $request->nombre;
            $producto->descripcion = $request->descripcion;
            $producto->sku = $request->sku;
            $producto->talla = $talla;
            $producto->precio_venta = $request->precio_venta;
            $producto->precio_oferta = $request->precio_oferta;
            $producto->categoria_id = $request->categoria_id;
            $producto->en_oferta = $request->boolean('en_oferta');
            $producto->estado = $request->boolean('estado');
            $producto->mas_vendido = $request->boolean('mas_vendido');

            if ($request->hasFile('imagen_destacada')) {
                $producto->imagen_destacada = $request->file('imagen_destacada')
                    ->store('productos', 'public');
            }

            if ($request->hasFile('galeria')) {
                $rutas = [];
                foreach ($request->file('galeria') as $img) {
                    $rutas[] = $img->store('productos', 'public');
                }
                $producto->galeria = json_encode($rutas);
            }

            $producto->save();

            $producto->imagen_destacada = $this->urlImagen($producto->imagen_destacada);
            $producto->galeria = $this->mapGaleria($producto->galeria);

            return response()->json([
                'message' => 'Producto creado correctamente',
                'producto' => $producto,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al guardar producto',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            
            \Log::info("🔥 TALLA RECIBIDA RAW:", [$request->talla]);


            $request->validate([
                'nombre' => 'required|string|max:255',
                'descripcion' => 'nullable|string',
                'precio_venta' => 'required|numeric|min:0',
                'precio_oferta' => 'nullable|numeric|min:0',
                'categoria_id' => 'required|exists:categorias,id',
                'en_oferta' => 'boolean',
                'estado' => 'boolean',
                'mas_vendido' => 'boolean',
                'imagen_destacada' => 'nullable|image|max:2048',
                'galeria.*' => 'nullable|image|max:2048',
                'sku' => 'nullable|string|max:50|unique:productos,sku,' . $id,
                'talla' => 'nullable',
            ]);

            $producto = Producto::findOrFail($id);

            $producto->nombre = $request->nombre;
            $producto->descripcion = $request->descripcion;
            $producto->precio_venta = $request->precio_venta;
            $producto->precio_oferta = $request->precio_oferta;
            $producto->categoria_id = $request->categoria_id;
            $producto->en_oferta = $request->boolean('en_oferta');
            $producto->estado = $request->boolean('estado');
            $producto->mas_vendido = $request->boolean('mas_vendido');
            $producto->sku = $request->sku;

            $tallaRaw = $request->input('talla');

            if (is_string($tallaRaw)) {
                $decoded = json_decode($tallaRaw, true);
                if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                    $producto->talla = array_values(array_filter($decoded));
                } else {
                    $producto->talla = [$tallaRaw];
                }
            } elseif (is_array($tallaRaw)) {
                $producto->talla = array_values(array_filter($tallaRaw));
            }

            if ($request->hasFile('imagen_destacada')) {
                if ($producto->imagen_destacada) {
                    Storage::disk('public')->delete($producto->imagen_destacada);
                }
                $producto->imagen_destacada = $request->file('imagen_destacada')
                    ->store('productos', 'public');
            }

            if ($request->hasFile('galeria')) {
                $rutas = [];
                foreach ($request->file('galeria') as $imagen) {
                    $rutas[] = $imagen->store('productos', 'public');
                }
                $producto->galeria = json_encode($rutas);
            }

            $producto->save();

            $producto->imagen_destacada = $this->urlImagen($producto->imagen_destacada);
            $producto->galeria = $this->mapGaleria($producto->galeria);

            return response()->json([
                'message' => 'Producto actualizado correctamente',
                'producto' => $producto,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al actualizar el producto',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    public function showPublic($id)
    {
        $producto = Producto::where('estado', true)
            ->with('categoria:id,nombre')
            ->find($id);

        if (!$producto) {
            return response()->json(['message' => 'Producto no encontrado'], 404);
        }

        $producto->imagen_destacada = $this->urlImagen($producto->imagen_destacada);
        $producto->galeria = $this->mapGaleria($producto->galeria);

        return response()->json($producto);
    }

    private function urlImagen($path)
    {
        if (!$path) return null;
        if (str_starts_with($path, 'http')) return $path;
        return asset('storage/' . ltrim($path, '/'));
    }

    private function mapGaleria($galeria)
    {
        if (!$galeria) return [];
        $array = json_decode($galeria, true);
        return collect($array)->map(fn($ruta) => $this->urlImagen($ruta))->toArray();
    }
}
