<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Direccion extends Model
{
    use HasFactory;

    protected $table = 'direcciones';

    protected $fillable = [
        'user_id',
        'nombre',
        'direccion',
        'ciudad',
        'barrio',
        'telefono',
    ];

    /**
     * Relación con el usuario propietario de la dirección.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
