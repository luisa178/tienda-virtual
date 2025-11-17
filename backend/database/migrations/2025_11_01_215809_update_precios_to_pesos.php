<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // ✅ Cambiar precios a pesos enteros sin decimales
        Schema::table('productos', function (Blueprint $table) {
            $table->decimal('precio_venta', 12, 0)->change();
            $table->decimal('precio_oferta', 12, 0)->nullable()->change();
        });

        Schema::table('detalle_pedidos', function (Blueprint $table) {
            $table->decimal('precio_unitario', 12, 0)->change();
            $table->decimal('subtotal', 12, 0)->change();
        });

        Schema::table('pedidos', function (Blueprint $table) {
            $table->decimal('total', 12, 0)->change();
        });
    }

    public function down(): void
    {
        Schema::table('productos', function (Blueprint $table) {
            $table->decimal('precio_venta', 12, 2)->change();
            $table->decimal('precio_oferta', 12, 2)->nullable()->change();
        });

        Schema::table('detalle_pedidos', function (Blueprint $table) {
            $table->decimal('precio_unitario', 12, 2)->change();
            $table->decimal('subtotal', 12, 2)->change();
        });

        Schema::table('pedidos', function (Blueprint $table) {
            $table->decimal('total', 12, 2)->change();
        });
    }
};

