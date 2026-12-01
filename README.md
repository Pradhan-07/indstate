# INDSTATE — India's Trusted Property Marketplace

> Discover flats, luxury villas, builder floors, plots, and commercial spaces across Indian states and cities — with RERA-focused listings, INR pricing, EMI calculators, an interactive map, and a Hinglish AI assistant.

INDSTATE is a full-featured real estate marketplace web app built with **React + Vite** and **Supabase**. Buyers can browse, filter, compare, and visit properties; owners and agents can list properties and manage leads — all in one place.

**Live demo:** [indstate.vercel.app](https://indstate.vercel.app/)

---

## ✨ Features

### For Buyers & Renters
- **Property browsing & search** — listings across Indian states and cities, with categories: apartments, villas, penthouses, builder floors, commercial spaces, farm plots, and PG / co-living (with a property-categories animation video)
- **Advanced filters & sorting** — filter sidebar and sort bar on the properties page
- **Interactive map view** — Leaflet-based map to explore properties by location
- **Rich property detail pages** — photo gallery, floor plans, amenities grid, nearby places, property overview, and agent contact card
- **EMI calculator** — calculate home-loan EMIs in ₹ from the property page or the standalone calculator page
- **Compare properties** — side-by-side comparison with a floating compare bar
- **Schedule a site visit** — book a visit directly from a property's page
- **Quick preview modal** — peek at a property without leaving the listing page

### Home Page Experience
- **Hero search, property types, featured listings & popular cities** sections
- **Why INDSTATE** — six trust cards (RERA, zero brokerage, carpet area, home loans, site visits, Vastu)
- **How it works** (sticky scroll section), **agent showcase, testimonials & blog preview**
- **Partner logo marquee** — banks and builders (SBI, HDFC, ICICI, Axis, Kotak, PNB, Godrej, DLF, Lodha, Sobha, Prestige, Brigade, Raheja, Tata)
- **3-second brand intro animation** on load, with fast (<250 ms) fade page transitions and scroll-to-top on navigation

### For Owners, Agents & Admins
- **Add property** — authenticated users can list a new property (protected route)
- **User dashboard & profile** — manage your listings and account
- **Agent directory & profiles** — browse agents and view individual agent pages
- **Admin panel** — chatbot administration and lead-notification management

### Platform
- **Authentication** — email/password registration and login, Google sign-in (with prompt modal), OTP input, password-strength indicator, forgot-password flow, auth callback handling, and protected routes (Supabase Auth)
- **Hinglish AI chatbot** — floating assistant with an orb avatar, backed by a RAG knowledge engine with vector search, an FAQ knowledge base, and a 200-entry knowledge dataset included in `public/data/` (CSV + JSON)
- **Blog** — real-estate articles with individual post pages
- **Informational pages** — About, Contact, RERA Disclaimer, Privacy Policy, and Terms & Conditions
- **Custom 404 page** for unknown routes

---

## 🎨 Design

INDSTATE uses a two-colour design system defined in `src/index.css`:

| Token | Value |
|---|---|
| Deep Navy | `#0F1E3A` — headings, dark sections, primary text |
| Muted Brass | `#B08A3E` — accents, focus borders, highlights |
| Typography | Source Serif 4 (headings) + Public Sans (UI & body) |
| Radii | Modest 6–10 px corners; calm 0.22–0.38 s motion |

Text contrast is WCAG AA compliant on both white and navy. Photo cards use **translucent overlays**, and the interface adds subtle motion throughout — custom cursor with ambient background, magnetic buttons, tilt cards, scroll/text reveal animations, and animated counters.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router DOM 7 |
| Build tool | Vite 8 with `@vitejs/plugin-react` |
| Backend / Database | Supabase (PostgreSQL, Auth, Row Level Security) — `@supabase/supabase-js` |
| Maps | Leaflet 1.9 |
| Animation | Framer Motion, canvas-confetti |
| Icons | Lucide React |
| Linting | Oxlint |
| Dev tooling | Playwright Core (devDependency) |
| Deployment | Vercel (SPA rewrites configured in `vercel.json`) |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended) and npm
- A free [Supabase](https://supabase.com/) project

### 1. Clone the repository
```bash
git clone https://github.com/Pradhan-07/indstate.git
cd indstate
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy the template and fill in your Supabase project values:

```bash
cp .env.example .env.local
```

```env
VITE_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
# Optional: VITE_SITE_URL=https://your-production-app.vercel.app
```

> ⚠️ Never commit real secret keys or the Supabase service-role key to version control.

### 4. Set up the database
In your Supabase project's SQL Editor, run:
1. `supabase/schema.sql` — creates the `profiles` and `properties` tables, indexes, and Row Level Security policies
2. `supabase/seed.sql` — optional starter data

### 5. Run the app
```bash
npm run dev
```
Open the local URL Vite prints (default: http://localhost:5173).

### Other scripts
```bash
npm run build    # Production build
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

---

## 🗂️ Project Structure

```
indstate/
├── public/                  # Static assets, category images, partner logos,
│                            # chatbot knowledge data (CSV + JSON), categories video
├── src/
│   ├── components/
│   │   ├── admin/           # Chatbot & lead-notification admin panels
│   │   ├── auth/            # Protected routes, OTP input, Google prompt modal,
│   │   │                    # password-strength indicator, auth loading screen
│   │   ├── chatbot/         # Floating Hinglish AI chatbot + orb avatar
│   │   ├── common/          # TopBar, Navbar, Footer, PropertyCard, modals,
│   │   │                    # intro animation, custom cursor, tilt/magnetic/reveal
│   │   ├── home/            # Hero search, featured sections, popular cities,
│   │   │                    # property types, Why INDSTATE, testimonials, marquee
│   │   ├── properties/      # Filter sidebar, map view, sort bar
│   │   └── propertyDetail/  # Gallery, EMI widget, floor plans, visit scheduler
│   ├── context/             # Auth, Chatbot, and Property contexts
│   ├── data/                # States & cities, properties, agents, blog posts,
│   │                        # RAG + FAQ knowledge bases, knowledge engine
│   ├── lib/                 # Supabase clients
│   ├── pages/               # All route pages (see Routes below)
│   ├── services/            # Property, AI chatbot, lead-notification services
│   └── utils/               # EMI calculator, currency formatter, validators,
│                            # language detector, vector search engine
├── supabase/
│   ├── schema.sql           # Database schema + RLS policies
│   └── seed.sql             # Seed data
├── .env.example             # Environment variable template
├── vercel.json              # Vercel SPA rewrite rules
└── vite.config.js           # Vite configuration
```

---

## 🧭 Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/properties` | Browse & filter properties |
| `/property/:id` | Property details |
| `/agents`, `/agent/:id` | Agent directory & profiles |
| `/add-property` | List a property *(login required)* |
| `/dashboard`, `/profile` | User dashboard & profile *(login required)* |
| `/login`, `/register`, `/forgot-password` | Authentication |
| `/auth/callback` | Auth callback (OAuth / email-link return) |
| `/compare` | Compare properties |
| `/calculator` | EMI calculator |
| `/blog`, `/blog/:slug` | Blog |
| `/about`, `/contact` | About & Contact |
| `/rera-disclaimer`, `/privacy`, `/terms` | Legal pages |
| `/admin` | Admin panel |
| `*` | Custom 404 page |

---

## ☁️ Deployment

The project is configured for **Vercel**: `vercel.json` rewrites all routes to `index.html` so client-side routing works in production. Import the repository in Vercel, set the `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables, and deploy.

**Live:** [indstate.vercel.app](https://indstate.vercel.app/)

---

## 👤 Author

**Karan Kumar Pradhan** — B.Tech CSE @ VIT-AP University
- GitHub: [@Pradhan-07](https://github.com/Pradhan-07)
- Portfolio: [pradhan.runs-on.dev](https://pradhan.runs-on.dev/)
- LinkedIn: [karan-pradhan-510062396](https://www.linkedin.com/in/karan-pradhan-510062396)
- LeetCode: [pradhan_07](https://leetcode.com/u/pradhan_07/)
