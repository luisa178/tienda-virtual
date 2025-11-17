<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use App\Notifications\ResetPasswordNotification as CustomResetPasswordNotification;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
    'name',
    'telefono',
    'documento',
    'direccion',
    'ciudad',
    'barrio',
    'email',
    'password',
    'rol',
];


    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    public function sendPasswordResetNotification($token): void
    {
        $base = config('app.frontend_url', env('APP_FRONTEND_URL', 'http://127.0.0.1:5173'));
        $url = rtrim($base, '/') . '/reset-password/' . $token . '?email=' . urlencode($this->email);


        $this->notify(new \App\Notifications\ResetPasswordNotification($url));
    }

    // 👇 MÉTODO PERSONALIZADO PARA ROLES
    public function hasRole(string $role): bool
    {
        return $this->rol === $role;
    }

    public function pedidos()
{
    return $this->hasMany(Pedido::class);
}


    // Relación con direcciones
    public function direcciones()
{
    return $this->hasMany(Direccion::class);
}



}
