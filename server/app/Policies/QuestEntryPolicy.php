<?php
namespace App\Policies;
use App\Models\QuestEntry;
use App\Models\User;

class QuestEntryPolicy
{
    public function before(User $user, string $ability): ?bool { return $user->isAdmin() ? true : null; }
    public function view(User $user, QuestEntry $entry): bool { return $user->id === $entry->user_id; }
    public function update(User $user, QuestEntry $entry): bool { return $user->id === $entry->user_id; }
    public function delete(User $user, QuestEntry $entry): bool { return $user->id === $entry->user_id; }
}
