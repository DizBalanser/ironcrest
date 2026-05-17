<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class JournalEntryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id, 'user_id' => $this->user_id,
            'quest_id' => $this->quest_id,
            'quest' => $this->whenLoaded('quest', fn() => ['id' => $this->quest->id, 'title' => $this->quest->title]),
            'entry_date' => $this->entry_date->toDateString(),
            'title' => $this->title, 'mood' => $this->mood,
            'notes' => $this->notes, 'is_private' => $this->is_private,
            'created_at' => $this->created_at->toISOString(),
        ];
    }
}
