<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('configuraciones', function (Blueprint $table) {
            // 1️⃣ Eliminar campo logo_url si aún existe
            if (Schema::hasColumn('configuraciones', 'logo_url')) {
                $table->dropColumn('logo_url');
            }

            // 2️⃣ Ampliar longitud de 'moneda' (por si acaso)
            $table->string('moneda', 10)->default('COP')->change();

            // 3️⃣ Agregar campos "Sobre Nosotros"
            if (!Schema::hasColumn('configuraciones', 'sobre_titulo')) {
                $table->string('sobre_titulo')->nullable()->after('mas_vendidos_manual');
            }
            if (!Schema::hasColumn('configuraciones', 'sobre_descripcion')) {
                $table->longText('sobre_descripcion')->nullable()->after('sobre_titulo');
            }
        });
    }

    public function down(): void
    {
        Schema::table('configuraciones', function (Blueprint $table) {
            // Revertir los cambios
            if (!Schema::hasColumn('configuraciones', 'logo_url')) {
                $table->string('logo_url')->nullable()->after('mensaje_whatsapp');
            }
            if (Schema::hasColumn('configuraciones', 'sobre_titulo')) {
                $table->dropColumn('sobre_titulo');
            }
            if (Schema::hasColumn('configuraciones', 'sobre_descripcion')) {
                $table->dropColumn('sobre_descripcion');
            }
        });
    }
};
