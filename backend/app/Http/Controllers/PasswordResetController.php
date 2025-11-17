<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;

class PasswordResetController extends Controller
{
    /**
     * POST /api/auth/reset-password-request
     * Enviar link de recuperación.
     */
    public function requestReset(Request $request)
    {
        $request->validate([
            'email' => ['required','email']
        ]);

        Password::sendResetLink($request->only('email'));

        return response()->json([
            'success' => true,
            'message' => 'Hemos enviado un enlace de recuperación a tu correo (si existe).'
        ]);
    }

    /**
     * GET /api/auth/reset-password/{token}?email=...
     * Validar token antes de mostrar formulario.
     */
    public function showReset(Request $request, string $token)
    {
        $email = $request->query('email');

        if (!$email) {
            return response()->json([
                'success' => false,
                'message' => 'El email es requerido en la URL (?email=...)'
            ], 422);
        }

        $user = User::where('email', $email)->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Token o email inválido.'
            ], 400);
        }

        // Validar token con broker
        if (Password::tokenExists($user, $token)) {
            return response()->json([
                'success' => true,
                'message' => 'Token válido.',
                'email' => $email
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Token inválido o expirado.'
        ], 400);
    }

    /**
     * POST /api/auth/reset-password
     * Aplicar nueva contraseña.
     */
    public function reset(Request $request)
    {
        $request->validate([
            'token' => ['required','string'],
            'email' => ['required','email'],
            'password' => [
                'required',
                'confirmed',
                'min:8',
                'regex:/[a-z]/',      // minúscula
                'regex:/[A-Z]/',      // mayúscula
                'regex:/[0-9]/',      // número
            ],
        ], [
            'password.min' => 'La contraseña debe tener mínimo 8 caracteres.',
            'password.regex' => 'La contraseña debe incluir mayúsculas, minúsculas y números.',
            'password.confirmed' => 'Las contraseñas no coinciden.'
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),

            function ($user, $password) {
                // Guardar nueva contraseña
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();

                // Cerrar sesiones activas (Sanctum)
                if (method_exists($user, 'tokens')) {
                    $user->tokens()->delete();
                }

                event(new PasswordReset($user));
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json([
                'success' => true,
                'message' => 'La contraseña ha sido restablecida correctamente.'
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Token inválido o expirado.'
        ], 400);
    }
}
    