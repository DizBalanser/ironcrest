<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id, 'name' => $this->name, 'motto' => $this->motto,
            'emblem' => $this->emblem, 'is_recruiting' => $this->is_recruiting,
            'commander' => $this->whenLoaded('commander', fn() => ['id' => $this->commander->id, 'name' => $this->commander->name]),
            'members_count' => $this->whenCounted('members'),
            'members' => $this->whenLoaded('members', fn() => $this->members->map(fn($m) => ['id' => $m->id, 'name' => $m->name, 'joined_at' => $m->pivot->joined_at])),
            'created_at' => $this->created_at->toISOString(),
        ];
    }
}
