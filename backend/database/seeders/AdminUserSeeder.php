<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User; 
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         User::updateOrCreate(
            ['email' => 'admin@tienda.test'],
            [
                'nombre' => 'Admin',
                'apellido' => 'Principal',
                'name' => 'Admin General',
                'password' => hash::make ('admin123'), 
                'rol' => 'admin',
            ]
        );
        
        User::updateOrCreate(
            ['email' => 'cliente@tienda.com'],
            [
                'name' => 'Cliente',
                'password' => Hash::make('cliente123'),
                'rol' => 'cliente',
            ]
        );
    }
}
