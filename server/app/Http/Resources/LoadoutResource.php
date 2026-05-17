<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LoadoutResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id, 'user_id' => $this->user_id,
            'title' => $this->title, 'description' => $this->description,
            'total_atk' => $this->total_atk, 'total_def' => $this->total_def, 'total_weight' => $this->total_weight,
            'equipment' => $this->whenLoaded('equipment', fn() => $this->equipment->map(fn($e) => [
                'id' => $e->id, 'name' => $e->name, 'slot' => $e->pivot->slot,
                'order_index' => $e->pivot->order_index, 'tier' => $e->tier,
                'atk_bonus' => $e->atk_bonus, 'def_bonus' => $e->def_bonus,
                'agi_bonus' => $e->agi_bonus, 'hp_bonus' => $e->hp_bonus, 'weight' => $e->weight,
                'category' => $e->category?->name,
            ])),
            'created_at' => $this->created_at->toISOString(),
        ];
    }
}
