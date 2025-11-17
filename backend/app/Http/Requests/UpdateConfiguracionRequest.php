<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateConfiguracionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nombre_tienda' => 'nullable|string|max:255',
            'telefono_contacto' => 'nullable|string|max:50',
            'correo_contacto' => 'nullable|email|max:255',
            'direccion_tienda' => 'nullable|string|max:255',
            'moneda' => 'nullable|string|max:10',
            'mensaje_whatsapp' => 'nullable|string|max:500',

            // Redes
            'instagram_url' => 'nullable|url|max:255',
            'tiktok_url' => 'nullable|url|max:255',

            // Políticas
            'politica_envios' => 'nullable|string',
            'politica_devoluciones' => 'nullable|string',
            'terminos_condiciones' => 'nullable|string',

            // Ofertas y más vendidos
            'ofertas_visibles' => 'nullable|array',
            'ofertas_visibles.*' => 'integer',
            'mostrar_mas_vendidos' => 'boolean',
            'mas_vendidos_manual' => 'nullable|array',
            'mas_vendidos_manual.*' => 'integer',

            // Sección "Sobre nosotros"
            'sobre_titulo' => 'nullable|string|max:100',
            'sobre_descripcion' => 'nullable|string|max:5000',

            // Imágenes
            'logo_url' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'banner_inicio' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',
            'imagen_login' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ];
    }
}

