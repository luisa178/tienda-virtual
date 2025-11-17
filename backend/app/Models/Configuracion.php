<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Configuracion extends Model
{
    protected $table = 'configuraciones';

    protected $fillable = [
        'nombre_tienda',
        'telefono_contacto',
        'correo_contacto',
        'direccion_tienda',
        'moneda',
        'mensaje_whatsapp',
        'banner_inicio',
        'imagen_login',
        'instagram_url',
        'tiktok_url',
        'politica_envios',
        'politica_devoluciones',
        'terminos_condiciones',
        'ofertas_visibles',
        'mostrar_mas_vendidos',
        'sobre_titulo',          
        'sobre_descripcion',     
    ];

    protected $casts = [
        'ofertas_visibles' => 'array',
        'mostrar_mas_vendidos' => 'boolean',
    ];
}


