# This Is It Cafe Website (Version 2.0)

A premium, highly interactive lifestyle café website built for **This Is It Cafe**, Sainikpuri, Hyderabad. Built using React, Vite, and Vanilla CSS, powered by GSAP ScrollTrigger, Framer Motion, and Lenis Smooth Scroll.

---

## ⚡ Tech Stack & Features

- **Frontend**: React 19, Vite 8, Vanilla CSS (Design Tokens, Custom Grids, Spotlights).
- **Smooth Scroll**: Lenis Scroll Engine.
- **Animations**: GSAP ScrollTrigger & Framer Motion.
- **Integrations**: WhatsApp API, email leads capture, and Supabase client.
- **Resilient Fallback**: If Supabase credentials are not defined in `.env`, the app gracefully switches to **LocalStorage Mock Mode** containing pre-seeded analytic logs, active reservations, and leads.

---

## 🔐 Administrative Access

Access the metrics portal at: `/admin`
- **Password**: `thisisitpassword`

*The dashboard displays active bookings, total analytics hits, newsletter subscribers, and dynamic SVG analytics bar charts.*

---

## 🚀 Getting Started

### 1. Install dependencies:
```bash
npm install
```

### 2. Launch Development Server:
```bash
npm run dev
```

### 3. Build Production Bundle:
```bash
npm run build
```

---

## 📂 Supabase Database Setup

To hook the website up to a live database, create the following 4 tables in your Supabase schema:

### 1. `reservations`
```sql
create table reservations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  phone text not null,
  guests integer not null,
  date date not null,
  time text not null,
  occasion text not null,
  special_request text
);
```

### 2. `leads` (Newsletter Subscribers)
```sql
create table leads (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  email text unique not null
);
```

### 3. `analytics` (Hit & Event tracking)
```sql
create table analytics (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  event_type text not null, -- 'page_view', 'whatsapp_click', 'reservation_submit'
  destination text,         -- e.g. 'floating_button', 'reservation'
  path text                 -- e.g. '/'
);
```

Ensure you copy your Supabase credentials into the `.env` file:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
