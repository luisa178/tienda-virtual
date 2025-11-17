<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Producto extends Model
{
    use HasFactory;

    protected $fillable = [
        'nombre',
        'descripcion',
        'sku',          
        'talla',        
        'precio_venta',
        'precio_oferta',
        'categoria_id',
        'en_oferta',
        'estado',
        'mas_vendido',
        'imagen_destacada',
        'galeria',
    ];

    protected $casts = [
        'precio_venta'  => 'integer',
        'precio_oferta' => 'integer',
        'talla' => 'array',
    ];

    // Limpieza de valores monetarios
    public function setPrecioVentaAttribute($value)
    {
        $this->attributes['precio_venta'] = $this->limpiarPesos($value);
    }

    public function setPrecioOfertaAttribute($value)
    {
        $this->attributes['precio_oferta'] = $value === null
            ? null
            : $this->limpiarPesos($value);
    }

    private function limpiarPesos($valor): ?int
    {
        if ($valor === null) return null;
        $soloNumeros = preg_replace('/[^\d]/', '', (string) $valor);
        return $soloNumeros === '' ? null : (int) $soloNumeros;
    }

    public function categoria()
    {
        return $this->belongsTo(Categoria::class);
    }
}

