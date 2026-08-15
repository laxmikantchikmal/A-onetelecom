# ONE TELECOM

Premium full-stack cinematic 3D website for a telecommunications company.

## Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
- **3D:** Three.js, React Three Fiber, @react-three/drei
- **Animation:** Scroll-driven camera/scene (GSAP-ready structure)
- **Backend:** Next.js API routes
- **Database / Auth / Storage:** Supabase
- **Deploy:** Vercel-ready

## Features

- Cinematic scroll-driven 3D network experience
- Procedural telecom network visualization (nodes, connections, packets, digital globe)
- Responsive mobile-optimized 3D (reduced poly / particles)
- Reduced-motion support
- Premium dark UI with strong contrast
- Contact form with validation, rate limiting, Supabase storage
- Protected admin dashboard (Supabase Auth + RLS)
- Centralized content config (easy to CMS later)
- SEO metadata, semantic HTML, accessibility basics
- Placeholder statistics clearly marked

## Getting Started

### 1. Install

```bash
npm install
```

### 2. Environment

```bash
cp .env.example .env.local
```

Fill in your Supabase project URL and anon key.

### 3. Database

In the Supabase SQL Editor, run the contents of:

```
supabase/schema.sql
```

This creates tables, RLS policies, triggers, and seed data.

### 4. Admin user

1. Create a user in Supabase Auth (email/password).
2. Update the profiles row for that user:

```sql
UPDATE public.profiles SET role = 'admin' WHERE email = 'you@example.com';
```

### 5. Run

```bash
npm run dev
```

Open http://localhost:3000

Admin: http://localhost:3000/admin

## Project Structure

```
src/
  app/                 # App Router pages & API
  components/
    3d/                # R3F scenes & network objects
    layout/            # Navbar, Footer
    sections/          # Page sections
    ui/                # Shared UI
  lib/
    config.ts          # Editable site content
    supabase/          # Clients
  types/
supabase/
  schema.sql           # Full DB schema + RLS
public/
  models/              # Place GLB assets here
  textures/
```

## 3D Experience Notes

- The hero and scroll chapters drive a single shared Three.js scene via scrollProgress.
- Camera/group movement, node expansion, packet speed, and globe appearance are synchronized to scroll.
- Mobile uses lower instance counts and DPR caps.
- Assets are procedural; replace with optimized GLB + Draco as needed.

## Content Management

Edit src/lib/config.ts for hero text, chapters, services, statistics, navigation, branding.

Or connect to the site_content / services / statistics tables.

## Security

- Server-side Zod validation on contact form
- Rate limiting (in-memory; upgrade to Redis for production)
- Supabase RLS on all tables
- Admin routes protected by middleware + auth check
- No secrets in client bundles

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

## License

Proprietary — ONE Telecom. All rights reserved.
