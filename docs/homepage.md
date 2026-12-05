# Home page technical document

Technical overview of the ConOps Tech landing page at `/`, plus a short guide for changing content and behavior.

## Scope

**In scope:** the live home page rendered by `app/page.tsx` → `components/HomePage.tsx`.

**Out of scope (not mounted yet):**

- `components/scene/ServiceIsland.tsx` — React Three Fiber service “island”; deps are installed but no `<Canvas>` mounts it
- `components/scene/zones/ContactDock.tsx` — empty stub

The live page is **2D Framer Motion**, not a 3D scene.

---

## Architecture

### Entry and routing

| Route | File | Shell |
|-------|------|--------|
| `/` | `app/page.tsx` → `<HomePage />` | Owns Header / Footer / atmosphere locally (`intensity="full"`) |
| `/about`, `/contact`, `/services`, … | App Router pages | Wrap content in `SiteShell` (`intensity="quiet"`) |

Root chrome (fonts, metadata, `globals.css`, JSON-LD) lives in `app/layout.tsx` for all routes.

```tsx
// app/page.tsx
export default function Page() {
  return <HomePage />;
}
```

Home does **not** use `SiteShell`. It duplicates the same chrome pattern so it can run a stronger atmosphere and a one-time splash.

### Component tree

```mermaid
flowchart TD
  page["app/page.tsx"] --> home["HomePage client"]
  home --> splash["Splash overlay optional"]
  home --> atm["PageAtmosphere full"]
  home --> header["Header"]
  home --> main["main"]
  main --> hero["Hero + HeroBubbleBackground"]
  main --> feats["Features from lib/site"]
  main --> svcs["Services from lib/services"]
  main --> contact["ContactForm dynamic"]
  home --> footer["Footer"]
  island["ServiceIsland R3F"] -.->|"not mounted"| home
  dock["ContactDock empty"] -.->|"not mounted"| home
```

### Data flow

Static imports only — no server fetch on the home page.

| Source | Used for |
|--------|----------|
| `lib/site.ts` | `siteName`, `features`, `organization` (social links on contact band) |
| `lib/services.ts` | Service cards + links to `/services/[slug]` |
| `ContactForm` | Own client state; posts to Web3Forms; `mailto:` fallback |

Decorative layers (`PageAtmosphere`, `HeroBubbleBackground`) take no content props and do not lift state.

Local home state:

- `showSplash` — once per browser tab via `sessionStorage["splashShown"]` (~2.8s overlay)

### Motion

All live motion uses **Framer Motion**:

| Layer | Behavior |
|-------|----------|
| Splash | Fade/scale logo overlay; skipped if `splashShown` is set |
| `PageAtmosphere` `full` | Drifting blobs, scrolling grid, floating particles |
| `PageAtmosphere` `quiet` | Mostly static CSS glows (inner pages via `SiteShell`) |
| `HeroBubbleBackground` | Orbs, rings, dots, waves — **deterministic coords** (no `Math.random`) for hydration safety |
| Sections | `whileInView` fade-up + staggered feature/service cards |
| Logo / tagline | Infinite box-shadow and opacity pulses |

No scroll-linked 3D camera, Lenis, or GSAP.

### Styling

- **Tailwind CSS v4** via `@import "tailwindcss"` in `app/globals.css`
- Brand tokens in `@theme inline` (e.g. `--color-primary` `#6366f1`, `--color-accent` `#10b981`)
- Fonts: Geist / Geist Mono from `next/font` in `app/layout.tsx`
- Body base: near-black `#01030b` with radial gradients
- Utilities + occasional inline `style` for gradients/borders; no CSS modules

### Home vs `SiteShell`

```tsx
// HomePage (excerpt)
<PageAtmosphere intensity="full" />
<Header />
<main className="pt-16">...</main>
<Footer />
```

```tsx
// SiteShell — used on non-home routes
<PageAtmosphere intensity="quiet" />
<Header />
<main className="relative z-10 pt-16">{children}</main>
{showFooter ? <Footer /> : null}
```

---

## Developer guide

### Change brand, nav, or “Why Choose Us” features

Edit [`lib/site.ts`](../lib/site.ts):

- `siteName`, `siteDescription`, `organization`
- `navLinks` (Header)
- `features` — titles, descriptions, and Lucide icon keys (`ShieldCheck`, `Zap`, `Headphones`, `TrendingUp`). If you add an icon key, map it in `HomePage`’s `featureIcons`.

### Add or edit services

Edit [`lib/services.ts`](../lib/services.ts). Each `Service` needs `slug`, copy fields, and benefits/outcomes. Home cards link to `/services/${slug}`; keep that route in sync.

### Atmosphere and shared chrome

- Home intensity: `"full"` in `HomePage`
- Inner pages: `"quiet"` via `SiteShell`
- Tune glows/motion in [`components/PageAtmosphere.tsx`](../components/PageAtmosphere.tsx)

### Hero motion layer

[`components/HeroBubbleBackground.tsx`](../components/HeroBubbleBackground.tsx) — keep bubble/dot positions deterministic to avoid SSR/client hydration mismatches.

### Contact CTA

[`components/ContactForm.tsx`](../components/ContactForm.tsx) is dynamically imported on home.

- Primary: `POST` to Web3Forms (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`)
- Fallback: `mailto:hello.conopstech@gmail.com`

### Splash

Controlled in `HomePage`:

- Key: `sessionStorage["splashShown"]`
- Duration: ~2800ms then marked shown for the tab session
- To re-test locally, clear that key in DevTools → Application → Session Storage

### Future 3D scene work

`@react-three/fiber`, `@react-three/drei`, and `three` are in `package.json`. [`ServiceIsland`](../components/scene/ServiceIsland.tsx) expects an R3F parent (`Canvas`) and navigates to `/services/[slug]` on click. Do not import it into the 2D tree without a Canvas wrapper. `ContactDock` is a placeholder.

---

## Key files

| Path | Role |
|------|------|
| `app/page.tsx` | Mounts `HomePage` for `/` |
| `app/layout.tsx` | Root HTML, fonts, metadata, JSON-LD |
| `app/globals.css` | Tailwind + design tokens |
| `components/HomePage.tsx` | Landing composition: splash, sections, CTAs |
| `components/SiteShell.tsx` | Shared chrome for non-home routes |
| `components/PageAtmosphere.tsx` | Page backdrop (`full` / `quiet`) |
| `components/HeroBubbleBackground.tsx` | Hero-only animated layer |
| `components/Header.tsx` | Fixed nav |
| `components/Footer.tsx` | Site footer |
| `components/ContactForm.tsx` | Contact form (Web3Forms + mailto) |
| `lib/site.ts` | Brand, nav, features, org contacts |
| `lib/services.ts` | Service catalog + `Service` type |
| `components/scene/ServiceIsland.tsx` | Unwired R3F island |
| `components/scene/zones/ContactDock.tsx` | Empty stub |
