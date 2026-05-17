<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class QuestEntryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id, 'user_id' => $this->user_id, 'quest_id' => $this->quest_id,
            'status' => $this->status, 'party_role' => $this->party_role,
            'completed_at' => $this->completed_at?->toISOString(),
            'quest' => $this->whenLoaded('quest'),
            'created_at' => $this->created_at->toISOString(),
        ];
    }
}
