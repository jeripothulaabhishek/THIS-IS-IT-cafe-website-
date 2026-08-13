# ☕ Ember & Oak Café Website (THIS IS IT Cafe Website v2.0)

A commercial-grade, responsive, feature-rich web application designed for **Ember & Oak Café** located in Banjara Hills, Hyderabad. Built using **React 19**, **Vite**, **GSAP ScrollTrigger**, **Framer Motion**, and **Lenis Smooth Scroll**, with optional **Supabase cloud database** integration and a built-in **LocalStorage Mock Mode** fallback.

---

## ✨ Features & Highlights

### 🎨 1. Front-of-House Experience
* **Hero Section**: High-impact aesthetic hero banner with operating hours badge, dynamic taglines, direct table booking, interactive menu link, and one-click WhatsApp ordering.
* **Coffee Culture**: Showcase of specialty single-origin coffee roasts, pour-over methods, flavor profile notes, and barista crafting techniques.
* **Artisanal Kitchen & Korean Fusion**: Highlight of handcrafted sourdough, Korean garlic breads, gourmet bowls, and wood-fired small plates.
* **Brunch Club**: Weekend brunch spotlights, avocado toast variants, souffle pancakes, and mimosa pairing vibe.
* **Work & Chill Zone**: Remote worker highlights featuring high-speed Wi-Fi, charging outlets, quiet ambient seating, and drip coffee refills.
* **Trending Menu Carousel**: Spotlight on top customer favorites with instant order options.
* **Interactive Digital Menu**: Filterable menu by categories (Coffee, Brunch, Kitchen, Desserts, Beverages) with dietary tags (Vegetarian, Vegan, Gluten-Free, Chef's Special).
* **Community Gallery**: Instagram-style aesthetic photo wall celebrating visitor moments and cafe ambience.
* **Guest Reviews & Testimonials**: Verified customer feedback, star ratings, and community highlights.
* **Events & Private Gatherings**: Information and inquiry form for hosting acoustic nights, birthdays, corporate meetups, and private pop-ups.

### 📅 2. Interactive Reservation Experience
* **3-Step Reservation Wizard**:
  1. *Occasion Selection* (Coffee Date, Casual Dining, Work & Coffee, Private Event).
  2. *Date, Time & Guest Count*.
  3. *Guest Contact Information & Special Requests*.
* **Instant Confirmation & Celebration**: Generates a unique booking code upon submission and triggers a festive confetti burst powered by `canvas-confetti`.
* **Database & Storage Resiliency**: Stores reservations directly in Supabase DB when credentials are present, or seamlessly falls back to LocalStorage with pre-seeded demo bookings.

### 📊 3. Administrative Management Portal (`/admin`)
* **Secure Gateway**: Password-protected access (Default Password: `emberoakadmin`).
* **Live Metrics & Analytics Dashboard**:
  * Active Bookings count with status breakdown (Pending, Confirmed, Cancelled).
  * Newsletter Leads subscriber counter.
  * Page views and WhatsApp click tracking.
  * Visual SVG analytics charts.
* **Reservation Management**: Filter, view, confirm, or cancel guest table reservations in real-time.
* **Data Export**: One-click CSV export for offline guest lists and analytics.

### 🎯 4. Targeted SEO Landing Pages
Includes dedicated, search-engine-optimized dynamic pages with customized headlines, structured schema keywords, and targeted CTAs:
* `/gourmet-dining-hyderabad`
* `/best-brunch-cafe-hyderabad`
* `/specialty-coffee-hyderabad`
* `/date-cafe-hyderabad`
* `/cafe-for-meetups-hyderabad`
* `/work-friendly-cafe-hyderabad`

### 🎁 5. Exit-Intent Lead Capture
* Intelligent pop-up triggered on cursor exit-intent or inactivity timer.
* Captures guest emails for exclusive secret menu items, newsletter updates, and first-visit discounts.

---

## ⚙️ Centralized Configuration Architecture

All venue details, contact numbers, address, social media handles, opening hours, admin password, and Google Maps embed links are centralized in a single file:
👉 [`src/config/site.js`](file:///d:/websites/this-is-it-cafe/src/config/site.js)

Menu items, prices, descriptions, and dietary tags are stored cleanly in:
👉 [`src/data/menu.js`](file:///d:/websites/this-is-it-cafe/src/data/menu.js)

---

## ⚡ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Core Framework** | React 19, React Router 7 |
| **Build Tool & Bundler** | Vite 8 |
| **Styling** | Vanilla CSS3 (Custom Design System, Tokens, Glassmorphism, CSS Variables) |
| **Smooth Scroll** | Lenis Scroll Engine |
| **Animations** | GSAP 3 (ScrollTrigger), Framer Motion 12 |
| **Icons & Micro-UI** | Lucide React |
| **Effects** | Canvas Confetti |
| **Backend / Storage** | Supabase JS Client v2 (with LocalStorage fallback) |

---

## 🛠️ Installation & Setup

### Prerequisites
* Node.js v18 or higher
* npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/jeripothulaabhishek/THIS-IS-IT-cafe-website-.git
cd THIS-IS-IT-cafe-website-
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 📂 Supabase Database Setup (Optional)

If you wish to sync reservations and leads with a live Supabase database:

1. Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

2. Run the following SQL queries in your Supabase SQL Editor:

```sql
-- 1. Table: reservations
create table public.reservations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text,
  phone text not null,
  guests integer not null,
  date date not null,
  time text not null,
  occasion text not null,
  special_request text,
  status text default 'pending'
);

-- 2. Table: leads (Newsletter subscribers)
create table public.leads (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  email text unique not null
);

-- 3. Table: analytics (Pageviews & Clicks)
create table public.analytics (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  event_type text not null,
  destination text,
  path text
);
```

*Note: If no `.env` file or Supabase keys are provided, the site automatically operates in **LocalStorage Mock Mode**, ensuring 100% full functionality out-of-the-box!*

---

## 🔐 Administrative Access
* **URL**: `/admin`
* **Password**: `emberoakadmin` (configurable in `src/config/site.js`)

---

## 📄 License

Developed for Ember & Oak Café / THIS IS IT Cafe Website v2.0. All rights reserved.

