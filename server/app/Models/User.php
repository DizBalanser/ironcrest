<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = ['name', 'email', 'password', 'role', 'avatar', 'is_active'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
        ];
    }

    public function isAdmin(): bool { return $this->role === 'admin'; }
    public function isCommander(): bool { return $this->role === 'commander'; }

    public function knightProfile(): HasOne { return $this->hasOne(KnightProfile::class); }
    public function loadouts(): HasMany { return $this->hasMany(Loadout::class); }
    public function questEntries(): HasMany { return $this->hasMany(QuestEntry::class); }
    public function journalEntries(): HasMany { return $this->hasMany(JournalEntry::class); }
    public function commandedOrders(): HasMany { return $this->hasMany(Order::class, 'commander_id'); }
    public function commandedQuests(): HasMany { return $this->hasMany(Quest::class, 'commander_id'); }
    public function orders(): BelongsToMany { return $this->belongsToMany(Order::class, 'order_members')->withPivot('joined_at'); }
}
