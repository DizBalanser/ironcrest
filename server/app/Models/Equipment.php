<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Equipment extends Model
{
    protected $table = 'equipment';
    protected $fillable = ['category_id', 'name', 'slot', 'tier', 'atk_bonus', 'def_bonus', 'agi_bonus', 'hp_bonus', 'weight', 'description', 'image'];

    public function category(): BelongsTo { return $this->belongsTo(EquipmentCategory::class, 'category_id'); }
    public function loadouts(): BelongsToMany { return $this->belongsToMany(Loadout::class, 'loadout_items')->withPivot('slot', 'order_index'); }
}
