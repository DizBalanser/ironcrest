# IronCrest — Knight Order Management Platform

## Video link

[Zhamurzaev Sanatbek (QM3W98) video](https://)

## Statement

Student's name: Zhamurzaev Sanatbek

Student's Neptun code: QM3W98

This solution was submitted and created by the student named above
for the "Full-stack home assignment" assessment of the Advanced web programming
course.

I hereby declare that this solution is my own work.
I have not copied or used solutions from third parties.
I did not forward my solution to other students, nor did I publish it anywhere.
I understand that According to Section Section 377/A of ELTE Academic Regulations
for Students, I will not be able complete the subject if I use an any disallowed
aid or provide unauthorised assistance to another student.

ELTE Academic Regulations for Students, Regulations on the Faculty of Informatics,
Section 377/A: "A student who uses aids other than those specified by the instructor
or provides unauthorised assistance to another student during an evaluation
(exam, test, homework assignment) requiring the preparation of a computer programme
or programme module is in violation of the academic rules, and shall not be
permitted to complete the subject in the given semester and therefore shall not
obtain the credit awarded for the subject."

Budapest, 2026

## Prerequisites

| Tool | macOS | Windows | Linux |
|------|-------|---------|-------|
| PHP 8.2+ | `brew install php` | php.net or Laravel Herd | `sudo apt install php php-xml php-mbstring php-sqlite3` |
| Composer | `brew install composer` | getcomposer.org | `sudo apt install composer` |
| Node.js 18+ | `brew install node` | nodejs.org | `sudo apt install nodejs npm` |

## How to Run

### Server

```bash
cd server
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve
```

Server starts at: http://localhost:8000

### Client

```bash
cd client
npm install
npm run dev
```

Client starts at: http://localhost:5173

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | warden@ironcrest.com | password |
| Knight | sir.marcus@example.com | password |
| Knight | lady.elena@example.com | password |
| Commander | commander.aldric@ironcrest.com | password |
| Commander | captain.freya@ironcrest.com | password |

## Project Requirements – Checklist

### Database Requirements
- [x] Use a relational database (SQLite)
- [x] At least 3 database tables with clear responsibilities (12 tables: users, knight_profiles, orders, order_members, equipment_categories, equipment, quests, quest_entries, loadouts, loadout_items, journal_entries, personal_access_tokens)
- [x] Meaningful relationships between tables using proper foreign keys
- [x] A users table as part of the model
- [x] At least one 1:N (one-to-many) relationship implemented and actively used (User hasMany Loadouts, User hasMany QuestEntries, User hasMany JournalEntries, Quest hasMany QuestEntries, Order hasMany Members)

### Authentication & Authorization (Server-side + Client-side)
- Authentication implemented using
  - [x] Laravel Breeze
  - [x] Laravel Sanctum (API tokens — Bearer token)
  - [x] Logged-in users cannot access data owned by other users (LoadoutPolicy, QuestEntryPolicy, JournalEntryPolicy check user_id ownership)
  - [x] This rule is enforced at the API level, not only via UI hiding (Policies use `$user->id === $model->user_id`)
  - [x] Sensitive actions are protected by roles and/or permissions (EnsureRole middleware for commander and admin routes)

### API (REST)
- [x] Full CRUD support for every core persisted resource exposed by the API (Loadouts, QuestEntries, JournalEntries, Equipment via Admin)
- [x] At least one persisted entity uses owner-scoped CRUD (Loadouts — full CRUD scoped to user_id via LoadoutPolicy)

### Client-side Pages / UI Quality
- [x] Polished, user-friendly interface (Dark medieval theme with DaisyUI + Tailwind CSS)
- Responsive design
  - [x] Desktop
  - [x] Mobile
- [x] Use of a component library (DaisyUI)

### Additional Features
- [x] React SPA with TanStack Query, React Router
- [x] Laravel 11 REST API with Sanctum Bearer auth
- [x] 12-table SQLite database with migrations + seeders
- [x] 4 roles: Guest, Knight, Commander, Admin
- [x] DnD Loadout Builder — Two-pane UI with click-to-equip, live stat calculation, save (non-trivial feature 1)
- [x] Multi-level Quest Registration Stepper — Dynamic multi-step form with conditional steps (non-trivial feature 2)
- [x] Commander panel — order management, roster, quest posting, completion approval
- [x] Admin panel — user management, equipment CRUD, reports dashboard
