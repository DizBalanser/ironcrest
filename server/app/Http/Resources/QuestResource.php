<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class QuestResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'commander_id' => $this->commander_id,
            'commander' => $this->whenLoaded('commander', fn() => ['id' => $this->commander->id, 'name' => $this->commander->name]),
            'title' => $this->title,
            'description' => $this->description,
            'type' => $this->type,
            'difficulty' => $this->difficulty,
            'min_rank' => $this->min_rank,
            'max_party' => $this->max_party,
            'reward_gold' => $this->reward_gold,
            'reward_xp' => $this->reward_xp,
            'is_active' => $this->is_active,
            'starts_at' => $this->starts_at?->toISOString(),
            'entries_count' => $this->whenCounted('entries'),
            'created_at' => $this->created_at->toISOString(),
        ];
    }
}
