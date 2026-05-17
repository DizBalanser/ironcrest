<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JournalEntry extends Model
{
    protected $fillable = ['user_id', 'quest_id', 'entry_date', 'title', 'mood', 'notes', 'is_private'];
    protected function casts(): array { return ['entry_date' => 'date', 'is_private' => 'boolean']; }

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function quest(): BelongsTo { return $this->belongsTo(Quest::class); }
}
