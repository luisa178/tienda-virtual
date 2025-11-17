<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::table('pedidos', function (Blueprint $table) {
        $table->string('nombre_completo')->nullable()->after('user_id');
        $table->string('documento')->nullable()->after('nombre_completo');
        $table->string('direccion')->nullable()->after('documento');
        $table->string('barrio')->nullable()->after('direccion');
        $table->string('ciudad')->nullable()->after('barrio');

        // método de pago elegido
        $table->string('metodo_pago')->nullable()->after('ciudad');

        // valores del checkout
        $table->decimal('subtotal', 12, 2)->default(0)->after('metodo_pago');
        $table->decimal('envio', 12, 2)->default(0)->after('subtotal');
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pedidos', function (Blueprint $table) {
            //
        });
    }
};
