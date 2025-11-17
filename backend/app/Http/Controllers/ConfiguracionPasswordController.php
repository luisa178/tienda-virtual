<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class ConfiguracionPasswordController extends Controller
{
    /**
     * Cambiar la contraseña del usuario autenticado.
     */
    public function cambiarPassword(Request $request)
    {
        $request->validate([
            'password_actual' => ['required'],
            'password_nueva' => ['required', 'min:8'],
            'password_confirmacion' => ['required', 'same:password_nueva'],
        ]);

        $user = Auth::user();

        // Comprobar la contraseña actual
        if (!Hash::check($request->password_actual, $user->password)) {
            return response()->json([
                'message' => 'La contraseña actual no es correcta.',
            ], 422);
        }

        // Guardar la nueva contraseña
        $user->password = Hash::make($request->password_nueva);
        $user->save();

        return response()->json([
            'message' => 'Contraseña actualizada correctamente.',
        ]);
    }
}
