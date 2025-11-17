<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('pedidos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->decimal('total', 12, 2)->default(0);
            $table->string('estado_pago')->default('pendiente'); // pendiente|pagado|rechazado|fallido|anulado|expirado
            $table->timestamps();

            // índice corregido
            $table->index(['user_id', 'estado_pago']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pedidos');
    }
};


