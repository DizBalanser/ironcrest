<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Order extends Model
{
    protected $fillable = ['commander_id', 'name', 'motto', 'emblem', 'is_recruiting'];
    protected function casts(): array { return ['is_recruiting' => 'boolean']; }

    public function commander(): BelongsTo { return $this->belongsTo(User::class, 'commander_id'); }
    public function members(): BelongsToMany { return $this->belongsToMany(User::class, 'order_members')->withPivot('joined_at'); }
}
