# Alzario Infrastructure — Website + Admin Dashboard

A premium, **fully dynamic** website for a construction & interior firm, with an
**admin dashboard** to manage every part of the site. Built phase-wise — this is
**Phase 1** (marketing site + admin). Phases 2 & 3 are planned (see bottom).

- **Frontend:** Next.js 16 (App Router) · Tailwind v4 · Framer Motion — `web/`
- **Backend:** Node.js + Express + Prisma — `api/`
- **Database:** PostgreSQL (host on **Supabase**)
- **Image uploads:** Supabase Storage
- **Auth:** JWT (admin)
- **Design:** Modern minimal — Black / White / Gold, editorial.

```
Alzario/
├── web/   → Next.js (public site + /admin dashboard)
├── api/   → Express REST API (auth, CRUD, uploads)
└── README.md
```

---

## ✅ Run it right now (local preview)

A local Postgres (Docker container `alzario-pg`) is **already migrated and seeded**
with demo content, and `api/.env` already points to it. Just start both apps:

```bash
# Terminal 1 — API
cd api
npm install            # if not already
npm run dev            # → http://localhost:4000

# Terminal 2 — Web
cd web
npm install            # if not already
npm run dev            # → http://localhost:3000
```

- **Website:** http://localhost:3000
- **Admin:** http://localhost:3000/admin → login with
  **`admin@alzario.com`** / **`Admin@12345`**

If the Docker container is stopped after a reboot, bring it back with:
`docker start alzario-pg` (data persists).

> Image **upload** needs Supabase Storage keys (below). Until then you can still
> paste image URLs in the admin forms.

---

## 🔌 Switch to your own Supabase (production)

### 1. Database
1. Create a project at [supabase.com](https://supabase.com).
2. **Project Settings → Database → Connection string.** Copy:
   - **Transaction pooler** (port `6543`) → `DATABASE_URL`
   - **Direct connection** (port `5432`) → `DIRECT_URL`
3. Put them in `api/.env` (replace the local ones).
4. Create tables + demo data:
   ```bash
   cd api
   npx prisma db push     # creates the tables
   npm run seed           # loads demo content + admin user
   ```

### 2. Image Storage
1. Supabase → **Storage → New bucket** → name it `alzario-media` → **Public**.
2. Supabase → **Project Settings → API**, copy:
   - Project URL → `SUPABASE_URL`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`
3. Add them to `api/.env`. Restart the API. Image upload now works in the admin.

### 3. Change the admin password
Set `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `api/.env` **before** running `npm run seed`,
or change it later from the database.

---

## ⚙️ Environment variables

**`api/.env`** (see `api/.env.example`)
| Var | What |
|---|---|
| `DATABASE_URL` | Supabase pooled connection (6543) |
| `DIRECT_URL` | Supabase direct connection (5432) — for migrations |
| `JWT_SECRET` | Long random string for signing tokens |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seeded admin login |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | For image uploads |
| `SUPABASE_STORAGE_BUCKET` | Default `alzario-media` |
| `WEB_ORIGIN` | Allowed CORS origin (default `http://localhost:3000`) |
| `PORT` | API port (default `4000`) |

**`web/.env.local`**
| Var | What |
|---|---|
| `NEXT_PUBLIC_API_URL` | API base URL, e.g. `http://localhost:4000/api` |

---

## 📜 Scripts

**api/**
- `npm run dev` — start API with hot reload
- `npm run build && npm start` — production
- `npx prisma db push` — sync schema to DB
- `npm run seed` — load demo content + admin
- `npx prisma studio` — visual DB browser

**web/**
- `npm run dev` — start Next.js
- `npm run build && npm start` — production build

---

## 🖥️ What's in Phase 1

**Public site** (all content editable from admin):
Home (hero, animated stats, services, featured projects, why-us, process,
testimonials, CTA) · Projects (filterable grid + detail + gallery) · Services
(grouped + detail) · About (story, mission/vision, team) · Contact (smart form →
CRM, office map, live active-sites map) · rich footer · WhatsApp button · SEO.

**Admin** (`/admin`): Overview · Leads/CRM (status + notes) · Projects (CRUD +
image upload) · Services (CRUD) · Testimonials (CRUD) · Site Settings (hero,
stats, about, why-us, process, contact, socials).

---

## 🚀 Deploying (later)
- **web/** → Vercel (set `NEXT_PUBLIC_API_URL` to your deployed API).
- **api/** → Render / Railway / Fly (set all `api/.env` vars).
- **DB + Storage** → Supabase.

---

## 🗺️ Roadmap (planned)
- **Phase 2 — Operations & Supervisor Portal:** project milestones/budget/%,
  mobile supervisor portal (daily photo reports, attendance, material indents),
  worker database + weekly wages.
- **Phase 3 — Client Portal & Advanced:** client login (transparency view),
  inventory/godown tracking, invoices + payments, email/WhatsApp notifications.
