<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EquipmentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id, 'category_id' => $this->category_id,
            'category' => $this->whenLoaded('category', fn() => ['id' => $this->category->id, 'name' => $this->category->name]),
            'name' => $this->name, 'slot' => $this->slot, 'tier' => $this->tier,
            'atk_bonus' => $this->atk_bonus, 'def_bonus' => $this->def_bonus,
            'agi_bonus' => $this->agi_bonus, 'hp_bonus' => $this->hp_bonus,
            'weight' => $this->weight, 'description' => $this->description, 'image' => $this->image,
        ];
    }
}
