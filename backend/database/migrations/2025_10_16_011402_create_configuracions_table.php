<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateConfiguracionsTable extends Migration
{
    public function up()
    {
        Schema::create('configuraciones', function (Blueprint $table) {
            $table->id();

            // Información general
            $table->string('nombre_tienda')->nullable();
            $table->string('telefono_contacto')->nullable();
            $table->string('correo_contacto')->nullable();
            $table->string('direccion_tienda')->nullable();
            $table->string('moneda', 5)->default('COP');

            // Mensajes y medios
            $table->text('mensaje_whatsapp')->nullable();
            $table->string('logo_url')->nullable();
            $table->string('banner_inicio')->nullable(); // almacena ruta en storage o url
            $table->string('imagen_login')->nullable()->after('banner_inicio'); // nueva columna para imagen de login

            // Redes sociales
            $table->string('instagram_url')->nullable();
            $table->string('tiktok_url')->nullable();

            // Políticas y textos largos
            $table->longText('politica_envios')->nullable();
            $table->longText('politica_devoluciones')->nullable();
            $table->longText('terminos_condiciones')->nullable();

            // Ofertas y más vendidos
            $table->json('ofertas_visibles')->nullable(); // array de ids o slugs de ofertas
            $table->boolean('mostrar_mas_vendidos')->default(false);
            $table->json('mas_vendidos_manual')->nullable(); // para IDs si usas modo manual

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::table('configuraciones', function (Blueprint $table) {
        $table->dropColumn('imagen_login');
        });
    }
}
