<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('configuraciones', function (Blueprint $table) {
            $table->string('sobre_titulo')->nullable()->after('mas_vendidos_manual');
            $table->longText('sobre_descripcion')->nullable()->after('sobre_titulo');
        });
    }

    public function down(): void
    {
        Schema::table('configuraciones', function (Blueprint $table) {
            $table->dropColumn(['sobre_titulo', 'sobre_descripcion']);
        });
    }
};
