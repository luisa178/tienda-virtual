<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Pedido extends Model
{
    use HasFactory;

    protected $fillable = [
    'user_id',
    'estado',
    'total',
    'nombre_completo',
    'documento',
    'direccion',
    'barrio',
    'ciudad',
    'metodo_pago',
    'subtotal',
    'envio',
];


    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function detalles()
    {
        return $this->hasMany(DetallePedido::class);
    }

    public function usuario()
{
    return $this->belongsTo(User::class, 'user_id');
}

}
