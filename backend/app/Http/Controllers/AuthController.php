<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Auth;
use App\Models\Direccion;


class AuthController extends Controller
{
   // POST /api/auth/register
public function register(Request $request)
{
    $data = $request->validate([
        'nombre'    => ['required','string','max:100'],
        'apellido'  => ['required','string','max:100'],
        'email'     => ['required','email','max:255','unique:users,email'],
        'password'  => [
            'required',
            'string',
            'min:8',
            'confirmed',       // password_confirmation
            'regex:/[A-Z]/',   // mayúscula
            'regex:/[a-z]/',   // minúscula
            'regex:/[0-9]/',   // número
        ],
        'telefono'  => ['required','string','max:20'],
        'direccion' => ['required','string','max:255'],
        'ciudad'    => ['required','string','max:120'],
        'barrio'    => ['required','string','max:120'],
    ]);

    $user = User::create([
        'nombre'    => $data['nombre'],
        'apellido'  => $data['apellido'],
        'name'      => $data['nombre'].' '.$data['apellido'], 
        'email'     => $data['email'],
        'password'  => bcrypt($data['password']),  
        'telefono'  => $data['telefono'],
        'direccion' => $data['direccion'],
        'ciudad'    => $data['ciudad'],
        'barrio'    => $data['barrio'],
        'rol'       => 'cliente',
    ]);

    //guardar dirección principal al registrar usuario
    Direccion::create([
    'user_id' => $user->id,
    'nombre' => "Casa Principal",
    'direccion' => $request->direccion,
    'ciudad' => $request->ciudad,
    'barrio'    => $request->barrio,
    'telefono' => $request->telefono,
]);


    $token = $user->createToken('auth_token')->plainTextToken;

    return response()->json([
        'success' => true,
        'message' => 'Registro exitoso',
        'data' => [
            'user' => $user,
            'token' => $token,
            'token_type' => 'Bearer',
        ],
    ], 201);
}


    // POST /api/auth/login
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email'    => ['required','email'],
            'password' => ['required','string'],
        ]);

        if (!Auth::attempt($credentials)) {
            return response()->json([
                'success' => false,
                'message' => 'Credenciales inválidas',
            ], 401);
        }

        /** @var \App\Models\User $user */
        $user = User::where('email', $credentials['email'])->first();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login exitoso',
            'data' => [
                'user' => $user,
                'token' => $token,
                'token_type' => 'Bearer',
            ],
        ]);
    }

    // POST /api/auth/logout (protected)
    public function logout(Request $request)
    {
        // Revoca SOLO el token actual
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Sesión cerrada',
        ]);
    }

    // GET /api/auth/me (protected)
    public function me(Request $request)
    {
        return response()->json([
            'success' => true,
            'data' => $request->user(),
        ]);
    }
}
