# Doctor Vidya-Inspired Clinic Website Template

Independent Next.js (App Router) + React + TypeScript + Tailwind CSS + GSAP + StringTune clinic website template, built around a fictional demonstration profile (**Dr. Aarav Mehta — Internal Medicine, Baner & Aundh, Pune**).

> **DEMO DATA NOTICE:** All doctor details, clinic names, registration numbers (`MH/PUN/DEMO/2026-0418`, `MMC/DEMO/2018/09421`), reviews, fees, and certificate graphics are fictional demonstration content. Replace the JSON files in `src/data/demo-clinic/` before live deployment.

---

## Sampled Reference Palette (`https://www.doctorvidya.com/`)

Recorded in `src/config/theme.config.ts` and `src/styles/theme.css`:

| Token | Hex | Role |
|---|---|---|
| `--page-background` | `#ffffff` | Primary page canvas & header |
| `--section-background` | `#f5f5fb` | Alternating lavender-tinted neutral bands |
| `--primary-text` | `#0e0a34` | Deep indigo ink headings & body text |
| `--secondary-text` | `#4e4c6c` | Muted slate secondary copy |
| `--primary-accent` | `#0f0164` | Royal deep navy bands, icons & footer |
| `--primary-dark` | `#090044` | Dark navy gradient stops |
| `--secondary-accent` | `#ec7438` | Coral-orange primary CTAs & highlights |
| `--eyebrow-accent` | `#b24c14` | High-contrast eyebrow labels |
| `--card-border` | `#e2e2f0` | Clean card & table dividers |
| `--surface-highlight` | `#ecebfa` | Soft lavender icon badge backgrounds |
| `--whatsapp-green` | `#25d366` | WhatsApp quick actions |

Typography: `Fraunces` (display headings), `Inter` (body & UI), and `Noto Sans Devanagari` (`public/fonts/devanagari/NotoSansDevanagari-Variable.ttf`) for Marathi and Hindi rate lists and PDF generation.

---

## Key Features

- **15-Section Homepage** matching the reference hierarchy: compact sticky header, asymmetric doctor hero, quick-facts band + expertise marquee, doctor philosophy quote, about doctor with subtle parallax, 20-condition directory preview, 3 consultation fee cards, trilingual public rate list, sample review carousel (with swipe), 6 health tips with modal preview, multi-location cards with live `Asia/Kolkata` open/closed status, clinic & doctor credential modals, FAQ accordion, final CTA, and footer.
- **Full Multi-Page Routing**: `/`, `/about`, `/book`, `/services`, `/pricing`, `/conditions`, `/conditions/[slug]`, `/articles`, `/articles/[slug]`, `/contact`, `/privacy`, `/disclaimer`, plus `sitemap.xml` and `robots.txt`.
- **Trilingual Public Rate List & PDF Download (`/pricing`)**: Complete English (`en`), Marathi (`mr`), and Hindi (`hi`) translations across Services, Facilities, Procedures, and Investigations, paired with Canvas + `jsPDF` A4 PDF generation using local `Noto Sans Devanagari` font shaping.
- **WhatsApp-First Booking (`+91 95610 28609`)**: Validated enquiry builders on `/book` and `/contact`, plus contextual WhatsApp CTAs across conditions, consultations, and floating/mobile action bars. Reception phone is kept separate (`+91 20 0000 1234`).
- **GSAP + StringTune Motion System**:
  - **GSAP + ScrollTrigger** (`src/animations/gsap/`): Hero sequential timeline, `top 82%` scroll reveals, staggered cards, carousel transitions, FAQ accordion animation, `gsap.matchMedia()`, and `prefers-reduced-motion` support.
  - **StringTune** (`src/animations/string-tune/`): Central `StringTuneProvider` using React-safe `data-string-*` attributes for `StringProgress` (header scroll progress bar), `StringParallax` (about suite visual), `StringMarquee` (expertise strip), and `StringLazy` (health tip thumbnails).

---

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

### Customising for a Real Clinic

Edit the JSON files in `src/data/demo-clinic/`:
1. `site.json` — clinic name, WhatsApp destination number, reception phone, and email.
2. `doctor.json` & `doctor-quote.json` — verified doctor profile, portrait, qualifications, and statement.
3. `locations.json` & `opening-hours.json` — clinic addresses, Google Maps links/embeds, and `Asia/Kolkata` schedules.
4. `consultation-options.json` & `rate-list.json` — live consultation fees and English/Marathi/Hindi rate schedule.
5. `clinic-registration.json` & `doctor-registration.json` — verified establishment & medical council registration records and images.
