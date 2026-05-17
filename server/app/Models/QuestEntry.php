<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QuestEntry extends Model
{
    protected $fillable = ['user_id', 'quest_id', 'status', 'party_role', 'completed_at'];
    protected function casts(): array { return ['completed_at' => 'datetime']; }

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function quest(): BelongsTo { return $this->belongsTo(Quest::class); }
}
