# IronCrest — Video Recording Guide

**Target duration:** ~9.5 minutes (under 10 min limit)

## Before Recording

1. Make sure both servers are running:
   ```bash
   # Terminal 1
   cd server && php artisan migrate:fresh --seed && php artisan serve

   # Terminal 2
   cd client && npm run dev
   ```
2. Open the browser at the client URL (e.g. http://localhost:5173)
3. Clear localStorage in the browser console: `localStorage.clear()`

---

## Recording Script

### Scene 1 — Intro (30s)
- **Show:** Face or title slide
- **Say:** "Hi, I'm Zhamurzaev Sanatbek, Neptun code QM3W98. This is IronCrest, a knight order management platform built with Laravel 11 and React 19."

### Scene 2 — Landing Page (45s)
- **Show:** Home page at `/`
- **Highlight:**
  - Hero section: "Forge Your Legend"
  - Stats cards: 8 Active Quests, 2 Orders, 4 Tiers
  - Featured quests section (scroll down)
  - Orders leaderboard section

### Scene 3 — Public Pages (60s)
- **Quests page** (`/quests`):
  - Show all 8 quest cards
  - Use difficulty filter (select "elite") → shows Dragon's Lair
  - Use type filter (select "party") → shows party quests
  - Reset filters
- **Armory page** (`/armory`):
  - Show equipment cards with tier badges (common, uncommon, rare, legendary)
  - Use slot filter (select "weapon") → shows weapons only
  - Reset
- **Orders page** (`/orders`):
  - Show Iron Wolves and Silver Ravens orders

### Scene 4 — Registration (30s)
- Click "Register" in navbar
- Fill in: Name: "Test Knight", Email: "test@test.com", Password: "password", Confirm: "password"
- Submit → should redirect to dashboard with empty knight profile
- **Say:** "Registration automatically creates a knight profile."
- Log out

### Scene 5 — Login as Knight (30s)
- Click "Login"
- Enter: `sir.marcus@example.com` / `password`
- Show demo accounts info on the login page
- Submit → redirect to dashboard
- **Say:** "Bearer token is stored in localStorage."

### Scene 6 — Dashboard (45s)
- **Show:**
  - Knight name: "Marcus the Bold"
  - Rank badge: KNIGHT (blue)
  - XP: 450, Gold: 320
  - Stat bars: ATK 15, DEF 12, AGI 11, HP 120
  - Quick action buttons

### Scene 7 — Quest Registration ⭐ (90s) — NON-TRIVIAL FEATURE 2
- Navigate to Quests page, click a **party quest** (e.g., "Bandit Patrol" or "Siege of Blackfort")
- **Step 1 — Quest Info:** Shows quest details, confirm to proceed
- **Step 2 — Party Configuration:** Select party role (Tank/DPS/Support)
  - **Say:** "This step only appears for party quests, it's skipped for solo quests."
- **Step 3 — Rank Check:** Shows if knight meets minimum rank requirement
  - **Say:** "The stepper dynamically shows/hides steps based on quest type and knight rank."
- **Step 4 — Confirm & Register:** Review and confirm
- Show success → redirect to My Quests

### Scene 8 — My Quests (30s)
- Navigate to `/my-quests`
- Show tabs: Active (newly registered) and Completed (Bandit Patrol from seed)
- Click "Cancel" on one entry → it gets deleted

### Scene 9 — Loadout Builder ⭐ (90s) — NON-TRIVIAL FEATURE 1
- Navigate to `/loadouts`
- Show "PvP Tank Build" with ATK 25, DEF 37
- Click "Open Builder"
- **Two-pane UI:**
  - Left: Equipment slots (Helmet, Chest, Legs, Weapon, Shield, Accessory) — all filled
  - Right: Armory library with all 15 items, filterable by slot
- **Demonstrate:**
  - Click on a different weapon (e.g., Shadow Dagger) → it replaces Excalibur in the weapon slot
  - **Live stat update:** ATK changes, DEF changes, weight changes
  - Combat Readiness % updates
  - Click "Save Loadout" → saves via PUT /loadouts/{id}/items
- **Say:** "Stats are calculated client-side in real-time. Each slot can hold one item."
- Go back, create a new loadout → name it "Speed Build" → open builder, equip light items

### Scene 10 — Journal (45s)
- Navigate to `/journal`
- Show existing entries with mood emojis (victorious, brave, weary)
- Click "New Entry":
  - Title: "After the Siege"
  - Mood: Select "victorious" ⚔️
  - Date: Today
  - Quest link: Select a quest
  - Notes: "We won!"
- Submit → appears in list
- Delete one entry

### Scene 11 — Commander Panel (45s)
- Log out, log in as `commander.aldric@ironcrest.com` / `password`
- Show "Commander" link in navbar
- Navigate to `/commander/order`
- **Show:**
  - Order info: "Iron Wolves" — recruiting, 2 members
  - Roster table: Sir Marcus (knight), Commander Aldric (champion)
  - Posted quests: Dragon's Lair, Bandit Patrol with entry counts
  - Delete a quest

### Scene 12 — Admin Panel (45s)
- Log out, log in as `warden@ironcrest.com` / `password`
- Show "Admin" link in navbar
- **Admin Users** (`/admin/users`):
  - Show user table with all 5 users
  - Change a user's role via dropdown
  - Toggle active status
- **Admin Equipment** (`/admin/equipment`):
  - Show all 15 items in table
  - Add a new equipment item (name, slot, tier, stats)
  - Delete an item
- **Admin Reports** (`/admin/reports`):
  - Show stat cards: Total Users (5), Knights (2), Quests (8), Active (8), Completed (1), Equipment (15)

### Scene 13 — Wrap-up (15s)
- Log out as admin
- Try accessing `/admin/users` as guest → redirected to login (403 protection)
- **Say:** "Thank you! This is IronCrest by Zhamurzaev Sanatbek, QM3W98."

---

## After Recording

1. Upload video to O365 OneDrive
2. Create sharing link (Anyone with the link)
3. Update `README.md` video link
4. Push to git
