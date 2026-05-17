<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Loadout extends Model
{
    protected $fillable = ['user_id', 'title', 'description', 'total_atk', 'total_def', 'total_weight'];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function equipment(): BelongsToMany { return $this->belongsToMany(Equipment::class, 'loadout_items')->withPivot('slot', 'order_index'); }
}
