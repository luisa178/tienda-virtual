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
        Schema::create('productos', function (Blueprint $table) {
         $table->id();
         $table->string('nombre');
         $table->text('descripcion')->nullable();
         $table->decimal('precio_venta', 10, 2);
         $table->decimal('precio_oferta', 10, 2)->nullable();
         $table->string('imagen_destacada')->nullable(); 
         $table->json('galeria')->nullable();            
         $table->boolean('en_oferta')->default(false);   
         $table->boolean('estado')->default(true);       
         $table->foreignId('categoria_id')
          ->constrained('categorias')
          ->onDelete('cascade');
         $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('productos');
    }
};
