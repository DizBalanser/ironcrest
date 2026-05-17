<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class KnightProfile extends Model
{
    protected $fillable = ['user_id', 'display_name', 'rank', 'base_atk', 'base_def', 'base_agi', 'base_hp', 'xp', 'gold', 'bio'];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
}
