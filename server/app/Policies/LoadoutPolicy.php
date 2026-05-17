<?php
namespace App\Policies;
use App\Models\Loadout;
use App\Models\User;

class LoadoutPolicy
{
    public function before(User $user, string $ability): ?bool { return $user->isAdmin() ? true : null; }
    public function view(User $user, Loadout $loadout): bool { return $user->id === $loadout->user_id; }
    public function update(User $user, Loadout $loadout): bool { return $user->id === $loadout->user_id; }
    public function delete(User $user, Loadout $loadout): bool { return $user->id === $loadout->user_id; }
}
