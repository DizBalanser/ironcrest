export interface User {
  id: number; name: string; email: string; role: string;
  avatar: string | null; is_active: boolean;
  knight_profile?: KnightProfile;
}
export interface KnightProfile {
  id: number; user_id: number; display_name: string;
  rank: string; base_atk: number; base_def: number;
  base_agi: number; base_hp: number; xp: number; gold: number; bio: string | null;
}
export interface Quest {
  id: number; commander_id: number | null; title: string; description: string;
  type: string; difficulty: string; min_rank: string;
  max_party: number; reward_gold: number; reward_xp: number;
  is_active: boolean; starts_at: string | null;
  commander?: { id: number; name: string }; entries_count?: number;
  created_at: string;
}
export interface Equipment {
  id: number; category_id: number; name: string; slot: string; tier: string;
  atk_bonus: number; def_bonus: number; agi_bonus: number; hp_bonus: number;
  weight: number; description: string | null; image: string | null;
  category?: { id: number; name: string };
}
export interface EquipmentCategory { id: number; name: string; }
export interface Order {
  id: number; name: string; motto: string | null; emblem: string | null;
  is_recruiting: boolean; commander?: { id: number; name: string };
  members_count?: number; members?: { id: number; name: string; joined_at: string }[];
  created_at: string;
}
export interface QuestEntry {
  id: number; user_id: number; quest_id: number; status: string;
  party_role: string | null; completed_at: string | null;
  quest?: Quest; created_at: string;
}
export interface Loadout {
  id: number; user_id: number; title: string; description: string | null;
  total_atk: number; total_def: number; total_weight: number;
  equipment?: LoadoutEquipment[]; created_at: string;
}
export interface LoadoutEquipment {
  id: number; name: string; slot: string; order_index: number; tier: string;
  atk_bonus: number; def_bonus: number; agi_bonus: number; hp_bonus: number;
  weight: number; category?: string;
}
export interface JournalEntry {
  id: number; user_id: number; quest_id: number | null;
  entry_date: string; title: string; mood: string;
  notes: string | null; is_private: boolean;
  quest?: { id: number; title: string }; created_at: string;
}
