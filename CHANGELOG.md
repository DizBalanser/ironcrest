# IronCrest — Development Changelog

**Author:** Zhamurzaev Sanatbek (QM3W98)  
**Last Updated:** 2026-05-17

---

## Session 2 (2026-05-17) — E2E Verification, Bug Fixes, Documentation & Deployment

### ✅ Completed

#### Bug Fixes

| Issue | Fix |
|-------|-----|
| **Login `Auth::attempt()` starting session** | Replaced with `Auth::validate()` + manual `setUserResolver()` for stateless Bearer token auth |
| **Logout route using `auth` middleware** | Changed to `auth:sanctum` so Bearer token resolves correctly |
| **Admin equipment validation rejecting negative stats** | Removed `min:0` from `agi_bonus`, `atk_bonus`, `def_bonus`, `hp_bonus` — heavy armor can have negative agility |
| **PHP serving wrong project (PetalCrown)** | Killed stale PHP processes, restarted from correct working directory |

#### E2E Verification (all 21 tests pass)

| # | Test | Status |
|---|------|--------|
| 1 | Home page loads | ✅ Hero, stats cards (8 quests, 2 orders, 4 tiers) |
| 2 | Quests page with filters | ✅ 8 quest cards, difficulty/type dropdowns work |
| 3 | Armory page with filters | ✅ 15 equipment cards, slot/tier dropdowns work |
| 4 | Orders page | ✅ 2 orders with member counts |
| 5 | Login as `sir.marcus@example.com` | ✅ Bearer token returned, dashboard redirect |
| 6 | Dashboard | ✅ Stats bars, rank badge (KNIGHT), XP 450, Gold 320 |
| 7 | Profile page | ✅ Edit form with display name, bio |
| 8 | My Quests | ✅ Active/completed tabs, cancel works |
| 9 | Register for Quest (stepper) | ✅ Multi-step form with conditional steps |
| 10 | Loadouts list | ✅ "PvP Tank Build" with ATK 25, DEF 37 |
| 11 | Loadout Builder | ✅ Two-pane UI, click-to-equip, live stats, save |
| 12 | Journal | ✅ CRUD with mood selector, quest linking |
| 13 | Commander panel (Aldric) | ✅ Order info, roster, posted quests, delete |
| 14 | Admin Users (Warden) | ✅ User table, role dropdown, active toggle |
| 15 | Admin Equipment | ✅ 15 items table, add/delete equipment |
| 16 | Admin Reports | ✅ Stat cards with counts |
| 17 | Logout | ✅ Token revoked, redirect to home |
| 18 | Role-based nav | ✅ Commander/Admin links only for correct roles |

#### Documentation Created

| File | Description |
|------|-------------|
| `README.md` | Video link, statement, prerequisites, run instructions, demo accounts, requirements checklist |
| `VIDEO_RECORDING_GUIDE.md` | 13-scene recording script (~9.5 min) |
| `.gitignore` | Excludes vendor/, node_modules/, .env, IDE files |
| `.env.example` | Updated with IronCrest config (APP_NAME, APP_URL, FRONTEND_URL) |

#### Deployment

- Initialized git repository
- Pushed to https://github.com/DizBalanser/ironcrest.git (branch: `main`)

---

## Session 1 (2026-05-17) — Full Backend + Client Scaffolding

### ✅ Completed

#### Server (Laravel 11 + Sanctum)

| Component | Status | Details |
|-----------|--------|---------|
| **Laravel project** | ✅ Done | `composer create-project laravel/laravel server` |
| **Breeze API + Sanctum** | ✅ Done | `php artisan breeze:install api` — Sanctum v4.3.2 |
| **Stateless Bearer auth** | ✅ Done | Removed `EnsureFrontendRequestsAreStateful` from `bootstrap/app.php` |
| **Base Controller** | ✅ Done | Added `AuthorizesRequests` trait (required in Laravel 11) |
| **EnsureRole middleware** | ✅ Done | `app/Http/Middleware/EnsureRole.php` — registered as `role` alias |
| **App key** | ✅ Done | `php artisan key:generate` |
| **.env config** | ✅ Done | `APP_NAME=IronCrest`, `FRONTEND_URL=http://localhost:5173`, `DB_CONNECTION=sqlite` |
| **CORS** | ✅ Done | `allowed_origins: ['*']`, `supports_credentials: false` |

#### Migrations (12 total — all run successfully)

| # | Migration | Table |
|---|-----------|-------|
| 1 | `0001_01_01_000000` | `users` (default Laravel) |
| 2 | `0001_01_01_000001` | `cache` |
| 3 | `0001_01_01_000002` | `jobs` |
| 4 | `2026_05_17_100001` | `users` — adds `role`, `avatar`, `is_active` columns |
| 5 | `2026_05_17_100002` | `knight_profiles` — stats, rank, xp, gold, bio |
| 6 | `2026_05_17_100003` | `orders` + `order_members` pivot |
| 7 | `2026_05_17_100004` | `equipment_categories` + `equipment` |
| 8 | `2026_05_17_100005` | `quests` — type, difficulty, min_rank, rewards |
| 9 | `2026_05_17_100006` | `quest_entries` — status tracking |
| 10 | `2026_05_17_100007` | `loadouts` + `loadout_items` pivot (**OWNER-SCOPED**) |
| 11 | `2026_05_17_100008` | `journal_entries` — mood, quest link |
| 12 | `2026_05_17_113659` | `personal_access_tokens` (Sanctum) |

#### Eloquent Models (9)

| Model | File | Key Relationships |
|-------|------|-------------------|
| `User` | `app/Models/User.php` | HasApiTokens, hasOne(KnightProfile), hasMany(Loadout, QuestEntry, JournalEntry, Order), belongsToMany(Order via order_members) |
| `KnightProfile` | `app/Models/KnightProfile.php` | belongsTo(User) |
| `Order` | `app/Models/Order.php` | belongsTo(User, 'commander_id'), belongsToMany(User) |
| `EquipmentCategory` | `app/Models/EquipmentCategory.php` | hasMany(Equipment) |
| `Equipment` | `app/Models/Equipment.php` | `$table = 'equipment'`, belongsTo(Category), belongsToMany(Loadout) |
| `Quest` | `app/Models/Quest.php` | belongsTo(User, 'commander_id'), hasMany(QuestEntry) |
| `QuestEntry` | `app/Models/QuestEntry.php` | belongsTo(User), belongsTo(Quest) |
| `Loadout` | `app/Models/Loadout.php` | belongsTo(User), belongsToMany(Equipment via loadout_items) |
| `JournalEntry` | `app/Models/JournalEntry.php` | belongsTo(User), belongsTo(Quest) |

#### Policies (3)

| Policy | Model | Owner Field |
|--------|-------|-------------|
| `LoadoutPolicy` | Loadout | `user_id` — admin override via `before()` |
| `QuestEntryPolicy` | QuestEntry | `user_id` |
| `JournalEntryPolicy` | JournalEntry | `user_id` |

#### Controllers (11)

| Controller | Endpoints | Auth |
|-----------|-----------|------|
| `Auth\RegisteredUserController` | `POST /register` → returns Bearer token + auto-creates KnightProfile | Public |
| `Auth\AuthenticatedSessionController` | `POST /login` → returns Bearer token, `POST /logout` → revokes token | Public/Auth |
| `ProfileController` | `GET /me`, `PUT /profile`, `PUT /profile/password`, `GET+PUT /knight-profile` | Auth |
| `QuestController` | `GET /quests` (filterable), `GET /quests/{id}` | Public |
| `EquipmentController` | `GET /equipment` (filterable), `GET /equipment/{id}`, `GET /equipment-categories` | Public |
| `OrderController` | `GET /orders`, `GET /orders/{id}`, `POST /orders/{id}/join`, `DELETE /orders/{id}/leave` | Public+Auth |
| `QuestEntryController` | Full CRUD `/quest-entries` | Auth (owner) |
| `LoadoutController` | Full CRUD `/loadouts` + `PUT /loadouts/{id}/items` (DnD save) | Auth (owner) |
| `JournalEntryController` | Full CRUD `/journal` | Auth (owner) |
| `CommanderController` | Order mgmt, quest posting, roster, approve completions — `/commander/*` | Auth (commander) |
| `AdminController` | User mgmt, equipment CRUD, reports — `/admin/*` | Auth (admin) |

#### API Resources (6)

`QuestResource`, `EquipmentResource`, `OrderResource`, `QuestEntryResource`, `LoadoutResource`, `JournalEntryResource`

#### Routes (`routes/api.php`)

- Public: `/quests`, `/equipment`, `/equipment-categories`, `/orders`
- Auth: `/me`, `/profile`, `/knight-profile`, `/quest-entries`, `/loadouts`, `/journal`, `/orders/{id}/join|leave`
- Commander: `middleware('role:commander,admin')` → `/commander/order`, `/commander/quests`, `/commander/approve/{entry}`
- Admin: `middleware('role:admin')` → `/admin/users`, `/admin/equipment`, `/admin/reports`

#### Database Seeder (`DatabaseSeeder.php`)

| Data | Count |
|------|-------|
| Users | 5 (admin: `warden@ironcrest.com`, knights: `sir.marcus@example.com`, `lady.elena@example.com`, commanders: `commander.aldric@ironcrest.com`, `captain.freya@ironcrest.com`) |
| Knight Profiles | 4 (varied ranks: squire→champion, varied stats) |
| Orders | 2 ("Iron Wolves" by Aldric, "Silver Ravens" by Freya) with members |
| Equipment Categories | 3 (Weapon, Armour, Accessory) |
| Equipment | 15 items across all 6 slots and 4 tiers |
| Quests | 8 quests (varied difficulty/type) |
| Quest Entries | 3 (Marcus: 1 completed, 1 registered; Elena: 1 active) |
| Loadouts | 1 ("PvP Tank Build" for Marcus with 6 equipped items) |
| Journal Entries | 3 (Marcus: 2, Elena: 1 — varied moods) |

**All passwords:** `password`

---

#### Client (React 19 + TypeScript + Vite)

| Component | Status | Details |
|-----------|--------|---------|
| **Vite + React + TS** | ✅ Done | `npx create-vite@latest client --template react-ts` |
| **Dependencies** | ✅ Done | axios, @tanstack/react-query, react-router-dom, @dnd-kit/core+sortable+utilities, react-icons, tailwindcss, @tailwindcss/vite, daisyui |
| **Design System** | ✅ Done | `index.css` — Dark Steel + Royal Gold palette, Cinzel + Inter fonts, DaisyUI dark theme |
| **TypeScript types** | ✅ Done | `src/types/index.ts` — all interfaces |
| **Axios + interceptor** | ✅ Done | `src/api/axios.ts` — Bearer token, 401 redirect |
| **API wrappers** | ✅ Done | `src/api/endpoints.ts` — authApi, publicApi, orderApi, questEntryApi, loadoutApi, journalApi, commanderApi, adminApi |
| **AuthContext** | ✅ Done | `src/contexts/AuthContext.tsx` — login/register/logout, token persistence |
| **Route Guards** | ✅ Done | `src/components/layout/Guards.tsx` — RequireAuth + RequireRole |
| **Navbar** | ✅ Done | `src/components/layout/Navbar.tsx` — dark medieval nav, role-based links, mobile toggle |

#### Pages (17 total — all created)

| Page | File | Status | Key Feature |
|------|------|--------|-------------|
| Home | `Home.tsx` | ✅ Done | Hero, featured quests, orders leaderboard |
| Login | `Login.tsx` | ✅ Done | Dark form, demo accounts callout |
| Register | `Register.tsx` | ✅ Done | Registration form |
| Quests | `Quests.tsx` | ✅ Done | Quest board with difficulty/type filters |
| Armory | `Armory.tsx` | ✅ Done | Equipment catalog with slot/tier filters |
| Orders | `Orders.tsx` | ✅ Done | Orders leaderboard with join/leave |
| Dashboard | `Dashboard.tsx` | ✅ Done | Stats cards, stat bars, rank badge, quick actions |
| Profile | `Profile.tsx` | ✅ Done | Character sheet with edit form |
| MyQuests | `MyQuests.tsx` | ✅ Done | DaisyUI tabs (active/completed), cancel button |
| **RegisterQuest** ⭐ | `RegisterQuest.tsx` | ✅ Done | **Multi-level dynamic stepper** — conditional steps based on quest type and knight rank |
| Loadouts | `Loadouts.tsx` | ✅ Done | Loadout list with create/delete |
| **LoadoutBuilder** ⭐ | `LoadoutBuilder.tsx` | ✅ Done | **Two-pane builder** — armory library + 6 slot zones + live stat calculation + combat readiness |
| Journal | `Journal.tsx` | ✅ Done | CRUD with mood selector and quest linking |
| CommanderOrder | `CommanderOrder.tsx` | ✅ Done | Order info, roster table, quest posting form |
| AdminUsers | `AdminUsers.tsx` | ✅ Done | DaisyUI table with role dropdown, active toggle |
| AdminEquipment | `AdminEquipment.tsx` | ✅ Done | Equipment CRUD table with stat editor |
| AdminReports | `AdminReports.tsx` | ✅ Done | Stat cards dashboard |

#### App & Routing (`App.tsx`)

- Public routes: `/`, `/login`, `/register`, `/quests`, `/armory`, `/orders`
- Auth routes: `/dashboard`, `/profile`, `/my-quests`, `/register-quest/:id`, `/loadouts`, `/loadouts/:id`, `/journal`
- Commander routes: `/commander/order`
- Admin routes: `/admin/users`, `/admin/equipment`, `/admin/reports`

---

### ⚠️ Known Issues / Not Yet Verified

1. **Browser testing was interrupted** — The app was started and the login page loaded, but the full end-to-end testing flow (login → dashboard → loadout builder → quest registration) was not completed.
2. **Port conflict** — Client runs on port **5174** if 5173 is occupied (by PetalCrown). The `vite.config.ts` specifies port 5173 but auto-increments.
3. **CORS** — Set to `allowed_origins: ['*']` for development. For production, restrict to specific frontend URL.

---

### 📁 Project Structure

```
ironcrest/
├── IronCrest_Phase1_FullStack_Documentation.md   # Phase 1 spec (unchanged)
├── IronCrest_Phase1_FullStack_Documentation.pdf
├── CHANGELOG.md                                   # ← This file
├── IMPLEMENTATION_PLAN.md                          # Remaining tasks
├── mockups/                                        # Phase 1 HTML mockups + screenshots
├── server/                                         # Laravel 11 REST API
│   ├── app/Http/Controllers/                      # 11 controllers
│   │   ├── Auth/                                  # Login + Register (token-based)
│   │   ├── AdminController.php
│   │   ├── CommanderController.php
│   │   ├── Controller.php                         # +AuthorizesRequests
│   │   ├── EquipmentController.php
│   │   ├── JournalEntryController.php
│   │   ├── LoadoutController.php                  # replaceItems() for DnD
│   │   ├── OrderController.php
│   │   ├── ProfileController.php
│   │   └── QuestEntryController.php
│   ├── app/Http/Middleware/EnsureRole.php
│   ├── app/Http/Resources/                        # 6 API resources
│   ├── app/Models/                                # 9 Eloquent models
│   ├── app/Policies/                              # 3 policies
│   ├── bootstrap/app.php                          # Middleware aliases
│   ├── config/cors.php                            # CORS config
│   ├── database/migrations/                       # 12 migrations
│   ├── database/seeders/DatabaseSeeder.php        # Rich seed data
│   ├── routes/api.php                             # All API routes
│   ├── routes/auth.php                            # Auth routes (Breeze)
│   └── .env                                       # SQLite, port 5173
└── client/                                         # React 19 + TypeScript SPA
    ├── src/
    │   ├── api/axios.ts                           # Bearer token interceptor
    │   ├── api/endpoints.ts                       # All API wrappers
    │   ├── contexts/AuthContext.tsx                # Auth state
    │   ├── components/layout/Navbar.tsx            # Dark medieval nav
    │   ├── components/layout/Guards.tsx            # Route guards
    │   ├── pages/                                 # 17 pages
    │   │   ├── LoadoutBuilder.tsx ⭐              # DnD equipment builder
    │   │   ├── RegisterQuest.tsx ⭐               # Multi-level stepper
    │   │   └── ... (15 more pages)
    │   ├── types/index.ts                         # TypeScript interfaces
    │   ├── App.tsx                                # Routes + providers
    │   ├── main.tsx                               # Entry point
    │   └── index.css                              # Design system
    ├── index.html                                 # Title + meta
    └── vite.config.ts                             # Tailwind plugin
```
