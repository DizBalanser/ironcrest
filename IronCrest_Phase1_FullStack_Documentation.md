# IronCrest — Phase 1 Full-Stack Project Documentation

**Assignment:** Full-stack home project — Phase 1  
**Document type:** Technical specification (Laravel REST API + React SPA)

---

## Author Information

| Field | Value |
| :--- | :--- |
| **Name** | Zhamurzaev Sanatbek |
| **Neptun code** | QM3W98 |
| **Date** | 6 May 2026 |

---

# 1. Project Overview

## 1.1 Topic

Knight order and character management (**IronCrest**).

## 1.2 Short Description

IronCrest is a web-based knight order management platform where users create and customise their own knight character, join orders (guilds), sign up for quests, and assemble equipment loadouts using a drag-and-drop builder. Guests browse the quest board and armory catalog; registered knights manage their profile, build loadouts with live stat calculation, and keep a battle journal. Commanders lead their own orders and post quests, while administrators govern the entire realm.

Phase 1 defines a **decoupled** implementation: a **Laravel 11 REST API** secured with **Laravel Sanctum** (Bearer tokens, Breeze API stack), backed by **SQLite**, and a **React** single-page application using **TanStack Query** for server state, **Tailwind CSS** and **DaisyUI** for the UI.

## 1.3 Domain-Specific Vocabulary

| Term | Definition |
| :--- | :--- |
| **Knight** | A registered user's in-game persona with stats (strength, defence, agility). |
| **Order** | A guild/faction that knights can join; led by a Commander. |
| **Quest** | A mission posted on the board with type, difficulty, reward, and party size. |
| **Quest Entry** | A knight's registration for a specific quest (status: registered / active / completed / failed). |
| **Equipment** | Weapons, armour, and accessories in the armory catalog. |
| **Loadout** | An ordered set of equipment assembled by a knight via drag-and-drop. |
| **Slot** | Equipment position: Helmet, Chest, Legs, Weapon, Shield, Accessory. |
| **Stats** | Calculated values (ATK, DEF, AGI, HP) derived from base knight stats + loadout bonuses. |
| **Battle Journal** | Knight's personal log of completed quests with notes and rating. |
| **Commander** | An elevated knight who leads an Order and can post quests. |
| **Rank** | Knight tier: Squire, Knight, Elite, Champion — unlocked by quest completions. |
| **Reward** | Gold and XP earned from completing a quest. |

---

# 2. Technology Stack

## 2.1 Server-Side

| Layer | Technology |
| :--- | :--- |
| Framework | Laravel 11 (PHP 8.3) — REST API only |
| Auth scaffolding | Laravel Breeze (API stack) |
| Token auth | Laravel Sanctum (SPA + Bearer tokens) |
| Authorization | Policies, Gates, role middleware |
| Database | SQLite (Eloquent ORM + migrations) |
| Validation | Form Requests |
| Resources | Eloquent API Resources (JSON shape) |
| File Storage | Laravel filesystem (local disk, public symlink) |
| Testing | PHPUnit Feature & HTTP tests |

## 2.2 Client-Side

| Layer | Technology |
| :--- | :--- |
| UI library | React 18 (Vite + TypeScript) |
| Server state | TanStack Query v5 (queries, mutations, cache) |
| Routing | React Router v6 |
| Forms & validation | React Hook Form + Zod |
| Styling | Tailwind CSS v3 |
| Components | DaisyUI component library |
| Drag & drop | dnd-kit (loadout builder) |
| HTTP | Axios with auth interceptor (Sanctum Bearer token) |
| Build | Vite |

## 2.3 Client-Side Specific Design Element

The assignment requires at least one non-trivial client-side feature. IronCrest implements **two** qualifying elements:

**(a) Drag-and-Drop Equipment Loadout Builder** — knights assemble a personal equipment set by dragging items from a filtered armory into slot-based drop zones (Helmet, Chest, Legs, Weapon, Shield, Accessory). Items can be swapped between slots and removed. The UI continuously recomputes derived stats: total ATK, DEF, AGI, HP bonus, weight, and a combat-readiness score. The loadout is persisted via `POST /api/loadouts` and reloaded via `GET /api/loadouts/{id}`.

**(b) Multi-level dynamic quest registration form** — a stepper whose fields and validation rules change based on prior inputs: choosing a *Party* quest reveals a party-size and role selector; choosing *Elite* difficulty requires a rank confirmation step; selecting a quest with an order requirement shows an order-membership check. If the knight's rank is below the quest minimum, the form blocks submission with an upgrade prompt.

**Mapping to API resources:**

| UI element | Reads | Writes |
| :--- | :--- | :--- |
| Loadout Builder armory panel | `GET /api/equipment` (filters) | — |
| Loadout Builder canvas | `GET /api/loadouts/{id}` | `POST/PUT/DELETE /api/loadouts` |
| Quest registration – Step 1 | `GET /api/quests` | — |
| Quest registration – Step 2 | `GET /api/quests/{id}` | — |
| Quest registration – Step 3 | `GET /api/profile` | — |
| Quest registration – Confirm | — | `POST /api/quest-entries` |

---

# 3. Functional Requirements

## 3.1 Roles

| Role | Description |
| :--- | :--- |
| Guest | Unauthenticated visitor. Browses public quest board and armory. |
| Knight | Registered user. Manages profile, loadouts, journal, quest entries, reviews. |
| Commander | Elevated knight. Leads an order, posts quests, manages roster. |
| Administrator | Full platform control: users, equipment, orders, quests, reports. |

## 3.2 Features by Role

| Role | Feature | Access |
| :--- | :--- | :--- |
| Guest | Browse quest board | Public |
| Guest | View armory catalog | Public |
| Guest | View orders leaderboard | Public |
| Guest | Register / Login | Public |
| Knight | Create / edit knight profile | Auth (owner) |
| Knight | Loadout Builder (DnD) CRUD | Auth (owner) |
| Knight | Register for a quest | Auth |
| Knight | View my quest entries | Auth (owner) |
| Knight | Battle journal CRUD | Auth (owner) |
| Knight | Join / leave an order | Auth |
| Knight | Edit profile & avatar | Auth |
| Commander | Create / manage own order | Auth (owner) |
| Commander | Post quests for order | Auth (owner) |
| Commander | View order roster | Auth (owner) |
| Commander | Approve quest completions | Auth (owner) |
| Admin | Manage all users | Admin |
| Admin | CRUD equipment, quests, orders | Admin |
| Admin | View reports & statistics | Admin |

## 3.3 Features by Role and Page

| Page (Client Route) | Min. Role | Key Functionality |
| :--- | :--- | :--- |
| `/` | Guest+ | Landing: hero, featured quests, order leaderboard |
| `/quests` | Guest+ | Quest board with filters (type, difficulty, reward) |
| `/quests/:id` | Guest+ | Quest detail with registration CTA |
| `/armory` | Guest+ | Equipment catalog with slot/tier filters |
| `/orders` | Guest+ | Orders leaderboard |
| `/login`, `/register` | Guest | Account creation, Sanctum token issue |
| `/profile` | Knight+ | Knight profile: stats, rank, avatar, bio |
| `/dashboard` | Knight+ | Stats overview, active quests, loadout preview |
| `/my-quests` | Knight | Quest entries: active, completed, failed |
| `/register-quest/:id` | Knight | Multi-level quest registration stepper |
| `/loadouts` | Knight | List of saved loadouts |
| `/loadouts/:id` | Knight | Drag-and-drop loadout builder with live stats |
| `/journal` | Knight | Battle journal CRUD |
| `/commander/order` | Commander | Order management: roster, quest posting |
| `/commander/quests` | Commander | Quests posted by this commander |
| `/admin/users` | Admin | User table, role, rank, activate/deactivate |
| `/admin/equipment` | Admin | Full CRUD for equipment with stats editor |
| `/admin/quests` | Admin | Full CRUD all quests |
| `/admin/reports` | Admin | Quest completion rates, popular equipment, activity |

## 3.4 Permissions for Authorization

| Action | Allowed Roles | Notes |
| :--- | :--- | :--- |
| View public pages / public API reads | Everyone | No auth required |
| Register / Login | Guest | Issues Sanctum token |
| Register for a quest | Knight, Admin | Rank / order requirements checked |
| Cancel own quest entry | Knight (owner), Admin | Before quest start |
| CRUD own loadouts | Knight (own only) | Owner-scoped — see §6 |
| CRUD battle journal | Knight (own only) | Per-row owner check via Policy |
| Edit own knight profile | Knight (owner) | Owner-scoped |
| Create / manage own order | Commander, Admin | Commander sees own only |
| Post quests for order | Commander (own order), Admin | Order-scoped |
| CRUD equipment catalog | Admin | Middleware `role:admin` |
| Manage all users | Admin | `auth:sanctum` + `role:admin` |

---

# 4. Database Schema

## 4.1 Entities & Relationships

- **users** — accounts with role (1:N → loadouts, journal_entries, quest_entries)
- **knight_profiles** — character sheet per user (1:1 with users)
- **orders** — knight guilds; belongs to commander (user); N:N → users via order_members
- **quests** — missions posted on board; belongs to commander (user); 1:N → quest_entries
- **quest_entries** — knight's quest participation; belongs to user and quest
- **equipment** — armory catalog; belongs to equipment_category
- **equipment_categories** — groupings (Weapon, Armour, Accessory)
- **loadouts** — owner-scoped equipment set (Loadout Builder); 1:N → loadout_items
- **loadout_items** — pivot for loadouts ↔ equipment with slot, order_index
- **journal_entries** — knight's battle log

## 4.2 ER Diagram (textual)

```text
users             1 ─── 1  knight_profiles
users             1 ─── *  loadouts
users             1 ─── *  quest_entries
users             1 ─── *  journal_entries
users             1 ─── *  orders          (commander_id FK)
orders            * ─── *  users           [pivot: order_members]
quests            1 ─── *  quest_entries
users             1 ─── *  quests          (commander_id FK)
equipment_categories 1 ── * equipment
equipment         * ─── *  loadouts        [pivot: loadout_items]
```

## 4.3 Raw DBML

```dbml
Table users {
  id integer [pk, increment]
  name varchar
  email varchar [unique]
  password varchar
  role enum  // knight | commander | admin
  avatar varchar [null]
  is_active boolean [default: true]
  created_at timestamp
  updated_at timestamp
}

Table knight_profiles {
  id integer [pk, increment]
  user_id integer [ref: > users.id, unique]
  display_name varchar
  rank enum  // squire | knight | elite | champion
  base_atk integer [default: 10]
  base_def integer [default: 10]
  base_agi integer [default: 10]
  base_hp integer [default: 100]
  xp integer [default: 0]
  gold integer [default: 0]
  bio text [null]
  created_at timestamp
  updated_at timestamp
}

Table orders {
  id integer [pk, increment]
  commander_id integer [ref: > users.id]
  name varchar [unique]
  motto text [null]
  emblem varchar [null]
  is_recruiting boolean [default: true]
  created_at timestamp
  updated_at timestamp
}

Table order_members {
  order_id integer [ref: > orders.id]
  user_id integer [ref: > users.id]
  joined_at timestamp
  indexes { (order_id, user_id) [unique] }
}

Table equipment_categories {
  id integer [pk, increment]
  name varchar [unique]
  created_at timestamp
  updated_at timestamp
}

Table equipment {
  id integer [pk, increment]
  category_id integer [ref: > equipment_categories.id]
  name varchar
  slot enum  // helmet | chest | legs | weapon | shield | accessory
  tier enum  // common | uncommon | rare | legendary
  atk_bonus integer [default: 0]
  def_bonus integer [default: 0]
  agi_bonus integer [default: 0]
  hp_bonus integer [default: 0]
  weight integer [default: 1]
  description text [null]
  image varchar [null]
  created_at timestamp
  updated_at timestamp
}

Table loadouts {
  id integer [pk, increment]
  user_id integer [ref: > users.id]    // OWNER-SCOPED
  title varchar
  description text [null]
  total_atk integer  // computed snapshot
  total_def integer
  total_weight integer
  created_at timestamp
  updated_at timestamp
}

Table loadout_items {
  loadout_id integer [ref: > loadouts.id]
  equipment_id integer [ref: > equipment.id]
  slot enum  // helmet | chest | legs | weapon | shield | accessory
  order_index integer
  indexes { (loadout_id, slot) [unique] }
}

Table quests {
  id integer [pk, increment]
  commander_id integer [ref: > users.id, null]
  title varchar
  description text
  type enum  // solo | party
  difficulty enum  // easy | medium | hard | elite
  min_rank enum  // squire | knight | elite | champion
  max_party integer [default: 1]
  reward_gold integer
  reward_xp integer
  is_active boolean [default: true]
  starts_at timestamp [null]
  created_at timestamp
  updated_at timestamp
}

Table quest_entries {
  id integer [pk, increment]
  user_id integer [ref: > users.id]
  quest_id integer [ref: > quests.id]
  status enum  // registered | active | completed | failed
  party_role varchar [null]
  completed_at timestamp [null]
  created_at timestamp
  updated_at timestamp
  indexes { (user_id, quest_id) [unique] }
}

Table journal_entries {
  id integer [pk, increment]
  user_id integer [ref: > users.id]
  quest_id integer [ref: > quests.id, null]
  entry_date date
  title varchar
  mood enum  // victorious | brave | weary | defeated
  notes text [null]
  is_private boolean [default: true]
  created_at timestamp
  updated_at timestamp
}
```

## 4.4 Table Descriptions (selected)

### users

| Column | Type | Description |
| :--- | :--- | :--- |
| id | integer | PK |
| name | varchar | Full display name |
| email | varchar | Unique, used for login |
| password | varchar | Bcrypt hash |
| role | enum | knight \| commander \| admin |
| avatar | varchar | Nullable, uploaded path |
| is_active | boolean | Soft-disable account |
| created_at / updated_at | timestamp | Auto-managed |

### loadouts (fully owner-scoped — Phase 1 requirement)

All CRUD operations on **loadouts** are scoped to the authenticated owner.

| Column | Type | Description |
| :--- | :--- | :--- |
| id | integer | PK |
| user_id | integer | FK → users · OWNER |
| title | varchar | Loadout name (e.g. "PvP Tank Build") |
| description | text | Nullable |
| total_atk | integer | Computed ATK snapshot |
| total_def | integer | Computed DEF snapshot |
| total_weight | integer | Computed weight |

### quests

| Column | Type | Description |
| :--- | :--- | :--- |
| id | integer | PK |
| commander_id | integer | FK → users, nullable (admin quests) |
| title | varchar | Quest name |
| type | enum | solo \| party |
| difficulty | enum | easy \| medium \| hard \| elite |
| min_rank | enum | Minimum knight rank required |
| max_party | integer | Max participants for party quests |
| reward_gold | integer | Gold reward |
| reward_xp | integer | XP reward |
| is_active | boolean | Whether quest is available |

---

# 5. API Routes Plan (REST)

All endpoints are JSON under `/api`. Authenticated routes require `Authorization: Bearer <sanctum-token>`.

| Method | Path | Function | Auth | Authorization |
| :--- | :--- | :--- | :--- | :--- |
| POST | `/api/register` | Register user, return token | Public | Anyone |
| POST | `/api/login` | Authenticate, return token | Public | Anyone |
| POST | `/api/logout` | Revoke Sanctum token | Authenticated | Owner |
| GET | `/api/me` | Current user + knight profile | Authenticated | Owner |
| PUT | `/api/profile` | Update profile (name, avatar) | Authenticated | Owner |
| PUT | `/api/profile/password` | Change password | Authenticated | Owner |
| GET | `/api/knight-profile` | Get own knight stats | Authenticated | Owner |
| PUT | `/api/knight-profile` | Update knight bio, display name | Authenticated | Owner |
| GET | `/api/quests` | List quests (filterable) | Public | Anyone |
| GET | `/api/quests/{id}` | Quest detail | Public | Anyone |
| GET | `/api/equipment` | List equipment (filterable) | Public | Anyone |
| GET | `/api/equipment/{id}` | Equipment detail | Public | Anyone |
| GET | `/api/equipment-categories` | List categories | Public | Anyone |
| GET | `/api/orders` | List orders (leaderboard) | Public | Anyone |
| GET | `/api/orders/{id}` | Order detail + members | Public | Anyone |
| POST | `/api/orders/{id}/join` | Join an order | Authenticated | Knight |
| DELETE | `/api/orders/{id}/leave` | Leave an order | Authenticated | Knight (member) |
| GET | `/api/quest-entries` | List my quest entries | Authenticated | Owner only |
| POST | `/api/quest-entries` | Register for a quest | Authenticated | Knight |
| GET | `/api/quest-entries/{id}` | Get one entry | Authenticated | Owner or Admin |
| PATCH | `/api/quest-entries/{id}` | Update status | Authenticated | Owner or Admin |
| DELETE | `/api/quest-entries/{id}` | Cancel registration | Authenticated | Owner or Admin |
| GET | `/api/loadouts` | List my loadouts | Authenticated | Owner only |
| POST | `/api/loadouts` | Create loadout | Authenticated | Owner only |
| GET | `/api/loadouts/{id}` | Get loadout with items | Authenticated | Owner or Admin |
| PATCH | `/api/loadouts/{id}` | Rename / update loadout | Authenticated | Owner or Admin |
| PUT | `/api/loadouts/{id}/items` | Replace equipment (DnD save) | Authenticated | Owner or Admin |
| DELETE | `/api/loadouts/{id}` | Delete loadout | Authenticated | Owner or Admin |
| GET | `/api/journal` | List my journal entries | Authenticated | Owner only |
| POST | `/api/journal` | Create journal entry | Authenticated | Owner only |
| GET | `/api/journal/{id}` | Get one entry | Authenticated | Owner only |
| PATCH | `/api/journal/{id}` | Update entry | Authenticated | Owner only |
| DELETE | `/api/journal/{id}` | Delete entry | Authenticated | Owner only |
| GET | `/api/commander/order` | Get my order | Authenticated | Commander |
| POST | `/api/commander/order` | Create order | Authenticated | Commander |
| PATCH | `/api/commander/order` | Update order | Authenticated | Commander (own) |
| GET | `/api/commander/order/roster` | View roster | Authenticated | Commander (own) |
| POST | `/api/commander/quests` | Post quest for order | Authenticated | Commander |
| PATCH | `/api/commander/quests/{id}` | Update own quest | Authenticated | Commander (own) |
| DELETE | `/api/commander/quests/{id}` | Delete own quest | Authenticated | Commander (own) |
| POST | `/api/commander/approve/{entryId}` | Approve quest completion | Authenticated | Commander (own) |
| GET | `/api/admin/users` | List all users | Authenticated | Admin only |
| PATCH | `/api/admin/users/{id}` | Update role / active | Authenticated | Admin only |
| DELETE | `/api/admin/users/{id}` | Delete user | Authenticated | Admin only |
| POST | `/api/admin/equipment` | Create equipment | Authenticated | Admin only |
| PATCH | `/api/admin/equipment/{id}` | Update equipment | Authenticated | Admin only |
| DELETE | `/api/admin/equipment/{id}` | Delete equipment | Authenticated | Admin only |
| GET | `/api/admin/reports` | Stats & reports | Authenticated | Admin only |

---

# 6. Owner-Scoped CRUD Entity: **loadouts**

For **loadouts** (Equipment Loadout Builder), every CRUD operation is scoped to the authenticated owner.

### 6.1 Permission matrix

| Operation | Knight (owner) | Knight (other) | Admin |
| :--- | :--- | :--- | :--- |
| List own | Allowed | — | Allowed (all) |
| Create | Allowed | Allowed (own) | Allowed |
| Read by id | Allowed | 403 Forbidden | Allowed |
| Update | Allowed | 403 Forbidden | Allowed |
| Replace items (DnD save) | Allowed | 403 Forbidden | Allowed |
| Delete | Allowed | 403 Forbidden | Allowed |

### 6.2 Enforcement

- Route group wrapped in `auth:sanctum` middleware.
- `LoadoutPolicy` with `view`, `update`, `delete` methods checks `$user->id === $loadout->user_id`, with admin override via `before()`.
- Index queries filtered with `->where('user_id', auth()->id())` for non-admins.
- Feature tests assert 403 on cross-user access.

---

# 7. Client-Side Application Design

## 7.1 SPA Architecture

- **Vite + React + TypeScript** SPA served separately (CORS on Laravel).
- **React Router** with public, protected, and role-protected route groups.
- **TanStack Query** for all server state management.
- **Axios** with Bearer token interceptor and 401 → login redirect.
- **React Hook Form + Zod** for schema-driven validation.
- **Tailwind CSS + DaisyUI** for the dark medieval design system.

## 7.2 Design System — Iron & Gold palette

- **Font:** Cinzel (headings — medieval serif) + Inter (body)
- **Primary:** `#C9A84C` (Royal Gold)
- **Primary dark:** `#8B6914` (Deep Gold)
- **Accent:** `#8B2D3A` (Blood Crimson)
- **Surface:** `#1E2028` (Dark Steel)
- **Surface light:** `#2C3038` (Castle Stone)
- **Background:** `#14161A` (Night)
- **Ink:** `#E8E6E1` (Parchment)
- **Muted:** `#6B7280` (Stone Grey)

## 7.3 Loadout Builder — interaction model

- Two-pane layout: filterable armory (left) and slot-based canvas (right) with 6 drop zones (Helmet, Chest, Legs, Weapon, Shield, Accessory).
- Drag from armory to canvas equips an item; drag between slots swaps; drag out removes.
- Each slot shows the equipped item's stat bonuses. The stats panel continuously recomputes total ATK, DEF, AGI, HP, weight, and a combat-readiness percentage.
- Save issues `PUT /api/loadouts/:id/items`; TanStack Query optimistically updates cache.

## 7.4 Quest Registration Stepper — multi-level dynamic form

- **Step 1 — Quest**: pick from `GET /api/quests`; solo vs party changes next steps.
- **Step 2 — Party** (only for party quests): select role (Tank, DPS, Support) and party size.
- **Step 3 — Rank check** (only if quest min_rank > knight's rank): blocks with upgrade prompt or shows confirmation.
- **Step 4 — Order check** (only for order quests): verifies order membership.
- **Step 5 — Confirm**: posts `POST /api/quest-entries`; on 422 the stepper jumps to offending step.

---

# 8. UI Mockup Images

Design palette: **Dark steel + royal gold** · DaisyUI components · Cinzel + Inter typography

### 8.1 Landing / Home Page
Hero with knight silhouette, featured quests, orders leaderboard, CTA to register.

![Landing Page](mockups/screenshots/01-home.png)

### 8.2 Quest Board
Quest cards with type/difficulty/reward filters and search.

![Quest Board](mockups/screenshots/02-quests.png)

### 8.3 Quest Detail & Registration
Quest info with party details and multi-step registration stepper.

![Quest Registration](mockups/screenshots/03-quest-register.png)

### 8.4 Armory
Equipment catalog with slot/tier/category filters and stat badges.

![Armory](mockups/screenshots/04-armory.png)

### 8.5 Orders Leaderboard
Order cards with member count, commander, and join CTA.

![Orders](mockups/screenshots/05-orders.png)

### 8.6 Knight Dashboard
Stats overview, active quests, loadout preview, journal recent.

![Dashboard](mockups/screenshots/06-dashboard.png)

### 8.7 Knight Profile
Character sheet with rank, stats, avatar, bio editor.

![Profile](mockups/screenshots/07-profile.png)

### 8.8 Loadout Builder (Drag-and-Drop)
Armory panel + 6 slot drop zones + live stats panel.

![Loadout Builder](mockups/screenshots/08-loadout-builder.png)

### 8.9 My Quests
Quest entries: active, completed, failed with status badges.

![My Quests](mockups/screenshots/09-my-quests.png)

### 8.10 Battle Journal
Journal list with CRUD; new entry with mood, quest link, notes.

![Journal](mockups/screenshots/10-journal.png)

### 8.11 Commander — Order Management
Order roster, quest posting form, approval queue.

![Commander](mockups/screenshots/11-commander.png)

### 8.12 Admin — User Management
User table with role dropdowns, rank display, active toggles.

![Admin Users](mockups/screenshots/12-admin-users.png)

### 8.13 Admin — Equipment Management
CRUD table + stat editor panel with tier, slot, bonuses.

![Admin Equipment](mockups/screenshots/13-admin-equipment.png)

---

# 9. AI Appendix

| Tool | Usage |
| :--- | :--- |
| Claude (Anthropic) | Drafting documentation structure, generating UI mockup HTML layouts, and reviewing the API permission matrix. |
| ChatGPT (OpenAI) | Cross-checking Laravel Sanctum SPA setup, TanStack Query mutation patterns, and dnd-kit best practices. |

**Disclosure:** All AI-generated content was critically reviewed, verified against the official Laravel 11, Sanctum, React, and TanStack Query documentation, and adapted to match the specific requirements of this assignment. The final design decisions, entity relationships, API contracts and technology choices are the author's own.

---

*End of document.*
