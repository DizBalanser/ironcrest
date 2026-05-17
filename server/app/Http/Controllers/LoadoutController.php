<?php
namespace App\Http\Controllers;

use App\Http\Resources\LoadoutResource;
use App\Models\Loadout;
use Illuminate\Http\Request;

class LoadoutController extends Controller
{
    public function index(Request $request)
    {
        return LoadoutResource::collection(Loadout::where('user_id', $request->user()->id)->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);
        $validated['user_id'] = $request->user()->id;
        $validated['total_atk'] = 0;
        $validated['total_def'] = 0;
        $validated['total_weight'] = 0;
        $loadout = Loadout::create($validated);
        return new LoadoutResource($loadout);
    }

    public function show(Loadout $loadout)
    {
        $this->authorize('view', $loadout);
        $loadout->load('equipment.category');
        return new LoadoutResource($loadout);
    }

    public function update(Request $request, Loadout $loadout)
    {
        $this->authorize('update', $loadout);
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
        ]);
        $loadout->update($validated);
        return new LoadoutResource($loadout);
    }

    /**
     * Replace all equipment items (drag-and-drop save).
     */
    public function replaceItems(Request $request, Loadout $loadout)
    {
        $this->authorize('update', $loadout);

        $validated = $request->validate([
            'items' => 'present|array',
            'items.*.equipment_id' => 'required|exists:equipment,id',
            'items.*.slot' => 'required|in:helmet,chest,legs,weapon,shield,accessory',
            'items.*.order_index' => 'required|integer|min:0',
        ]);

        $syncData = [];
        $totalAtk = 0; $totalDef = 0; $totalWeight = 0;

        foreach ($validated['items'] as $item) {
            $equip = \App\Models\Equipment::find($item['equipment_id']);
            $syncData[$item['equipment_id']] = [
                'slot' => $item['slot'],
                'order_index' => $item['order_index'],
            ];
            $totalAtk += $equip->atk_bonus;
            $totalDef += $equip->def_bonus;
            $totalWeight += $equip->weight;
        }

        $loadout->equipment()->sync($syncData);
        $loadout->update([
            'total_atk' => $totalAtk,
            'total_def' => $totalDef,
            'total_weight' => $totalWeight,
        ]);
        $loadout->load('equipment.category');
        return new LoadoutResource($loadout);
    }

    public function destroy(Loadout $loadout)
    {
        $this->authorize('delete', $loadout);
        $loadout->delete();
        return response()->noContent();
    }
}
