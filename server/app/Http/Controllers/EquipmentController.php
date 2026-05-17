<?php
namespace App\Http\Controllers;

use App\Http\Resources\EquipmentResource;
use App\Models\Equipment;
use App\Models\EquipmentCategory;
use Illuminate\Http\Request;

class EquipmentController extends Controller
{
    public function index(Request $request)
    {
        $q = Equipment::with('category');
        if ($request->has('category_id')) $q->where('category_id', $request->category_id);
        if ($request->has('slot')) $q->where('slot', $request->slot);
        if ($request->has('tier')) $q->where('tier', $request->tier);
        return EquipmentResource::collection($q->get());
    }

    public function show(Equipment $equipment)
    {
        $equipment->load('category');
        return new EquipmentResource($equipment);
    }

    public function categories()
    {
        return EquipmentCategory::all();
    }
}
