<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Quest extends Model
{
    protected $fillable = ['commander_id', 'title', 'description', 'type', 'difficulty', 'min_rank', 'max_party', 'reward_gold', 'reward_xp', 'is_active', 'starts_at'];
    protected function casts(): array { return ['is_active' => 'boolean', 'starts_at' => 'datetime']; }

    public function commander(): BelongsTo { return $this->belongsTo(User::class, 'commander_id'); }
    public function entries(): HasMany { return $this->hasMany(QuestEntry::class); }
}
