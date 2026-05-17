<?php

namespace Database\Seeders;

use App\Models\Equipment;
use App\Models\EquipmentCategory;
use App\Models\JournalEntry;
use App\Models\KnightProfile;
use App\Models\Loadout;
use App\Models\Order;
use App\Models\Quest;
use App\Models\QuestEntry;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Users ──
        $admin = User::create(['name' => 'Warden', 'email' => 'warden@ironcrest.com', 'password' => Hash::make('password'), 'role' => 'admin']);
        $marcus = User::create(['name' => 'Sir Marcus', 'email' => 'sir.marcus@example.com', 'password' => Hash::make('password'), 'role' => 'knight']);
        $elena = User::create(['name' => 'Lady Elena', 'email' => 'lady.elena@example.com', 'password' => Hash::make('password'), 'role' => 'knight']);
        $aldric = User::create(['name' => 'Commander Aldric', 'email' => 'commander.aldric@ironcrest.com', 'password' => Hash::make('password'), 'role' => 'commander']);
        $freya = User::create(['name' => 'Captain Freya', 'email' => 'captain.freya@ironcrest.com', 'password' => Hash::make('password'), 'role' => 'commander']);

        // ── Knight Profiles ──
        KnightProfile::create(['user_id' => $marcus->id, 'display_name' => 'Marcus the Bold', 'rank' => 'knight', 'base_atk' => 15, 'base_def' => 12, 'base_agi' => 11, 'base_hp' => 120, 'xp' => 450, 'gold' => 320, 'bio' => 'A seasoned knight who has slain many beasts.']);
        KnightProfile::create(['user_id' => $elena->id, 'display_name' => 'Elena Swiftblade', 'rank' => 'elite', 'base_atk' => 18, 'base_def' => 10, 'base_agi' => 16, 'base_hp' => 100, 'xp' => 880, 'gold' => 550, 'bio' => 'Swift as wind, deadly as a viper.']);
        KnightProfile::create(['user_id' => $aldric->id, 'display_name' => 'Aldric Ironhand', 'rank' => 'champion', 'base_atk' => 20, 'base_def' => 18, 'base_agi' => 8, 'base_hp' => 150, 'xp' => 2400, 'gold' => 1200, 'bio' => 'Leader of the Iron Wolves.']);
        KnightProfile::create(['user_id' => $freya->id, 'display_name' => 'Freya Stormborn', 'rank' => 'champion', 'base_atk' => 16, 'base_def' => 14, 'base_agi' => 14, 'base_hp' => 130, 'xp' => 1900, 'gold' => 980, 'bio' => 'Captain of the Silver Ravens.']);

        // ── Orders ──
        $wolves = Order::create(['commander_id' => $aldric->id, 'name' => 'Iron Wolves', 'motto' => 'Strength in Unity, Steel in Resolve', 'is_recruiting' => true]);
        $ravens = Order::create(['commander_id' => $freya->id, 'name' => 'Silver Ravens', 'motto' => 'Fly Swift, Strike True', 'is_recruiting' => true]);
        $wolves->members()->attach([$aldric->id, $marcus->id], ['joined_at' => now()]);
        $ravens->members()->attach([$freya->id, $elena->id], ['joined_at' => now()]);

        // ── Equipment Categories ──
        $catWeapon = EquipmentCategory::create(['name' => 'Weapon']);
        $catArmour = EquipmentCategory::create(['name' => 'Armour']);
        $catAccessory = EquipmentCategory::create(['name' => 'Accessory']);

        // ── Equipment ──
        $ironHelm = Equipment::create(['category_id' => $catArmour->id, 'name' => 'Iron Helm', 'slot' => 'helmet', 'tier' => 'common', 'atk_bonus' => 0, 'def_bonus' => 5, 'agi_bonus' => 0, 'hp_bonus' => 10, 'weight' => 3, 'description' => 'A sturdy iron helmet.']);
        $steelPlate = Equipment::create(['category_id' => $catArmour->id, 'name' => 'Steel Breastplate', 'slot' => 'chest', 'tier' => 'uncommon', 'atk_bonus' => 0, 'def_bonus' => 12, 'agi_bonus' => -2, 'hp_bonus' => 25, 'weight' => 8, 'description' => 'Heavy steel chest armor.']);
        $chainLegs = Equipment::create(['category_id' => $catArmour->id, 'name' => 'Chainmail Leggings', 'slot' => 'legs', 'tier' => 'common', 'atk_bonus' => 0, 'def_bonus' => 7, 'agi_bonus' => -1, 'hp_bonus' => 15, 'weight' => 5, 'description' => 'Chainmail leg protection.']);
        $excalibur = Equipment::create(['category_id' => $catWeapon->id, 'name' => 'Excalibur', 'slot' => 'weapon', 'tier' => 'legendary', 'atk_bonus' => 25, 'def_bonus' => 5, 'agi_bonus' => 3, 'hp_bonus' => 0, 'weight' => 6, 'description' => 'The legendary sword of kings.']);
        Equipment::create(['category_id' => $catWeapon->id, 'name' => 'Iron Broadsword', 'slot' => 'weapon', 'tier' => 'common', 'atk_bonus' => 8, 'def_bonus' => 0, 'agi_bonus' => 0, 'hp_bonus' => 0, 'weight' => 4, 'description' => 'A reliable broadsword.']);
        Equipment::create(['category_id' => $catWeapon->id, 'name' => 'Shadow Dagger', 'slot' => 'weapon', 'tier' => 'rare', 'atk_bonus' => 14, 'def_bonus' => 0, 'agi_bonus' => 8, 'hp_bonus' => 0, 'weight' => 2, 'description' => 'A dagger forged in darkness.']);
        $towerShield = Equipment::create(['category_id' => $catArmour->id, 'name' => 'Tower Shield', 'slot' => 'shield', 'tier' => 'uncommon', 'atk_bonus' => 0, 'def_bonus' => 15, 'agi_bonus' => -3, 'hp_bonus' => 20, 'weight' => 10, 'description' => 'Massive tower shield.']);
        Equipment::create(['category_id' => $catArmour->id, 'name' => 'Buckler', 'slot' => 'shield', 'tier' => 'common', 'atk_bonus' => 0, 'def_bonus' => 5, 'agi_bonus' => 1, 'hp_bonus' => 5, 'weight' => 2, 'description' => 'A light round shield.']);
        $valorRing = Equipment::create(['category_id' => $catAccessory->id, 'name' => 'Ring of Valor', 'slot' => 'accessory', 'tier' => 'rare', 'atk_bonus' => 5, 'def_bonus' => 5, 'agi_bonus' => 5, 'hp_bonus' => 15, 'weight' => 1, 'description' => 'A ring imbued with courage.']);
        Equipment::create(['category_id' => $catAccessory->id, 'name' => 'Amulet of Fortitude', 'slot' => 'accessory', 'tier' => 'uncommon', 'atk_bonus' => 0, 'def_bonus' => 3, 'agi_bonus' => 0, 'hp_bonus' => 30, 'weight' => 1, 'description' => 'Grants the wearer endurance.']);
        Equipment::create(['category_id' => $catArmour->id, 'name' => 'Dragon Scale Helm', 'slot' => 'helmet', 'tier' => 'legendary', 'atk_bonus' => 3, 'def_bonus' => 18, 'agi_bonus' => 0, 'hp_bonus' => 25, 'weight' => 5, 'description' => 'Crafted from a dragon skull.']);
        Equipment::create(['category_id' => $catArmour->id, 'name' => 'Leather Vest', 'slot' => 'chest', 'tier' => 'common', 'atk_bonus' => 0, 'def_bonus' => 4, 'agi_bonus' => 2, 'hp_bonus' => 5, 'weight' => 3, 'description' => 'Light leather armor.']);
        Equipment::create(['category_id' => $catArmour->id, 'name' => 'Mithril Greaves', 'slot' => 'legs', 'tier' => 'rare', 'atk_bonus' => 0, 'def_bonus' => 10, 'agi_bonus' => 4, 'hp_bonus' => 20, 'weight' => 3, 'description' => 'Elven-forged leg protection.']);
        Equipment::create(['category_id' => $catWeapon->id, 'name' => 'War Hammer', 'slot' => 'weapon', 'tier' => 'uncommon', 'atk_bonus' => 12, 'def_bonus' => 2, 'agi_bonus' => -2, 'hp_bonus' => 0, 'weight' => 7, 'description' => 'Heavy two-handed hammer.']);
        Equipment::create(['category_id' => $catAccessory->id, 'name' => 'Cloak of Shadows', 'slot' => 'accessory', 'tier' => 'legendary', 'atk_bonus' => 0, 'def_bonus' => 2, 'agi_bonus' => 15, 'hp_bonus' => 0, 'weight' => 1, 'description' => 'Makes the wearer nearly invisible.']);

        // ── Quests ──
        $q1 = Quest::create(['commander_id' => $aldric->id, 'title' => "Dragon's Lair", 'description' => 'Venture into the volcanic caverns and slay the ancient dragon Pyrothrax.', 'type' => 'solo', 'difficulty' => 'elite', 'min_rank' => 'elite', 'max_party' => 1, 'reward_gold' => 500, 'reward_xp' => 300, 'is_active' => true]);
        $q2 = Quest::create(['commander_id' => $aldric->id, 'title' => 'Bandit Patrol', 'description' => 'Clear the northern trade roads of bandit ambushes.', 'type' => 'party', 'difficulty' => 'easy', 'min_rank' => 'squire', 'max_party' => 4, 'reward_gold' => 100, 'reward_xp' => 50, 'is_active' => true]);
        $q3 = Quest::create(['commander_id' => $freya->id, 'title' => 'Siege of Blackfort', 'description' => 'Lay siege to the enemy stronghold and reclaim it for the realm.', 'type' => 'party', 'difficulty' => 'hard', 'min_rank' => 'knight', 'max_party' => 6, 'reward_gold' => 350, 'reward_xp' => 200, 'is_active' => true]);
        Quest::create(['commander_id' => $freya->id, 'title' => 'The Cursed Forest', 'description' => 'Investigate dark magic spreading through Eldergrove.', 'type' => 'solo', 'difficulty' => 'medium', 'min_rank' => 'squire', 'max_party' => 1, 'reward_gold' => 200, 'reward_xp' => 120, 'is_active' => true]);
        Quest::create(['title' => 'Arena Champion', 'description' => 'Prove your worth in the Grand Arena tournament.', 'type' => 'solo', 'difficulty' => 'hard', 'min_rank' => 'knight', 'max_party' => 1, 'reward_gold' => 400, 'reward_xp' => 250, 'is_active' => true]);
        Quest::create(['title' => 'Escort the Merchant', 'description' => 'Safely escort a merchant caravan through goblin territory.', 'type' => 'party', 'difficulty' => 'easy', 'min_rank' => 'squire', 'max_party' => 3, 'reward_gold' => 80, 'reward_xp' => 40, 'is_active' => true]);
        Quest::create(['title' => 'The Lost Relic', 'description' => 'Retrieve a sacred relic from the Tomb of Kings.', 'type' => 'solo', 'difficulty' => 'medium', 'min_rank' => 'knight', 'max_party' => 1, 'reward_gold' => 250, 'reward_xp' => 150, 'is_active' => true]);
        Quest::create(['title' => 'Night Watch', 'description' => 'Guard the castle walls through the long night.', 'type' => 'party', 'difficulty' => 'easy', 'min_rank' => 'squire', 'max_party' => 4, 'reward_gold' => 60, 'reward_xp' => 30, 'is_active' => true]);

        // ── Quest Entries ──
        QuestEntry::create(['user_id' => $marcus->id, 'quest_id' => $q2->id, 'status' => 'completed', 'party_role' => 'tank', 'completed_at' => now()->subDays(5)]);
        QuestEntry::create(['user_id' => $marcus->id, 'quest_id' => $q3->id, 'status' => 'registered', 'party_role' => 'dps']);
        QuestEntry::create(['user_id' => $elena->id, 'quest_id' => $q1->id, 'status' => 'active']);

        // ── Loadouts ──
        $loadout = Loadout::create(['user_id' => $marcus->id, 'title' => 'PvP Tank Build', 'description' => 'Maximum defense loadout for siege battles', 'total_atk' => 25, 'total_def' => 37, 'total_weight' => 27]);
        $loadout->equipment()->attach([
            $ironHelm->id => ['slot' => 'helmet', 'order_index' => 0],
            $steelPlate->id => ['slot' => 'chest', 'order_index' => 1],
            $chainLegs->id => ['slot' => 'legs', 'order_index' => 2],
            $excalibur->id => ['slot' => 'weapon', 'order_index' => 3],
            $towerShield->id => ['slot' => 'shield', 'order_index' => 4],
            $valorRing->id => ['slot' => 'accessory', 'order_index' => 5],
        ]);

        // ── Journal Entries ──
        JournalEntry::create(['user_id' => $marcus->id, 'quest_id' => $q2->id, 'entry_date' => now()->subDays(5), 'title' => 'First Bandit Patrol', 'mood' => 'victorious', 'notes' => 'Cleared 3 bandit camps. The villagers were grateful.']);
        JournalEntry::create(['user_id' => $marcus->id, 'entry_date' => now()->subDays(2), 'title' => 'Preparing for Blackfort', 'mood' => 'brave', 'notes' => 'Sharpening my blade. The siege will be tough.']);
        JournalEntry::create(['user_id' => $elena->id, 'quest_id' => $q1->id, 'entry_date' => now()->subDays(1), 'title' => 'Entering the Lair', 'mood' => 'weary', 'notes' => 'The heat is unbearable. Dragon tracks everywhere.']);
    }
}
