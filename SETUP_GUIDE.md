# Alzario Infrastructure — Setup, Run & Deploy Guide

A complete, step‑by‑step guide to set up, run locally, and deploy this project.
No prior knowledge of the codebase is needed — just follow it top to bottom.

---

## 1. What is this?

A **full‑stack website + admin dashboard** for a construction & interior company.

- **Public website** — Home, Projects, Services, About, Contact (fully dynamic).
- **Admin dashboard** (`/admin`) — manage projects, services, testimonials, leads,
  and all homepage content. Everything you edit shows on the live site instantly.

### Tech stack
| Layer | Tech |
|---|---|
| Frontend | Next.js 16 (App Router) + Tailwind CSS + Framer Motion |
| Backend | Node.js + Express + Prisma |
| Database | PostgreSQL (hosted on **Supabase**) |
| Image uploads | Supabase Storage |
| Auth | JWT (admin login) |

### Folder structure
```
Alzario/
├── web/   → Next.js app (public site + /admin dashboard)
├── api/   → Express REST API (auth, database, uploads)
└── *.md   → docs
```

---

## 2. Prerequisites

Install these first:

1. **Node.js 20 or newer** → https://nodejs.org (LTS). Check: `node -v`
2. **npm** (comes with Node). Check: `npm -v`
3. A free **Supabase account** → https://supabase.com
4. **Git** (for deployment) → https://git-scm.com
5. A code editor like **VS Code** (optional but recommended).

---

## 3. Set up Supabase (database + image storage)

You need this before running the project.

### 3a. Create the database
1. Go to https://supabase.com → **New project**. Pick a name, set a **database
   password** (save it!), choose a region close to you.
2. Wait ~2 minutes for it to finish setting up.
3. Go to **Project Settings → Database → Connection string**. You'll copy two URLs:
   - **Connection pooling** (Transaction mode, port **6543**) → this is `DATABASE_URL`
   - **Direct connection** (port **5432**) → this is `DIRECT_URL`
   - Replace `[YOUR-PASSWORD]` in each URL with your database password.

### 3b. Create the storage bucket (for image uploads)
1. In Supabase, go to **Storage → New bucket**.
2. Name it exactly: **`alzario-media`**
3. Make it **Public**, then create it.
4. Go to **Project Settings → API** and copy:
   - **Project URL** → `SUPABASE_URL`
   - **`service_role` secret key** → `SUPABASE_SERVICE_ROLE_KEY`
     (⚠️ keep this secret — never put it in the frontend).

---

## 4. Configure environment variables

### 4a. Backend — `api/.env`
Create a file named `.env` inside the `api/` folder (copy from `api/.env.example`)
and fill it in:

```env
# Supabase database
DATABASE_URL="postgresql://postgres.xxxx:[PASSWORD]@aws-0-region.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.xxxx:[PASSWORD]@aws-0-region.pooler.supabase.com:5432/postgres"

# Auth
JWT_SECRET="put-a-long-random-string-here"
ADMIN_EMAIL="admin@alzario.com"
ADMIN_PASSWORD="Admin@12345"

# Supabase Storage (image uploads)
SUPABASE_URL="https://xxxx.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
SUPABASE_STORAGE_BUCKET="alzario-media"

# Server
PORT=4000
WEB_ORIGIN="http://localhost:3000"
NODE_ENV="development"
```

> Tip for `JWT_SECRET`: any long random text works, e.g. mash your keyboard.

### 4b. Frontend — `web/.env.local`
Create a file named `.env.local` inside the `web/` folder:

```env
NEXT_PUBLIC_API_URL="http://localhost:4000/api"
NEXT_PUBLIC_SITE_NAME="Alzario Infrastructure"
```

---

## 5. Install & run locally

Open **two terminals**.

### Terminal 1 — Backend (API)
```bash
cd api
npm install                 # install dependencies (first time only)
npx prisma db push          # create the database tables in Supabase
npm run seed                # load demo content + create the admin user
npm run dev                 # start the API → http://localhost:4000
```

### Terminal 2 — Frontend (Web)
```bash
cd web
npm install                 # install dependencies (first time only)
npm run dev                 # start the website → http://localhost:3000
```

### Open it
- **Website:** http://localhost:3000
- **Admin dashboard:** http://localhost:3000/admin

### Admin login
```
Email:    admin@alzario.com
Password: Admin@12345
```
(These come from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `api/.env`. Change them before
running `npm run seed` if you want a different login.)

---

## 6. How to use the admin dashboard

After logging in at `/admin` you can:

- **Overview** — see lead counts and recent enquiries.
- **Leads / CRM** — every contact‑form submission lands here. Change status
  (new → contacted → won/lost) and add notes.
- **Projects** — add/edit/delete projects, upload cover + gallery images, mark as
  featured, set status (ongoing/completed).
- **Services** — manage your service offerings (Construction / Interior / Contract).
- **Testimonials** — add client reviews shown on the homepage.
- **Site Settings** — edit the hero text & image, stats, about/mission/vision,
  "why choose us", process steps, contact details, and social links.

Anything you change appears on the live website immediately.

---

## 7. Deploy to the internet

Recommended free setup: **Supabase** (database) + **Render** (API) + **Vercel** (website).

### Step 1 — Push the code to GitHub
1. Create a new repository on https://github.com (empty, no README).
2. From the project root (`Alzario/`):
   ```bash
   git init
   git add .
   git commit -m "Alzario Infrastructure"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
   > `.env` files are git‑ignored and will NOT be uploaded — that's correct, keep
   > your secrets out of GitHub. You'll add them in the dashboards below.

### Step 2 — Deploy the API to Render
1. Go to https://render.com → **New → Web Service** → connect your GitHub repo.
2. Settings:
   - **Root Directory:** `api`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
3. Add **Environment Variables** (same as `api/.env`):
   `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`,
   `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET`,
   `WEB_ORIGIN` (set this later to your Vercel URL), `NODE_ENV=production`.
4. Deploy. You'll get a URL like `https://alzario-api.onrender.com`.
5. **One‑time:** locally run `npx prisma db push && npm run seed` against the same
   Supabase database (if you haven't already) so the tables and admin user exist.

### Step 3 — Deploy the website to Vercel
1. Go to https://vercel.com → **Add New → Project** → import the same GitHub repo.
2. Settings:
   - **Root Directory:** `web`
   - **Environment Variable:** `NEXT_PUBLIC_API_URL` =
     `https://alzario-api.onrender.com/api` (your Render URL + `/api`)
3. Deploy. You'll get a URL like `https://alzario.vercel.app`.

### Step 4 — Connect them
1. Go back to **Render → your API → Environment** and set
   `WEB_ORIGIN` = your Vercel URL (e.g. `https://alzario.vercel.app`).
2. Save → it redeploys. Done — your site is live! 🚀

> **Note:** Render's free tier "sleeps" after ~15 minutes of inactivity, so the
> first request after a pause can take 30–60 seconds. Railway or Fly.io are good
> alternatives if you want it always‑on.

---

## 8. Environment variable reference

### `api/.env`
| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | Supabase pooled connection (port 6543) |
| `DIRECT_URL` | ✅ | Supabase direct connection (port 5432) — used for migrations |
| `JWT_SECRET` | ✅ | Long random string for signing login tokens |
| `ADMIN_EMAIL` | ✅ | Admin login email (used when seeding) |
| `ADMIN_PASSWORD` | ✅ | Admin login password (used when seeding) |
| `SUPABASE_URL` | for uploads | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | for uploads | Supabase service_role secret key |
| `SUPABASE_STORAGE_BUCKET` | for uploads | Bucket name, default `alzario-media` |
| `WEB_ORIGIN` | ✅ | Allowed website origin (CORS), e.g. your Vercel URL |
| `PORT` | optional | API port, default `4000` |
| `NODE_ENV` | optional | `development` or `production` |

### `web/.env.local`
| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | ✅ | API base URL, e.g. `http://localhost:4000/api` |
| `NEXT_PUBLIC_SITE_NAME` | optional | Site name shown in places |

---

## 9. Useful commands

**Backend (`api/`)**
| Command | What it does |
|---|---|
| `npm run dev` | Start API with auto‑reload |
| `npm run build` | Build for production |
| `npm start` | Run the production build |
| `npx prisma db push` | Sync database tables to your DB |
| `npm run seed` | Load demo content + admin user |
| `npx prisma studio` | Open a visual database browser |

**Frontend (`web/`)**
| Command | What it does |
|---|---|
| `npm run dev` | Start the website (development) |
| `npm run build` | Build for production |
| `npm start` | Run the production build |

---

## 10. Troubleshooting

| Problem | Fix |
|---|---|
| Website loads but no projects/content | Make sure the **API is running** (`http://localhost:4000/api/projects` should return data) and `NEXT_PUBLIC_API_URL` in `web/.env.local` is correct. |
| `npx prisma db push` fails | Check `DATABASE_URL` / `DIRECT_URL` in `api/.env`. Make sure the password is filled in and the Supabase project is active. |
| Can't log in to admin | Run `npm run seed` (it creates the admin user). Use the email/password from `api/.env`. |
| Image upload says "storage not configured" | Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `api/.env` and restart the API. (Until then you can paste image URLs in the admin forms.) |
| Login works locally but not after deploy | On Render, set `WEB_ORIGIN` to your exact Vercel URL, and on Vercel set `NEXT_PUBLIC_API_URL` to your Render URL + `/api`. |
| Port already in use | Stop other apps using port 3000/4000, or change `PORT` in `api/.env`. |

---

## 11. Default login (after seeding)

```
URL:      http://localhost:3000/admin
Email:    admin@alzario.com
Password: Admin@12345
```
**Change the password** by editing `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `api/.env`
before running `npm run seed`.

---

That's everything. Run the backend, run the frontend, open `localhost:3000`, and
log in to `/admin`. Happy building! 🏗️
