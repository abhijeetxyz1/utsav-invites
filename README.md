# Utsav — Mobile-First Wedding E-Invitation Studio

A Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Supabase web app for creating, customizing, and sharing animated wedding e-invitation websites optimized for **393px** mobile screens and **WhatsApp** link previews.

## Features

- **6 Original Bespoke Templates** sharing a single `InvitationData` schema (switch freely without re-entering data):
  1. **Royal Maroon & Gold** — traditional mandala/paisley motifs, Cormorant Garamond + Noto Serif Devanagari, royal double-curtain reveal
  2. **Floral Pastel** — watercolor blush & sage canvas, botanical SVG sprigs, Great Vibes + Lora
  3. **Modern City Minimal** — crisp monochrome editorial masthead, numbered event ledger, Syne + Playfair Display
  4. **Rajasthani Palace** — warm sandstone & terracotta, scalloped jharokha arch frames, Cinzel + Devanagari
  5. **Beach / Destination** — Goa sunlit blues, ocean wave dividers, tilted postcard portraits, Fraunces
  6. **Midnight Sangeet** — cinematic obsidian night, plum velvet gradients, art-deco starbursts, Bodoni Moda
- **Complete 10-Section Guest View** (`/i/[slug]`): Cover/Hero with tap-to-open reveal & `?guest=Sharma-Family` personalization, toggleable Blessings (`ॐ श्री गणेशाय नमः`), Live Countdown (`days : hours : minutes : seconds`), Events with Google Maps route buttons, Meet the Bride & Groom, Swipeable Photo Gallery Carousel, RSVP (WhatsApp prefill + optional DB form), Things to Know cards, Floating Background Music player, and Footer (`"Made with Utsav"`).
- **8-Step Studio Editor** (`/dashboard/editor/[id]`): `Template → Couple → Families → Events (add/remove/reorder) → Photos (browser WebP compression + upload) → Extras & MP3 upload → Preview (section visibility toggles + intro style) → Publish`. Live `393px` phone-frame preview updates as you type with instant template switching.
- **Shareable Links & Open Graph**: Title-to-slug generator with uniqueness validation, custom editable slug, SSR `generateMetadata()` Open Graph & Twitter Card tags, dynamic `/i/[slug]/opengraph-image` PNG generator, Copy Link, Share on WhatsApp, print-ready QR code download (PNG & SVG), and personalized guest link builder.
- **Analytics & RSVPs**: View counter (mobile/desktop breakdown, session-deduplicated), RSVP list with attendance filters, and formula-safe CSV export (`/api/invitations/[id]/rsvps/export`).
- **Multilingual**: English, Hindi (`हिन्दी`), and Hinglish with one-click blessing presets and Google Devanagari fonts.
- **Dual-Mode Storage**: Works out of the box locally using `.data/db.json` and `/api/upload` when Supabase env vars are absent; seamlessly switches to Supabase Postgres + Storage + Auth when configured.

---

## Quick Start (Local Demo Mode)

```bash
npm install
npm run dev
```

Open:
- Landing page: `http://localhost:3000`
- Demo guest invitation: `http://localhost:3000/i/vaibhav-and-khushi`
- Personalized guest greeting: `http://localhost:3000/i/vaibhav-and-khushi?guest=Sharma-Family`
- Studio dashboard (no login needed in local demo mode): `http://localhost:3000/dashboard`
- Live demo switching templates via query param: `?template=floral-pastel` | `modern-minimal` | `rajasthani-palace` | `beach-destination` | `midnight-sangeet`

---

## Connecting Supabase (Postgres + Storage + Auth)

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. In **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql) to create tables (`profiles`, `invitations`, `events`, `gallery_images`, `rsvps`, `invitation_views`), indexes, Row Level Security policies, `check_slug_available` RPC, and public storage buckets (`invitations-media`, `invitations-audio`).
3. Create an Auth user (Email or Google) and replace `v_user_id` inside [`supabase/seed.sql`](supabase/seed.sql), then run it to load the **"Vaibhav & Khushi"** demo invitation.
4. In **Authentication → Providers**, enable Email and/or Google OAuth with redirect URL:
   `https://<your-domain>/api/auth/callback`
5. Copy `.env.example` to `.env.local` and fill in your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
NEXT_PUBLIC_DEMO_MODE=false
```

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab.
2. Import into Vercel (Next.js preset detected automatically).
3. Add the environment variables from `.env.example` (set `NEXT_PUBLIC_APP_URL` to your production domain so Open Graph tags, QR codes, and WhatsApp previews use the canonical URL).
4. Deploy!

> **Note:** Local demo mode writes to `.data/db.json` and `public/uploads/`. On serverless platforms like Vercel, always configure Supabase env vars so invitations, RSVPs, views, and uploaded media persist durably.

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                              # Showcase landing page
│   ├── login/ & signup/                      # Supabase Auth + local demo login
│   ├── dashboard/                            # Invitations list, /new, /editor/[id], /[id]/rsvps
│   ├── i/[slug]/page.tsx                     # Public guest SSR page + OG/Twitter metadata
│   ├── i/[slug]/opengraph-image.tsx          # Dynamic 1200×630 OG card generator
│   └── api/                                  # CRUD, slug-check, upload, public RSVP, view beacon, CSV export
├── components/                               # EditorClient, DashboardClient, ShareModal, RsvpsClient, etc.
├── lib/
│   ├── schema.ts                             # Shared InvitationData TS types & Zod schemas
│   ├── utils.ts                              # Slugify, maps URL, WhatsApp URL, CSV escape
│   ├── image-compress.ts                     # Browser Canvas WebP compressor
│   ├── auth.ts                               # Supabase / demo session helper
│   ├── supabase/                             # Browser & server SSR clients
│   └── repository/                           # Dual-mode store (Supabase + local JSON + Vaibhav & Khushi seed)
└── templates/
    ├── registry.ts                           # Single template registry for all 6 themes
    ├── motifs.tsx                            # Bespoke inline SVG cultural & botanical artwork
    ├── shared/                               # IntroOverlay, CountdownTimer, GalleryCarousel, MusicPlayer, RsvpSection, Reveal, ViewBeacon
    └── designs/                              # 6 distinct template components
```

## Verification Scripts

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint Next.js core-web-vitals
npm run build       # Production Next.js build
```
