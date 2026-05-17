<?php
namespace App\Http\Controllers;

use App\Models\Equipment;
use App\Models\Quest;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    // ── Users ──
    public function users() { return response()->json(User::with('knightProfile')->get()); }

    public function updateUser(Request $request, User $user)
    {
        $validated = $request->validate([
            'role' => 'sometimes|in:knight,commander,admin',
            'is_active' => 'sometimes|boolean',
        ]);
        $user->update($validated);
        return response()->json($user);
    }

    public function deleteUser(User $user)
    {
        $user->delete();
        return response()->noContent();
    }

    // ── Equipment ──
    public function storeEquipment(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:equipment_categories,id',
            'name' => 'required|string|max:255',
            'slot' => 'required|in:helmet,chest,legs,weapon,shield,accessory',
            'tier' => 'required|in:common,uncommon,rare,legendary',
            'atk_bonus' => 'integer', 'def_bonus' => 'integer',
            'agi_bonus' => 'integer', 'hp_bonus' => 'integer',
            'weight' => 'integer|min:1', 'description' => 'nullable|string',
        ]);
        return response()->json(Equipment::create($validated), 201);
    }

    public function updateEquipment(Request $request, Equipment $equipment)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'tier' => 'sometimes|in:common,uncommon,rare,legendary',
            'atk_bonus' => 'sometimes|integer', 'def_bonus' => 'sometimes|integer',
            'agi_bonus' => 'sometimes|integer', 'hp_bonus' => 'sometimes|integer',
            'weight' => 'sometimes|integer|min:1', 'description' => 'nullable|string',
        ]);
        $equipment->update($validated);
        return response()->json($equipment);
    }

    public function deleteEquipment(Equipment $equipment)
    {
        $equipment->delete();
        return response()->noContent();
    }

    // ── Reports ──
    public function reports()
    {
        return response()->json([
            'total_users' => User::count(),
            'total_knights' => User::where('role', 'knight')->count(),
            'total_quests' => Quest::count(),
            'active_quests' => Quest::where('is_active', true)->count(),
            'completed_entries' => \App\Models\QuestEntry::where('status', 'completed')->count(),
            'total_equipment' => Equipment::count(),
            'popular_difficulty' => Quest::selectRaw('difficulty, count(*) as cnt')->groupBy('difficulty')->orderByDesc('cnt')->first(),
        ]);
    }
}
