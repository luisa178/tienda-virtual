<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Configuracion;

class ConfiguracionSeeder extends Seeder
{
    public function run()
    {
        Configuracion::create([
            'nombre_tienda' => 'Mi Tienda',
            'telefono_contacto' => '+57 300 0000000',
            'correo_contacto' => 'soporte@mitienda.com',
            'direccion_tienda' => 'Ciudad, País',
            'moneda' => 'COP',
            'mensaje_whatsapp' => 'Hola! Quiero confirmar mi pedido: ',
            'instagram_url' => '',
            'tiktok_url' => '',
            'politica_envios' => 'Política de envíos por definir...',
            'politica_devoluciones' => 'Política de devoluciones por definir...',
            'terminos_condiciones' => 'Términos y condiciones por definir...',
            'ofertas_visibles' => [],
            'mostrar_mas_vendidos' => false,
            'mas_vendidos_manual' => [],
        ]);
    }
}

