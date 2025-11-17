<?php

namespace App\Http\Controllers;

use App\Models\Direccion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DireccionController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        if ($user->hasRole('admin')) {
            $direcciones = Direccion::with('user')->latest()->paginate(10);
        } else {
            $direcciones = Direccion::where('user_id', $user->id)
                ->latest()
                ->paginate(10);
        }

        return response()->json($direcciones);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nombre' => ['required', 'string', 'max:100'],
            'direccion' => ['required', 'string', 'max:255'],
            'ciudad' => ['required', 'string', 'max:100'],
            'barrio'    => ['required','string','max:120'],
            'telefono' => ['required', 'string', 'max:20'],
        ]);

        $data['user_id'] = Auth::id();

        $direccion = Direccion::create($data);

        return response()->json([
            'message' => 'Dirección creada correctamente.',
            'data' => $direccion
        ], 201);
    }

    public function show(Direccion $direccion)
    {
        $user = auth()->user();

        if (! $user) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        if (! $user->hasRole('admin') && $direccion->user_id !== $user->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        return response()->json($direccion);
    }

    public function update(Request $request, Direccion $direccion)
    {
        $this->authorizeAccess($direccion);

        $data = $request->validate([
            'nombre' => ['required', 'string', 'max:100'],
            'direccion' => ['required', 'string', 'max:255'],
            'ciudad' => ['required', 'string', 'max:100'],
            'barrio'    => ['required','string','max:120'],
            'telefono' => ['required', 'string', 'max:20'],
        ]);

        $direccion->update($data);

        return response()->json([
            'message' => 'Dirección actualizada correctamente.',
            'data' => $direccion
        ]);
    }

    public function destroy(Direccion $direccion)
    {
        $this->authorizeAccess($direccion);

        $direccion->delete();

        return response()->json(['message' => 'Dirección eliminada correctamente.']);
    }

    private function authorizeAccess(Direccion $direccion)
    {
        $user = Auth::user();

        if ($user->hasRole('admin')) {
            return true;
        }

        if ($direccion->user_id !== $user->id) {
            abort(403, 'No autorizado para acceder a esta dirección.');
        }
    }
}
