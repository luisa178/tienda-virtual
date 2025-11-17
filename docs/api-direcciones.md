Documentación del Módulo de Direcciones - API Laravel 11

Este módulo gestiona las direcciones asociadas a los usuarios y permite tanto a los clientes como al administrador crear, listar, actualizar, eliminar y consultar direcciones específicas.

Endpoints

1. **GET /api/direcciones**  
   Lista todas las direcciones del usuario autenticado.  
   - Si el usuario es cliente, solo ve sus propias direcciones.  
   - Si el usuario es admin, ve todas las direcciones.

2. **GET /api/direcciones/{id}**  
   Muestra una dirección específica.  
   - Solo el dueño de la dirección o el admin puede verla.

3. **POST /api/direcciones**  
   Crea una nueva dirección para el usuario autenticado.  
   Campos requeridos:  
   - `nombre`
   - `direccion`
   - `telefono`

4. **PUT /api/direcciones/{id}**  
   Actualiza una dirección existente.  
   Solo el dueño o el admin puede modificarla.

5. **DELETE /api/direcciones/{id}**  
   Elimina una dirección existente.  
   Solo el dueño o el admin puede eliminarla.

Controlador: DireccionController.php

```php
<?php

namespace App\Http\Controllers;

use App\Models\Direccion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DireccionController extends Controller
{
    // Listar direcciones
    public function index()
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $esAdmin = ($user->rol ?? null) === 'admin';
        $direcciones = $esAdmin ? Direccion::all() : Direccion::where('user_id', $user->id)->get();
        return response()->json($direcciones);
    }

    // Mostrar dirección específica
    public function show($id)
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $direccion = Direccion::find($id);
        if (!$direccion) {
            return response()->json(['message' => 'Dirección no encontrada'], 404);
        }

        $esAdmin = ($user->rol ?? null) === 'admin';
        if (!$esAdmin && $direccion->user_id !== $user->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        return response()->json($direccion);
    }

    // Crear dirección
    public function store(Request $request)
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'direccion' => 'required|string|max:255',
            'telefono' => 'required|string|max:20',
        ]);

        $direccion = Direccion::create(array_merge($validated, ['user_id' => $user->id]));
        return response()->json($direccion, 201);
    }

    // Actualizar dirección
    public function update(Request $request, $id)
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $direccion = Direccion::find($id);
        if (!$direccion) {
            return response()->json(['message' => 'Dirección no encontrada'], 404);
        }

        $esAdmin = ($user->rol ?? null) === 'admin';
        if (!$esAdmin && $direccion->user_id !== $user->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        $validated = $request->validate([
            'nombre' => 'sometimes|string|max:255',
            'direccion' => 'sometimes|string|max:255',
            'telefono' => 'sometimes|string|max:20',
        ]);

        $direccion->update($validated);
        return response()->json($direccion);
    }

    // Eliminar dirección
    public function destroy($id)
    {
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'No autenticado'], 401);
        }

        $direccion = Direccion::find($id);
        if (!$direccion) {
            return response()->json(['message' => 'Dirección no encontrada'], 404);
        }

        $esAdmin = ($user->rol ?? null) === 'admin';
        if (!$esAdmin && $direccion->user_id !== $user->id) {
            return response()->json(['message' => 'No autorizado'], 403);
        }

        $direccion->delete();
        return response()->json(['message' => 'Dirección eliminada correctamente']);
    }
}
?>
```

Notas adicionales

- Se utiliza autenticación por Sanctum.  
- Las rutas deben estar protegidas por el middleware `auth:sanctum`.  
- Solo los usuarios autenticados pueden acceder al módulo.  
- Los administradores pueden listar y gestionar todas las direcciones.

