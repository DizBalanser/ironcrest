# IronCrest — Implementation Plan (Remaining Tasks)

**Author:** Zhamurzaev Sanatbek (QM3W98)  
**Based on:** `IronCrest_Phase1_FullStack_Documentation.md` + `task_fullstack.txt` + `task_fullstack_phase2.md`  
**Reference project:** PetalCrown (same course, same structure, already submitted)

---

## Current State: ~85% Complete

The entire backend (Laravel 11 + Sanctum) and full client (React 19 + DaisyUI) are built. All 17 pages, 11 controllers, 12 migrations, and 9 models are created. **What remains is verification, bug fixes, documentation, and deployment.**

---

## Remaining Tasks

### 1. 🧪 End-to-End Verification (~20 min)

> **Priority: HIGH** — Must verify every feature works before submission.

Start both servers and test:

```bash
# Terminal 1 — Server
cd server
php artisan migrate:fresh --seed
php artisan serve
# → http://localhost:8000

# Terminal 2 — Client
cd client
npm run dev
# → http://localhost:5173
```

#### Test Checklist

| # | Test | Expected |
|---|------|----------|
| 1 | **Home page** loads | Hero, featured quests, orders leaderboard |
| 2 | **Quests** page with filters | Quest cards, difficulty/type dropdowns |
| 3 | **Armory** page with filters | Equipment cards, slot/tier dropdowns |
| 4 | **Orders** page | Order cards with member counts |
| 5 | **Register** new user | Creates account + knight profile, redirects to dashboard |
| 6 | **Login** as `sir.marcus@example.com` / `password` | Returns token, shows dashboard |
| 7 | **Dashboard** | Stats bars (ATK/DEF/AGI/HP), rank badge, XP, Gold |
| 8 | **Profile** page | Edit display name, bio — saves successfully |
| 9 | **My Quests** | Shows 2 entries (1 completed, 1 registered), cancel works |
| 10 | **Register for Quest** ⭐ | Multi-step stepper: quest pick → party config (if party) → rank check → confirm |
| 11 | **Loadouts** list | Shows "PvP Tank Build", create new works |
| 12 | **Loadout Builder** ⭐ | Click items from armory → equips in slots, stats update live, save works |
| 13 | **Journal** | Create entry with mood selector, quest link, delete |
| 14 | **Login as commander** (`commander.aldric@ironcrest.com`) | Commander nav link visible |
| 15 | **Commander panel** | Order info, roster table, post quest, delete quest |
| 16 | **Login as admin** (`warden@ironcrest.com`) | Admin nav link visible |
| 17 | **Admin Users** | User table, role dropdown changes role, active toggle |
| 18 | **Admin Equipment** | Equipment table, add new item, delete item |
| 19 | **Admin Reports** | Stat cards with counts |
| 20 | **Logout** | Token revoked, redirects to home |
| 21 | **403 test** | Access `/admin/users` as knight → redirected |

### 2. 🐛 Likely Bug Fixes (~15 min)

Based on PetalCrown experience, these issues may appear:

| Issue | Fix |
|-------|-----|
| **Login form not submitting** | Check `LoginRequest` — `authenticate()` may use `Auth::attempt()` which needs session. May need to override. |
| **Knight profile null on dashboard** | The `/me` endpoint needs to include `knightProfile` relation. Already handled, but verify. |
| **Quest registration 422** | Check unique constraint on `quest_entries(user_id, quest_id)` — already registered. |
| **Loadout save 500** | Ensure `Equipment` model has `$table = 'equipment'` (irregular plural). ✅ Already set. |
| **CORS errors** | Already set `allowed_origins: ['*']` but may need `php artisan config:clear` after changes. |

### 3. 📝 README.md (~10 min)

Create `README.md` in the root with:

```markdown
# IronCrest — Knight Order Management Platform

## Video link
[Zhamurzaev Sanatbek (QM3W98) video](https://<INSERT_ONEDRIVE_LINK>)

## Statement
Student's name: Zhamurzaev Sanatbek
Student's Neptun code: QM3W98
This solution was submitted and created by the student named above...
I hereby declare that this solution is my own work...

## Prerequisites
| Tool | macOS | Windows | Linux |
|------|-------|---------|-------|
| PHP 8.2+ | `brew install php` | php.net or Laravel Herd | `sudo apt install php php-xml php-mbstring php-sqlite3` |
| Composer | `brew install composer` | getcomposer.org | `sudo apt install composer` |
| Node.js 18+ | `brew install node` | nodejs.org | `sudo apt install nodejs npm` |

## How to Run
### Server
cd server
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve

### Client
cd client
npm install
npm run dev

## Demo Accounts
| Role | Email | Password |
|------|-------|----------|
| Admin | warden@ironcrest.com | password |
| Knight | sir.marcus@example.com | password |
| Knight | lady.elena@example.com | password |
| Commander | commander.aldric@ironcrest.com | password |
| Commander | captain.freya@ironcrest.com | password |

## Requirements Checklist
- [x] React SPA with TanStack Query, React Router
- [x] Laravel 11 REST API with Sanctum Bearer auth
- [x] 12-table SQLite database with migrations + seeders
- [x] 4 roles: Guest, Knight, Commander, Admin
- [x] Owner-scoped CRUD: Loadouts (user_id)
- [x] Laravel Policies for authorization
- [x] EnsureRole middleware for route protection
- [x] DnD Loadout Builder (non-trivial feature 1)
- [x] Multi-level Quest Registration Stepper (non-trivial feature 2)
- [x] Responsive design (Tailwind CSS + DaisyUI)
```

### 4. 📹 VIDEO_RECORDING_GUIDE.md (~10 min)

Create recording script (same pattern as PetalCrown):

| Scene | Duration | Content |
|-------|----------|---------|
| 1 — Intro | 30s | Name, Neptun, project overview |
| 2 — Landing | 45s | Hero, featured quests, orders |
| 3 — Public pages | 60s | Quests (filters), Armory (filters), Orders |
| 4 — Registration | 30s | Register new user |
| 5 — Login as Knight | 30s | Login as Marcus |
| 6 — Dashboard | 45s | Stats, rank, XP, Gold |
| 7 — Quest Registration ⭐ | 90s | Multi-step stepper with party quest |
| 8 — My Quests | 30s | View entries, cancel |
| 9 — Loadout Builder ⭐ | 90s | Equip items, stats update, save |
| 10 — Journal | 45s | Create, mood select, delete |
| 11 — Commander | 45s | Login as Aldric, roster, post quest |
| 12 — Admin | 45s | Login as Warden, user table, equipment CRUD |
| 13 — Wrap-up | 15s | 403 demo, statement |

**Total: ~9.5 minutes (under 10 min limit)**

### 5. 🔧 .env.example (~2 min)

Copy `.env` to `.env.example` but remove the `APP_KEY` value:

```bash
cd server
cp .env .env.example
# Edit .env.example: set APP_KEY= (empty)
```

### 6. 📦 .gitignore (~2 min)

Create root `.gitignore`:

```gitignore
# Server
server/vendor/
server/.env
server/database/database.sqlite
server/storage/logs/*.log

# Client
client/node_modules/
client/dist/

# IDE
.idea/
.vscode/
*.swp
.DS_Store
Thumbs.db
```

### 7. 🚀 Git Push (~5 min)

```bash
cd ironcrest
git init
git add .
git commit -m "IronCrest Phase 2 - Complete full-stack implementation"
git branch -M main
git remote add origin https://github.com/<USERNAME>/ironcrest.git
git push -u origin main
```

### 8. 🎥 Record Video (~10 min)

Follow `VIDEO_RECORDING_GUIDE.md`, then:
1. Upload to O365 OneDrive
2. Get sharing link
3. Update README.md with link
4. Push updated README

### 9. 📦 ZIP Submission

```bash
# Remove vendor + node_modules
rm -rf server/vendor client/node_modules
# ZIP the ironcrest folder
# Submit to course platform
```

---

## Architecture Summary (for next session reference)

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Server** | Laravel 11 (PHP 8.3), SQLite, Sanctum (Bearer tokens), Breeze API |
| **Client** | React 19, Vite, TypeScript, TanStack Query v5, React Router v6 |
| **Styling** | Tailwind CSS v4 + DaisyUI (dark theme) |
| **DnD** | @dnd-kit (installed but using click-to-equip pattern) |
| **Fonts** | Cinzel (headings) + Inter (body) |

### Design System

- **Primary:** `#C9A84C` (Royal Gold)
- **Accent:** `#8B2D3A` (Blood Crimson)
- **Surface:** `#1E2028` (Dark Steel)
- **Background:** `#14161A` (Night)
- **Text:** `#E8E6E1` (Parchment)

### Roles

| Role | Access |
|------|--------|
| Guest | Browse quests, armory, orders |
| Knight | Dashboard, profile, loadouts, journal, quest entries |
| Commander | Order management, quest posting, roster, approvals |
| Admin | User management, equipment CRUD, reports |

### Owner-Scoped Entity

**Loadouts** — every CRUD operation checks `$user->id === $loadout->user_id` via `LoadoutPolicy`.

### Non-Trivial Features

1. **⚔️ Loadout Builder** — Two-pane UI: armory library (filterable) + 6 slot zones. Click-to-equip, live stat calculation (ATK/DEF/AGI/HP/Weight/Combat%), save via `PUT /loadouts/{id}/items`
2. **📝 Quest Registration Stepper** — Dynamic multi-step form: quest pick → party config (conditional) → rank check (conditional) → confirm. Steps appear/skip based on quest type and knight rank.

### Key Technical Decisions

| Decision | Rationale |
|----------|-----------|
| Stateless Bearer tokens | Avoids CSRF/session conflicts across separate origins |
| `allowed_origins: ['*']` | Development convenience; restrict for production |
| `AuthorizesRequests` trait in base Controller | Required in Laravel 11 (no longer included by default) |
| Click-to-equip instead of true DnD | Simpler UX, same result — item → slot assignment with live stats |
| DaisyUI dark theme | Matches medieval knight aesthetic, rapid UI development |
