import api from './axios';
import type { User, Quest, Equipment, EquipmentCategory, Order, QuestEntry, Loadout, JournalEntry } from '../types';

// ── Auth ──
export const authApi = {
  register: (data: { name: string; email: string; password: string; password_confirmation: string }) =>
    api.post<{ user: User; token: string }>('/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<{ user: User; token: string }>('/login', data),
  logout: () => api.post('/logout'),
  me: () => api.get<User>('/me'),
  updateProfile: (data: Partial<User>) => api.put<User>('/profile', data),
  updatePassword: (data: { current_password: string; password: string; password_confirmation: string }) =>
    api.put('/profile/password', data),
  knightProfile: () => api.get('/knight-profile'),
  updateKnightProfile: (data: { display_name?: string; bio?: string }) => api.put('/knight-profile', data),
};

// ── Public ──
export const publicApi = {
  getQuests: (params?: Record<string, string>) => api.get<{ data: Quest[] }>('/quests', { params }),
  getQuest: (id: number) => api.get<{ data: Quest }>(`/quests/${id}`),
  getEquipment: (params?: Record<string, string>) => api.get<{ data: Equipment[] }>('/equipment', { params }),
  getEquipmentItem: (id: number) => api.get<{ data: Equipment }>(`/equipment/${id}`),
  getCategories: () => api.get<EquipmentCategory[]>('/equipment-categories'),
  getOrders: () => api.get<{ data: Order[] }>('/orders'),
  getOrder: (id: number) => api.get<{ data: Order }>(`/orders/${id}`),
};

// ── Orders (auth) ──
export const orderApi = {
  join: (id: number) => api.post(`/orders/${id}/join`),
  leave: (id: number) => api.delete(`/orders/${id}/leave`),
};

// ── Quest Entries ──
export const questEntryApi = {
  list: () => api.get<{ data: QuestEntry[] }>('/quest-entries'),
  create: (data: { quest_id: number; party_role?: string }) => api.post<{ data: QuestEntry }>('/quest-entries', data),
  get: (id: number) => api.get<{ data: QuestEntry }>(`/quest-entries/${id}`),
  update: (id: number, data: Partial<QuestEntry>) => api.patch<{ data: QuestEntry }>(`/quest-entries/${id}`, data),
  remove: (id: number) => api.delete(`/quest-entries/${id}`),
};

// ── Loadouts ──
export const loadoutApi = {
  list: () => api.get<{ data: Loadout[] }>('/loadouts'),
  create: (data: { title: string; description?: string }) => api.post<{ data: Loadout }>('/loadouts', data),
  get: (id: number) => api.get<{ data: Loadout }>(`/loadouts/${id}`),
  update: (id: number, data: Partial<Loadout>) => api.patch<{ data: Loadout }>(`/loadouts/${id}`, data),
  replaceItems: (id: number, items: any[]) => api.put<{ data: Loadout }>(`/loadouts/${id}/items`, { items }),
  remove: (id: number) => api.delete(`/loadouts/${id}`),
};

// ── Journal ──
export const journalApi = {
  list: () => api.get<{ data: JournalEntry[] }>('/journal'),
  create: (data: any) => api.post<{ data: JournalEntry }>('/journal', data),
  get: (id: number) => api.get<{ data: JournalEntry }>(`/journal/${id}`),
  update: (id: number, data: any) => api.patch<{ data: JournalEntry }>(`/journal/${id}`, data),
  remove: (id: number) => api.delete(`/journal/${id}`),
};

// ── Commander ──
export const commanderApi = {
  myOrder: () => api.get<{ data: Order }>('/commander/order'),
  createOrder: (data: { name: string; motto?: string }) => api.post<{ data: Order }>('/commander/order', data),
  updateOrder: (data: any) => api.patch('/commander/order', data),
  roster: () => api.get('/commander/order/roster'),
  myQuests: () => api.get<{ data: Quest[] }>('/commander/quests'),
  storeQuest: (data: any) => api.post<{ data: Quest }>('/commander/quests', data),
  updateQuest: (id: number, data: any) => api.patch(`/commander/quests/${id}`, data),
  deleteQuest: (id: number) => api.delete(`/commander/quests/${id}`),
  approve: (entryId: number) => api.post(`/commander/approve/${entryId}`),
};

// ── Admin ──
export const adminApi = {
  getUsers: () => api.get<User[]>('/admin/users'),
  updateUser: (id: number, data: { role?: string; is_active?: boolean }) => api.patch(`/admin/users/${id}`, data),
  deleteUser: (id: number) => api.delete(`/admin/users/${id}`),
  createEquipment: (data: any) => api.post('/admin/equipment', data),
  updateEquipment: (id: number, data: any) => api.patch(`/admin/equipment/${id}`, data),
  deleteEquipment: (id: number) => api.delete(`/admin/equipment/${id}`),
  getReports: () => api.get('/admin/reports'),
};
