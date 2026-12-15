# Quantrelic Analytics — Corporate Website & MTT Platform

The official website of Quantrelic Analytics Private Limited, with the
Mumbai Trading Tournament (MTT) maintained as a separate, independently
branded experience. The corporate homepage is currently in its MTT campaign
phase; the company is the parent identity and MTT is its flagship initiative.
The unfinished financial-technology product is intentionally not presented
publicly. Existing contact, careers, feedback, tournament registration,
participant, leaderboard, and administration flows remain backed by the
FastAPI service.

> **Brand mark:** the corporate navigation uses a lightweight inline Quantrelic Analytics monogram, and the root Open Graph card is generated from company-level copy. No unfinished product artwork or mockups are published.

| Layer | Stack | Where |
|---|---|---|
| Frontend | Next.js 14 (App Router, TypeScript, Tailwind) | [`frontend/`](./frontend) |
| Backend API | FastAPI (Python 3.11, Pydantic, SQLAlchemy) | [`backend/`](./backend) |
| API contract | Versioned `/api/v1/*`, JSON `snake_case`, uniform error envelope | ARCHITECTURE.md §13 |

> **Note on ADR-007:** the architecture doc specifies the API as Next.js route handlers
> inside one deployable. This repo implements the same `/api/v1/*` contract as a
> separate FastAPI service (per the project's chosen stack), with the Next.js dev
> server proxying `/api/*` to it — so the browser always talks same-origin and the
> contract remains identical. Merging the backend into the Next.js deployable later
> is a URL-rewrite change, exactly as ADR-007 describes.

---

## 1. Prerequisites (WSL / Ubuntu)

Run these once in your WSL terminal (Ubuntu 22.04 / 24.04 recommended):

```bash
# 1) Base packages
sudo apt update && sudo apt install -y git curl make python3 python3-venv python3-pip

# 2) Node.js 20+ via nvm (22 recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install 22
nvm use 22
node -v && npm -v     # sanity check

# 3) Python
python3 --version     # needs 3.10+ (3.11/3.12 fine)

# 4) Get the code — clone into the Linux filesystem (~), NOT /mnt/c (much faster)
cd ~
git clone https://github.com/anugrahyadav1594/qra-landing.git
cd qra-landing
```

---

## 2. One-time setup

```bash
# from the repo root: installs a Python venv + all npm dependencies
make setup

# create the env files (the .env files are yours — edit freely)
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

That's it. The defaults work out of the box — SQLite database, in-memory rate
limiter, no external services needed.

---

## 3. Run the page locally

**Option A — one command, both servers** (Ctrl+C stops both):

```bash
make dev
```

**Option B — two terminals** (recommended while developing, gives you both logs):

```bash
# Terminal 1 — backend API  (http://localhost:8000, docs at http://localhost:8000/api/docs)
cd ~/qra-landing/backend
source .venv/bin/activate
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

```bash
# Terminal 2 — frontend  (http://localhost:3000)
cd ~/qra-landing/frontend
npm run dev
```

Then open **http://localhost:3000** in your Windows browser (WSL2 forwards
localhost automatically).

Useful checks:

```bash
curl http://localhost:3000/api/v1/health                  # liveness (proxied through Next)
curl http://localhost:3000/api/v1/health/deep             # DB/storage checks + effective limits
curl http://localhost:3000/api/v1/products                # empty until a public product launch
```

---

## 4. Rate limits & user limits — all editable via `.env`

**Nothing is hard-coded.** Every budget from ARCHITECTURE.md lives in
`backend/.env` (see [`backend/.env.example`](backend/.env.example) for the full
list). Edit the file, restart the backend, done.

| `.env` variable | Default | Controls (architecture ref) |
|---|---|---|
| `MAX_REGISTERED_USERS` | `50000` | Cap on registered users (§22.3, assumption A2) |
| `MAX_CONCURRENT_SESSIONS` | `2000` | In-flight request gate — above this the API answers **503 + Retry-After** (§22.3) |
| `MAX_WAITLIST_ENTRIES` | `50000` | Total waitlist rows across products |
| `SUSTAINED_REQUESTS_PER_SECOND` / `BURST_*` | `40` / `300` / `300s` | Capacity model (§22.3) |
| `WAITLIST_PER_IP_PER_HOUR` | `10` | Waitlist per IP (§9.7) |
| `WAITLIST_PER_IP_PER_MINUTE` | `3` | Waitlist burst per IP (§9.7) |
| `WAITLIST_PER_EMAIL_PER_DAY` | `30` | Waitlist per email, daily (§9.7) |
| `WAITLIST_PER_EMAIL_PER_HOUR` | `5` | Waitlist per email, hourly (§9.7) |
| `WAITLIST_PER_PRODUCT_PER_DAY` | `200` | Waitlist per product, daily (§9.7) |
| `FEEDBACK_PER_IP_PER_MINUTE` / `_PER_DAY` | `5` / `20` | Feedback per IP (§10.1) |
| `FEEDBACK_PER_USER_PER_DAY` | `20` | Feedback per user (§10.1) |
| `FEEDBACK_AUTHENTICATED_PER_DAY` | `100` | Authed users (no Turnstile), §10.3 |
| `FEEDBACK_SECURITY_CATEGORY_PER_IP_PER_DAY` | `5` | Anti-abuse cap on the `security` category (§10.3) |
| `OTP_*` / `SIGNIN_*` | see `.env.example` | Auth budgets for Phase 4 (§11.4, §11.6) |
| `PUBLIC_READ_PER_IP_PER_MINUTE` | `120` | Public read endpoints (§13.4) |
| `AUTHED_API_PER_USER_PER_MINUTE` | `300` | Authed self-service API (§13.4) |
| `IDENTITY_API_*` / `ADMIN_API_*` / `UPLOAD_PRESIGN_*` / `EXPORT_*` / `DELETE_*` | see `.env.example` | Other API classes (§13.4) |
| `CAREERS_APPLY_PER_IP_PER_HOUR` | `5` | Job applications per IP |
| `MIN_SUBMIT_TIME_SECONDS` | `3` | Time-to-submit spam screen — `0` disables (§10.3) |
| `HONEYPOT_FIELD_NAME` | `company_website` | Honeypot trap field (must match `frontend/.env.local`) |
| `MAX_RESUME_SIZE_MB` | `10` | CV upload cap (§14.4) |
| `IDEMPOTENCY_KEY_TTL_HOURS` / `FEEDBACK_DEDUPE_WINDOW_HOURS` | `24` / `24` | §9.5 / §10.2 |
| `BLOCK_DISPOSABLE_EMAILS` | `true` | Disposable-email block (§9.4) |

**Verify your numbers are live** — `/api/v1/health/deep` returns every effective
budget:

```bash
curl -s http://localhost:8000/api/v1/health/deep | python3 -m json.tool | head -50
```

**Try it:** set `WAITLIST_PER_IP_PER_MINUTE=2` in `backend/.env`, restart the
backend, submit the waitlist form three times quickly — the third response is a
`429` with `Retry-After` and `X-RateLimit-Limit: 2` headers.

Optional extras in `backend/.env`:

- `REDIS_URL` — set it (e.g. `redis://localhost:6379`) to share limit counters
  across processes; leave empty for the built-in in-memory limiter.
- `TURNSTILE_SECRET_KEY` — set it to require Cloudflare Turnstile on all public
  forms (then also set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in `frontend/.env.local`).
  Empty = bot check skipped (fine for local testing).

---

## 5. Running the tests

### Backend — pytest suite (API contract, rate limits, spam screens, dedupe,
idempotency, concurrency gate, capacity caps, upload rules, tournament
registration/authorization/prize-reconciliation)

```bash
cd ~/qra-landing/backend
source .venv/bin/activate
pytest                 # full suite
pytest -v              # verbose
pytest tests/test_rate_limits.py   # just the rate-limit suite
```

### Frontend — Vitest suite (zod schemas, form behaviour, 429 handling,
XSS-safe Markdown renderer, tournament configuration, responsive leaderboard,
registration form and the corporate / tournament opening compositions)

```bash
cd ~/qra-landing/frontend
npm test               # run once
npm run test:watch     # watch mode
```

### Everything + static checks

```bash
make test              # backend + frontend suites
make lint              # ESLint (Next core-web-vitals)
make typecheck         # tsc --noEmit
```

### Smoke test the running app

```bash
# happy path
curl -s -X POST http://localhost:8000/api/v1/waitlist \
  -H 'Content-Type: application/json' \
  -d '{"slug":"company-updates","email":"you@example.com","consent_waitlist_contact":true,"honeypot":"","client_ts":1757100000000}'
# duplicate → 200 {"already_present": true}
# honeypot filled → 200 {"screened": true, "status": "dropped"}
# disposable email → 422 {"error":{"code":"disposable_email", ...}}
# burst → 429 + Retry-After
```

---

---

## 6. Mumbai Trading Tournament (MTT)

MTT is a trading competition for college students across Mumbai. Participants
**register individually** and **represent an onboarded college**, then compete
in **two consecutive college rounds** — news-based trading, then
simulation-based trading — before **the Grand Finale** at an external venue.
The tournament remains an independent route environment in this repository. Its nested layout and navigation are isolated from the corporate site, which promotes MTT through a dedicated flagship section.

### 6.1 Routes

| Route | Purpose |
|---|---|
| `/tournament` | Landing page: arena hero, how it works, prize pool, colleges, sponsors, event details, FAQ, CTA |
| `/tournament/register` | 4-step individual registration wizard |
| `/tournament/success` | Registration confirmation ("You're in. Welcome to the arena.") |
| `/tournament/dashboard` | Participant control centre (own registration only) |
| `/tournament/leaderboard` | Real standings, or the pre-event state |
| `/tournament/rules` | Rules & regulations |
| `/tournament/faq` | Frequently asked questions |
| `/admin/tournament` | Protected admin console |

### 6.2 Confirmed vs configurable content

Confirmed by the organisers (seeded into `tournament_configs`):

| Fact | Value |
|---|---|
| Event name | Quantrelic's Mumbai Trading Tournament (MTT) |
| Organiser | Quantrelic Analytics Private Limited |
| Prize pool | **TBA** — withheld pending the organisers' announcement |
| Participation | Individual |
| Structure | Two stages: college qualifying rounds, then the Grand Finale |
| Round 1 (per college) | News-based trading — only shortlisted students advance |
| Round 2 (per college) | Simulation-based trading — shortlisted students qualify for the finale |
| Grand Finale | *The Mumbai Trading Championship* at an external venue |
| Location context | Mumbai |

**Prize disclosure.** The previously announced pool and its full distribution
have been withdrawn from public display. Nothing numeric is published anywhere:
the arena renders one oversized **TBA** with the single supporting line "The
stakes will be revealed soon." (`PRIZE_TBA` / `PRIZE_TBA_LINE` in
`frontend/lib/tournament.ts`), the podium keeps its three places with every
value slot reading TBA, and the allocation bar, merit breakdown and
reconciliation line are deleted rather than hidden. On the backend the seeded
prize fields are `0` (zero means "not announced", never "worth nothing"), no
tier is enumerated, and `PRIZE_FIGURES_PUBLISHED = False` makes
`GET /api/v1/tournament` report every prize field as `0` with
`prize_tiers: []` even if an administrator still holds figures internally. The
admin-only config endpoint keeps the internal record, and the reconciliation
guard is unchanged: merit count × merit amount must equal the merit total, the
cash prizes must sum to the cash pool, and cash + goodies must equal the
declared total.

**Nothing unconfirmed is invented.** Dates, the finale venue, eligibility,
scoring, shortlisting quotas and participant counts stay `null` until an
administrator fills them in; the UI renders an explicit "To be announced"
state, and the countdown does not appear at all until a real event date is set.

### 6.3 Visual system and route boundaries

- **Quantrelic Analytics:** deep navy and blue with cyan accents; Space Grotesk
  display type, Inter interface copy and JetBrains Mono for restrained metadata.
  The corporate navigation contains Home, About, Mumbai Trading Tournament and
  Contact; company and legal links remain in the footer.
- **Mumbai Trading Tournament:** independent graphite / near-black surfaces,
  orange and amber accents, championship display typography and its own fixed
  navigation and footer. It is presented by Quantrelic Analytics, not merged
  into the corporate identity.
- **Original campaign artwork:** `public/images/mtt-campaign-art.webp` (1264 ×
  848, optimized WebP, approximately 30 KB). It is used in the corporate MTT
  feature and standalone MTT hero, served directly with intrinsic dimensions
  and lazy loading below the first viewport. Section-specific SVG motifs remain
  lightweight, with no required WebGL path.
- **Motion:** no loader, intro or forced opening animation. Scroll reveals and
  interaction feedback are progressive enhancements; reduced-motion preferences
  are respected and content remains visible if JavaScript is unavailable.
- **Route shells:** `app/tournament/layout.tsx` and `app/admin/layout.tsx` own
  MTT navigation and footer. The root corporate shell skips those routes while
  retaining shared authentication context.

### 6.4 MTT content and operating behavior

Tournament facts come from the `/api/v1/tournament` configuration with the
shared frontend fallback used only when the API is unavailable. Dates, venue,
prizes, colleges, sponsors and standings are not invented; unpublished details
stay marked as unavailable or are omitted. The registration wizard, API
validation, passwordless authentication, participant dashboard and protected
admin operations remain connected to their existing services.

The MTT home includes the hero, competition format, prize disclosure, verified
college and sponsor states, configured details, announcements and FAQ. Dedicated
routes cover registration, leaderboard, FAQ, rules, confirmation, participant
account and administration. The leaderboard uses the same live data on narrow
and wide layouts; it does not introduce sample standings.

### 6.5.1 Premium interaction pass (Phase 2)

Two parts were taken to championship interaction quality:

**MTT Command Bar** (`components/tournament/TournamentNavbar.tsx`) — a fixed
bar over an 80px reserved spacer (so the 66px compact state cannot shift the
page), graphite surface with restrained blur, an MTT emblem and wordmark,
eight links on one line, and a shared active indicator driven by
IntersectionObserver. The link row is measured on mount and resize: it drops
to compact, then tight spacing, and falls back to an overlay menu when needed.
Below `lg` the overlay is the intended pattern — indexed links, Escape to
close, `aria-expanded` / `aria-controls`, focus moved into the panel, and no
page scroll lock. There is no forced navbar entrance animation.

**Championship Prize Arena** (`components/tournament/PrizePool.tsx`) — four
layers: technical environment (fallback atmosphere, radial measurement rings,
coordinate marks, platform baseline), editorial intro with the withheld total
display (corner brackets, laurel crest, measurement rule, the oversized TBA and
its one supporting line), the podium (champion elevated and illuminated,
runner-ups lower, baseline drawn centre-outward, one light sweep) with every
value slot reading "prize TBA", the "every figure is under seal" panel, and a
prize-disclosure strip. The allocation bar, merit markers and reconciliation
line were deleted along with the amounts they described.

**Background artwork (replaceable, portrait).** The prize section is a
five-layer environment: dark fallback → **portrait artwork stack** → dark
readability veil (with a localized scrim under the content column) → orange
atmospheric lighting → content. There is deliberately no grid layer: the
artwork supplies the atmosphere, the radial geometry and the financial
linework.

The supplied asset is a 3:4 portrait, so it is shown as one — a real image
element at 100% of a centred 1280px artwork column, `height: auto`,
`object-fit: contain`, `object-position: center top`. No `cover`, no crop,
no stretch, no tiling, no zoom-to-fill; the section is allowed to be as tall
as the artwork. Drop the file here and it is used automatically:

```
frontend/public/images/mtt-prize-background.png
```

Segments are configured in one file (`frontend/lib/prizeArtwork.ts`) as an
ordered vertical stack — `upper` / `main` / `lower` — so more artwork can be
stacked above or below later by flipping a flag; disabled segments render
nothing at all, and each segment keeps its own aspect ratio. Source spec,
seam handling and the WebP/AVIF recommendation are in
`frontend/public/images/README.md`.

Motion is **GSAP 3 + ScrollTrigger** (`lib/gsap.ts`, dynamically imported,
registered once): four independent once-only timelines (withheld total,
podium, disclosure panel, disclosure strip), each created inside a
`gsap.context()` and reverted on unmount. Everything is transform/opacity
only, the number is written straight to the DOM (no per-frame React state),
`will-change` is cleared after each timeline, and `prefers-reduced-motion`
bypasses GSAP entirely so the section renders in its final state. The
section is never pinned and never scroll-speed dependent.

**Accessibility note:** the same `#82838A` muted token is used for
annotations (see above). The TBA mark and both supporting lines are present in
the server-rendered HTML — if GSAP never loads, nothing is hidden.

### 6.6 Registration journey

`Identity → Your details → College → Review`

- **Identity:** passwordless six-digit email code. Verifying the code both
  signs the participant in and satisfies the email-verification requirement.
  No passwords are stored. Clerk is supported when
  `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` + `CLERK_ISSUER`/`CLERK_JWKS_URL` are
  set; otherwise the built-in flow is used.
- **College:** a searchable, keyboard-accessible picker driven by
  `GET /api/v1/tournament/colleges`. Free-text college names are impossible —
  the backend rejects any id that is not an active, onboarded college.
- **Review:** mandatory event-participation consent and acknowledgement of the
  current privacy information (the complete policy is clearly marked as being
  finalized); marketing consent is optional and stored separately.
- **Submit:** spam screen → strict validation → Turnstile (when configured) →
  per-IP/per-email rate limits → idempotency replay → transactional insert.
  The success state is only shown after the backend commits.

Registration statuses: `draft`, `email_verification_pending`, `submitted`,
`under_review`, `approved`, `rejected`, `waitlisted`, `cancelled`. By default
entries arrive as **under review** (`AUTO_APPROVE_REGISTRATIONS` is
configurable), so a submission never implies an approved slot.

### 6.7 Admin console (`/admin/tournament`)

Overview · Registrations (search, filter, approve/reject, CSV export) ·
Colleges (add, edit, upload logo, activate/deactivate, registrations per
college) · Sponsors (tier, order, logo, active) · Event configuration (prize
pool, dates, venue, eligibility, rules, switches) · Announcements ·
Leaderboard (add standings, publish/hide) · Audit log.

Authorization is enforced on the **server** (`require_admin`): every admin
endpoint verifies the session and the administrator role; hiding a link grants
nothing. Administrators come from `TOURNAMENT_ADMIN_EMAILS` (granted the role
on first sign-in) or the `tournament_admin_roles` table. Every privileged
action writes an audit row with the acting administrator's email.

### 6.8 Data model (new tables)

`tournament_events`, `tournament_configs`, `tournament_colleges`,
`tournament_sponsors`, `tournament_participants`, `tournament_otp_codes`,
`tournament_sessions`, `tournament_registrations`,
`tournament_registration_consents`, `tournament_leaderboard_entries`,
`tournament_announcements`, `tournament_admin_roles`, `tournament_audit_log`.

Duplicate registrations are prevented by **partial-unique indexes** on
`(tournament_id, participant_id)` and `(tournament_id, email_normalized)`
where `status != 'cancelled'`, backed by an `IntegrityError` path that returns
the existing entry with `already_registered: true`.

**Migrations:** the platform creates its schema with SQLAlchemy
(`Base.metadata.create_all` at startup — idempotent). Local development uses
SQLite (`DATABASE_URL=sqlite:///./data/qra.db`); production targets
PostgreSQL by changing `DATABASE_URL` only. For an audited migration history,
point Alembic at `backend/app/models.py:Base.metadata` (shared by the
tournament models) — no application change is required.

### 6.9 Tournament API

Public

| Endpoint | Notes |
|---|---|
| `GET /api/v1/tournament` | Configuration + real college/sponsor/registration counts |
| `GET /api/v1/tournament/colleges` | Active, onboarded colleges (drives the dropdown) |
| `GET /api/v1/tournament/sponsors` | Active sponsors, ordered by tier |
| `GET /api/v1/tournament/announcements` | Published announcements |
| `GET /api/v1/tournament/leaderboard` | `enabled: false` until results are published |
| `GET /api/v1/tournament/files/{category}/{filename}` | Stored logos (path-traversal safe) |

Identity

| Endpoint | Notes |
|---|---|
| `POST /api/v1/tournament/auth/otp/request` | Sends a one-time code (rate-limited) |
| `POST /api/v1/tournament/auth/otp/verify` | Exchanges it for an httpOnly session |
| `GET /api/v1/tournament/auth/session` | Current identity + own registration |
| `POST /api/v1/tournament/auth/logout` | Revokes the session |

Participant (requires a verified session)

| Endpoint | Notes |
|---|---|
| `POST /api/v1/tournament/register` | Idempotent (`Idempotency-Key`), duplicate-safe |
| `GET /api/v1/tournament/me/registration` | Own registration only |
| `PATCH /api/v1/tournament/me/registration` | Edit while the entry is under review |

Admin (requires the admin role)

| Endpoint | Notes |
|---|---|
| `GET /api/v1/admin/tournament/overview` | Metrics computed from the database |
| `GET /api/v1/admin/tournament/registrations` | `q`, `college_id`, `status`, paging |
| `GET /api/v1/admin/tournament/registrations/export.csv` | CSV export (optionally per college) |
| `PATCH /api/v1/admin/tournament/registrations/{id}` | Status decision |
| `POST` / `PATCH /api/v1/admin/tournament/colleges[/{id}]` | CRUD + `POST /colleges/{id}/logo` |
| `POST` / `PATCH /api/v1/admin/tournament/sponsors[/{id}]` | CRUD + `POST /sponsors/{id}/logo` |
| `GET` / `PATCH /api/v1/admin/tournament/config` | All event fields, prize reconciliation |
| `POST` / `PATCH` / `DELETE /api/v1/admin/tournament/announcements[/{id}]` | Publishing |
| `POST /api/v1/admin/tournament/leaderboard/entries`, `POST /leaderboard/publish` | Standings |
| `GET /api/v1/admin/tournament/audit-log` | Administrative history |

### 6.10 Local setup for the tournament

```bash
cp backend/.env.example backend/.env      # then edit:
#   TOURNAMENT_ADMIN_EMAILS=you@quantrelic.in
#   MTT_EXPOSE_OTP_IN_RESPONSE=true        # dev only: prints the sign-in code
#   MIN_SUBMIT_TIME_SECONDS=0              # dev only: skip the submit-time screen
cp frontend/.env.example frontend/.env.local

make setup && make dev                     # backend :8000, frontend :3008
```

1. Open `/tournament` — the campaign hero is available immediately, with no loader or opening sequence.
2. Sign in at `/admin/tournament` with the admin email (the code is returned in
   the response while `MTT_EXPOSE_OTP_IN_RESPONSE=true`, otherwise it is logged
   by the backend).
3. Add colleges and sponsors in the console. They appear immediately on the
   public wall and in the registration dropdown.
4. Register a participant in a second browser session (or an incognito window)
   and watch the entry land in the console.

Email delivery is optional: with `SMTP_HOST` empty, confirmation emails and
one-time codes are **logged** by the backend and every journey still completes.

### 6.11 Security & privacy notes

- Server-side validation, strict schemas (unknown keys rejected), length caps.
- httpOnly, SameSite=Lax sessions (opaque random tokens, only hashes stored);
  `Secure` is forced in production.
- Admin authorization enforced per request; audit log for privileged actions.
- Rate limits on OTP requests, registrations and public reads (all `.env`
  tunable).
- Logos: PNG/JPG/WebP only (SVG is refused because it can carry script),
  size-capped, magic-byte sniffed, stored under a generated filename; serving
  is path-traversal safe and sends `X-Content-Type-Options: nosniff`.
- No payment flow exists — no fee has been announced and none is collected.
- Participants only ever read their own registration.

---

## 7. Repository layout

```
qra-landing/
├── ARCHITECTURE.md          # the spec this repo implements (§1-§29, ADRs)
├── Makefile                 # make setup / dev / test / lint / typecheck / build
├── scripts/dev.sh           # run backend + frontend together
├── backend/
│   ├── .env.example         # EVERY tunable number lives here
│   ├── requirements.txt     # runtime deps
│   ├── requirements-dev.txt # + pytest
│   ├── pytest.ini
│   ├── app/
│   │   ├── main.py          # FastAPI app factory (CORS, middleware, routers)
│   │   ├── config.py        # pydantic-settings — all budgets from .env
│   │   ├── middleware.py    # X-Request-ID, concurrency gate, origin checks
│   │   ├── rate_limit.py    # sliding-window limiter (memory + optional Redis)
│   │   ├── spam.py          # honeypot, submit timing, Turnstile
│   │   ├── models.py        # SQLAlchemy schema (UUIDv7 PKs, partial-unique dedupe)
│   │   ├── schemas.py       # strict Pydantic I/O contract
│   │   ├── db.py            # engine + seed content
│   │   ├── routers/         # health, products/team/updates, waitlist, feedback, careers
│   │   └── tournament/      # MTT module: models, schemas, services, routers
│   └── tests/               # backend tests (+ tournament suites)
└── frontend/
    ├── .env.example
    ├── next.config.js       # /api/* → FastAPI rewrite + prod security headers
    ├── app/                 # all public routes from §6.1 (+ /tournament/*, robots/sitemap)
    ├── public/quantrelic-mark.svg # corporate monogram
    ├── components/          # Nav, Footer, home sections, forms, tournament/, arena/
    ├── lib/                 # API client w/ fallback seed, zod schemas, constants, tournament/
    └── __tests__/           # frontend tests (+ tournament suites)
```

## 8. API surface (implemented)

| Endpoint | Method | Notes |
|---|---|---|
| `/api/v1/health`, `/api/v1/health/deep` | GET | Liveness + effective limits |
| `/api/v1/products`, `/api/v1/products/{slug}` | GET | Catalog closed until a public launch is approved |
| `/api/v1/team`, `/api/v1/updates` | GET | Public content |
| `/api/v1/careers`, `/api/v1/careers/{slug}` | GET | Open roles only |
| `/api/v1/careers/{slug}/apply` | POST (multipart) | PDF resume ≤ `MAX_RESUME_SIZE_MB`, dedupe per email |
| `/api/v1/waitlist` | POST | Rate-limited, idempotent, duplicate-free, consent-recorded |
| `/api/v1/feedback` | POST | Category allowlist, fingerprint dedupe, spam-screened |
| `/api/v1/tournament*` | GET | Public tournament config, colleges, sponsors, announcements, leaderboard (§6.8) |
| `/api/v1/tournament/auth/*` | POST/GET | Passwordless identity (one-time code), session |
| `/api/v1/tournament/register`, `/me/registration` | POST/GET/PATCH | Individual registration |
| `/api/v1/admin/tournament/*` | GET/POST/PATCH/DELETE | Admin-only; server-enforced role check (§6.8) |

All errors use the §13.1 envelope `{"error": {"code", "message", "request_id"}}`;
all rate limits return `429` + `Retry-After` + `X-RateLimit-*` headers.

## 9. What's intentionally not here yet (per the roadmap)

- **Corporate identity/auth (Phase 4):** the *tournament* has its own
  passwordless auth (§6.6); the corporate site still has no sign-in, and the
  `OTP_*` / `SIGNIN_*` env vars for it are defined but unused.
- **Corporate admin dashboard (Phase 4+):** the tournament admin console
  (`/admin/tournament`) is implemented; a company-wide `/admin/*` is not.
- **Object storage & scanning (Phase 5):** CVs are stored locally under
  `backend/uploads/` (git-ignored); production targets Cloudflare R2 + ClamAV.
- **Redis sharing:** optional via `REDIS_URL`; local default is per-process memory.
- **Legal texts:** the privacy policy and terms pages clearly say the full
  texts are still being finalized; no placeholder email addresses or jurisdiction
  claims are published. Treat them as incomplete until counsel review is complete.

## 10. Troubleshooting (WSL)

| Problem | Fix |
|---|---|
| `python3 -m venv` fails | `sudo apt install python3-venv` |
| `npm install` is slow / times out | run it in the Linux filesystem (`~`), not `/mnt/c`; retry with `npm install --prefer-offline` |
| `EADDRINUSE` on port 8000/3000 | `sudo lsof -i :8000` (or `ss -tlnp`) and kill the PID, or change `BACKEND_PORT` in `backend/.env` |
| Page loads but forms fail with "Network error" | backend not running — start it (`make backend`); check `curl localhost:8000/api/v1/health` |
| Changed `.env` but limits didn't move | restart the backend (env is read at startup) |
| 429s while testing | expected — raise the numbers in `backend/.env` and restart |
| Windows browser can't reach localhost:3000 | WSL2 forwards automatically; if not, `wsl --shutdown` in PowerShell and retry, or use `http://$(hostname -I | awk '{print $1}'):3000` |
| `make: command not found` | `sudo apt install make` |

---

*Architecture: [ARCHITECTURE.md](./ARCHITECTURE.md) · Testing strategy: §18 ·
Rate-limit budgets: §9.7, §10.1, §11.6, §13.4 · Capacity: §22.3*
