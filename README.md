# LIFT — Workout Tracker

A mobile-first workout tracker for a 5-day Pull / Legs / Push split. Dark mode, clean UI, real-time Supabase persistence.

## Stack

- **React + Vite + TypeScript**
- **Tailwind CSS** — mobile-first styling
- **Framer Motion** — animations
- **Recharts** — progress charts
- **Supabase** — Postgres database, accessible from any device

---

## Local Setup

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/workoutApp.git
cd workoutApp
npm install
```

### 2. Create your Supabase project

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project (choose a region close to you)
3. Wait for it to provision (~1 min)

### 3. Create the database table

In your Supabase project, go to **SQL Editor** and run:

```sql
create table set_logs (
  id uuid default gen_random_uuid() primary key,
  exercise_name text not null,
  workout_type text not null check (workout_type in ('pull', 'legs', 'push')),
  set_number integer not null default 1,
  weight numeric,
  reps integer not null,
  logged_at date not null default current_date,
  created_at timestamptz default now()
);

-- Index for fast lookups by exercise + date
create index set_logs_exercise_date on set_logs (exercise_name, logged_at);
create index set_logs_workout_date on set_logs (workout_type, logged_at);

-- Row Level Security (optional but recommended for production)
-- For a personal app, you can disable RLS:
alter table set_logs disable row level security;
```

### 4. Get your API keys

In Supabase: **Project Settings → API**

Copy:
- **Project URL** (looks like `https://abcdefgh.supabase.co`)
- **anon public** key

### 5. Set environment variables

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Deploy to Vercel

### One-click deploy

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. In **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy — Vercel auto-detects Vite

### Connect your Namecheap domain

1. In Vercel: **Project → Settings → Domains** → Add your domain
2. Vercel gives you nameservers or CNAME/A records
3. In Namecheap: **Domain → Manage → Advanced DNS**
   - If using Vercel nameservers: replace Namecheap's default NS records
   - If using CNAME: add a CNAME record pointing `www` to `cname.vercel-dns.com`
   - For apex domain: add an A record pointing `@` to `76.76.21.21`
4. DNS propagation takes up to 24 hours (usually 15–30 min)

---

## App Structure

```
src/
├── components/
│   ├── DaySelector.tsx       — Pull / Legs / Push tab switcher
│   ├── ExerciseCard.tsx      — Expandable card with set logging + progress
│   ├── FormAnimation.tsx     — 17 unique SVG stick-figure animations
│   ├── InfoModal.tsx         — Bottom sheet: form guide + Planet Fitness info
│   ├── Navigation.tsx        — Bottom nav bar (Train / Progress)
│   ├── ProgressChart.tsx     — Recharts area chart with PR markers
│   ├── ProgressView.tsx      — Progress page
│   ├── SetLogger.tsx         — Weight/reps stepper + set list
│   └── WorkoutView.tsx       — Main workout screen
├── data/
│   └── exercises.ts          — All exercise data, instructions, form cues
├── hooks/
│   └── useWorkoutLogs.ts     — Supabase CRUD + progress data
├── lib/
│   └── supabase.ts           — Supabase client
└── types/
    └── index.ts              — TypeScript types
```

## Workout Split

| Day | Type | Exercises |
|-----|------|-----------|
| 1 | Pull | Pull-Ups / Assisted, Lat Pulldown, Wide Grip Row, Face Pull, Hammer Curl, Wrist Curl, **Ab Crunch** |
| 2 | Legs | Leg Press, Leg Extension, Calf Raise, Ab Machine, Hanging Knee Raise, **Ab Crunch** |
| 3 | Push | Smith Incline Press, DB Shoulder Press, Dips, Lateral Raise, Tricep Pushdown, **Ab Crunch** |
| 4 | Pull | *(repeats)* |
| 5 | Legs | *(repeats)* |

The app cycles through the split automatically based on the day of the year, but you can always manually pick any day.
