<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateConfiguracionRequest;
use App\Models\Configuracion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ConfiguracionController extends Controller
{
    // ==========================================================
    // CONFIGURACIÓN PÚBLICA (VISIBLE EN EL HOME SIN LOGIN)
    // ==========================================================
    public function publicIndex()
{
    $config = Configuracion::first();

    if (!$config) {
        return response()->json([
            'nombre_tienda' => 'Sarga',
            'telefono_contacto' => null,
            'correo_contacto' => null,
            'direccion_tienda' => null,
            'moneda' => 'COP',
            'mensaje_whatsapp' => null,
            'banner_inicio' => null,
            'imagen_login' => null,
            'instagram_url' => null,
            'tiktok_url' => null,
            'politica_envios' => null,
            'politica_devoluciones' => null,
            'terminos_condiciones' => null,
            'ofertas_visibles' => [],
            'mostrar_mas_vendidos' => false,
            'mas_vendidos_manual' => [],
            'sobre_titulo' => null,
            'sobre_descripcion' => null,
        ]);
    }

    // 🧩 Normalizar rutas de imágenes
    $fixPath = function ($path) {
        if (!$path) return null;
        if (str_starts_with($path, 'http')) {
            return $path;
        }
        return asset('storage/' . ltrim($path, '/'));
    };

    // 🧠 Conversión manual de los arrays tipo "[1,2,3]" a [1,2,3]
    $parseArray = function ($value) {
        if (!$value) return [];
        if (is_array($value)) return $value; // ya es array

        $value = trim($value, "[] "); // quita corchetes
        if ($value === '') return [];
        return array_filter(array_map('intval', explode(',', $value)));
    };

    return response()->json([
        'nombre_tienda' => $config->nombre_tienda,
        'telefono_contacto' => $config->telefono_contacto,
        'correo_contacto' => $config->correo_contacto,
        'direccion_tienda' => $config->direccion_tienda,
        'moneda' => $config->moneda,
        'mensaje_whatsapp' => $config->mensaje_whatsapp,
        'banner_inicio' => $fixPath($config->banner_inicio),
        'imagen_login' => $fixPath($config->imagen_login),
        'instagram_url' => $config->instagram_url,
        'tiktok_url' => $config->tiktok_url,
        'politica_envios' => $config->politica_envios,
        'politica_devoluciones' => $config->politica_devoluciones,
        'terminos_condiciones' => $config->terminos_condiciones,

        // 👇 Conversión real aquí
        'ofertas_visibles' => $parseArray($config->ofertas_visibles),
        'mostrar_mas_vendidos' => (bool) $config->mostrar_mas_vendidos,
        'mas_vendidos_manual' => $parseArray($config->mas_vendidos_manual),

        'sobre_titulo' => $config->sobre_titulo,
        'sobre_descripcion' => $config->sobre_descripcion,
    ]);
}

    // ==========================================================
    // CONFIGURACIÓN PRIVADA (ADMIN)
    // ==========================================================
    public function index()
    {
        $config = Configuracion::first();
        return response()->json($config);
    }

    public function update(UpdateConfiguracionRequest $request)
    {
        $user = auth('sanctum')->user();
        if (!$user) return response()->json(['message' => 'No autenticado'], 401);
        if ($user->rol !== 'admin') return response()->json(['message' => 'No autorizado'], 403);

        $config = Configuracion::first() ?? new Configuracion();

        $config->fill($request->only([
            'nombre_tienda',
            'telefono_contacto',
            'correo_contacto',
            'direccion_tienda',
            'moneda',
            'mensaje_whatsapp',
            'instagram_url',
            'tiktok_url',
            'politica_envios',
            'politica_devoluciones',
            'terminos_condiciones',
            'ofertas_visibles',
            'mostrar_mas_vendidos',
            'mas_vendidos_manual',
            'sobre_titulo',
            'sobre_descripcion',
        ]));

        $config->save();

        return response()->json([
            'message' => 'Configuración actualizada correctamente',
            'data' => $config
        ]);
    }

    // ==========================================================
    // SUBIDA DE IMÁGENES (ADMIN)
    // ==========================================================


    public function uploadBanner(Request $request)
    {
        $request->validate([
            'banner_inicio' => 'required|image|mimes:jpg,jpeg,png,webp|max:4096'
        ]);

        $config = Configuracion::first() ?? new Configuracion();

        if ($config->banner_inicio && Storage::disk('public')->exists($config->banner_inicio)) {
            Storage::disk('public')->delete($config->banner_inicio);
        }

        $path = $request->file('banner_inicio')->store('banners', 'public');
        $config->banner_inicio = $path;
        $config->save();

        $url = asset('storage/' . $path);

        return response()->json([
            'message' => 'Banner actualizado correctamente',
            'path' => $url
        ]);
    }

    public function uploadLoginImage(Request $request)
    {
        $request->validate(['imagen_login' => 'required|image|mimes:jpg,jpeg,png,webp|max:2048']);
        $config = Configuracion::first() ?? new Configuracion();

        if ($config->imagen_login && Storage::disk('public')->exists($config->imagen_login)) {
            Storage::disk('public')->delete($config->imagen_login);
        }

        $config->imagen_login = $request->file('imagen_login')->store('login', 'public');
        $config->save();

        return response()->json(['message' => 'Imagen de login actualizada correctamente', 'path' => $config->imagen_login]);
    }

    // ==========================================================
    // SECCIONES ESPECÍFICAS
    // ==========================================================
    public function updatePoliticas(Request $request)
    {
        $config = Configuracion::first() ?? new Configuracion();

        $config->fill([
            'politica_envios' => $request->politica_envios,
            'politica_devoluciones' => $request->politica_devoluciones,
            'terminos_condiciones' => $request->terminos_condiciones,
        ])->save();

        return response()->json(['message' => 'Políticas actualizadas correctamente']);
    }

    public function updateContacto(Request $request)
    {
        // 🔒 Validar número y correos
        $request->validate([
            'telefono_contacto' => 'nullable|regex:/^\+?\d{6,15}$/',
            'correo_contacto' => 'nullable|email',
            'instagram_url' => 'nullable|url',
            'tiktok_url' => 'nullable|url',
        ]);

        $config = Configuracion::first() ?? new Configuracion();

        $config->fill([
            'telefono_contacto' => $request->telefono_contacto,
            'correo_contacto' => $request->correo_contacto,
            'instagram_url' => $request->instagram_url,
            'tiktok_url' => $request->tiktok_url,
        ])->save();

        return response()->json(['message' => 'Datos de contacto actualizados correctamente']);
    }

    public function updateSobreNosotros(Request $request)
    {
        $config = Configuracion::first() ?? new Configuracion();

        $config->fill([
            'sobre_titulo' => $request->sobre_titulo,
            'sobre_descripcion' => $request->sobre_descripcion,
        ])->save();

        return response()->json(['message' => 'Sección "Sobre Nosotros" actualizada correctamente']);
    }

    public function updateOfertasMasVendidos(Request $request)
    {
        $config = Configuracion::first() ?? new Configuracion();

        $config->fill([
            'ofertas_visibles' => $request->ofertas_visibles,
            'mostrar_mas_vendidos' => $request->mostrar_mas_vendidos,
            'mas_vendidos_manual' => $request->mas_vendidos_manual,
        ])->save();

        return response()->json([
            'message' => 'Ofertas y más vendidos actualizados correctamente',
            'data' => [
                'ofertas_visibles' => $config->ofertas_visibles ?? [],
                'mostrar_mas_vendidos' => (bool) $config->mostrar_mas_vendidos,
                'mas_vendidos_manual' => $config->mas_vendidos_manual ?? [],
            ]
        ]);
    }
}
