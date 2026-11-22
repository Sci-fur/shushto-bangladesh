# Shustho — Bangladesh Digital Healthcare Platform

A responsive, Bangladesh-focused telehealth and digital healthcare ecosystem prototype. It brings together ideas from doctor marketplaces, integrated digital health platforms and local healthcare workflows, while using an original Shustho demo brand and original UI assets.

> **Important:** This is a product prototype, not a live medical service. Doctor profiles, ratings, prices, diagnostic centres, appointments, prescriptions and metrics are fictional sample data. The demo does not provide medical advice, live video, real OTP authentication, medicine dispensing, diagnostic bookings, payments, or emergency response. Do not enter real patient data.

## What is included

### Public website
- Responsive home page with doctor/specialty search
- Bangla / English interface toggle for key navigation and homepage copy
- Doctor directory with specialty, city, fee and sorting filters
- Doctor profile pages and appointment request flow
- Diagnostic test catalogue and sample partner-centre listings
- Pharmacy catalogue, demo cart and prescription-submission UI
- Individual and family membership plan concepts
- Corporate healthcare enquiry page
- Doctor onboarding interest form
- Help centre, FAQs, emergency notice, privacy and terms draft pages

### Patient workspace
- Upcoming appointment list and demo cancellation
- Appointment confirmation and demo consultation-room entry
- Health record and prescription placeholders
- Family member profiles stored in the browser
- Patient dashboard overview

### Doctor workspace
- Appointment queue and demo confirmation
- Draft consultation note workflow
- Patient queue placeholder
- Explicit warning that demo notes are not valid prescriptions

### Admin workspace
- Sample platform metrics
- Doctor onboarding review queue
- Support inbox (local demo requests)
- Clear separation between demo review actions and real credential verification

### Local demo API
- Express API for health check, doctor list, appointment requests, appointment status, support requests and demo metrics
- JSON-file persistence in `server/data/store.json`
- Basic request validation, Helmet headers and CORS configuration
- The API is intentionally a local demonstration API, not a production clinical backend

## Quick start

### Requirements
- Node.js 20 or newer
- npm 10 or newer

### 1. Install dependencies

```bash
npm install
```

### 2. Configure local environment

Copy `.env.example` to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

macOS / Linux:

```bash
cp .env.example .env
```

The example configuration uses:
- Frontend: `http://localhost:5173`
- Demo API: `http://localhost:4000`

### 3. Run the website and API together

On Windows, double-click `start-windows.bat`. On macOS/Linux, run `./start-mac-linux.sh`.


```bash
npm run dev:all
```

Open: <http://localhost:5173>

The API health check is available at: <http://localhost:4000/api/health>

### Alternative: frontend only

```bash
npm run dev
```

If the API is not running, the website falls back to browser-local demo storage for appointment and support interactions.

### 4. Production build check

```bash
npm run build
npm run preview
```

## Testing

### Automated tests

```bash
npm test            # Vitest: UI, browser store and demo API tests
npm run test:watch  # re-run tests on change
npm run test:smoke  # end-to-end checks against a real running API
npm run test:all    # unit/integration tests, then the smoke test
```

| Suite | Location | What it covers |
|---|---|---|
| UI | `src/App.test.jsx` | Home page renders, EN/BN language toggle, 404 route |
| Browser store | `src/store.test.js` | Demo seed data, appointment creation, reset, doctor lookup |
| API client | `src/api.test.js` | Demo API responses and offline fallbacks |
| Demo API | `server/api.test.js` | Every endpoint, validation failures, persistence |
| Smoke | `scripts/smoke-api.mjs` | Starts the real server, calls each endpoint, checks responses |

The API tests and smoke script point `STORE_PATH` at a temporary file and use an ephemeral port, so `server/data/store.json` and a running dev server are never touched.

### Manual UI checks

Run `npm run dev:all`, then use the demo roles below and confirm:

- Booking validates a Bangladesh mobile number and requires consent
- The new appointment appears in the patient, doctor and admin views
- Support form submissions appear in the admin inbox
- The EN / বাংলা toggle changes navigation and homepage copy
- `/diagnostics`, `/pharmacy` and `/plans` filters and demo cart work
- A deep link such as `/doctors/d1` loads directly (production build check)

## Demo access

Open `/login` and choose a role:

| Role | Destination | What to explore |
|---|---|---|
| Patient | `/patient` | Appointments, records and family profiles |
| Doctor | `/doctor` | Appointment queue and draft-note workflow |
| Admin | `/admin` | Demo operations, provider review and support inbox |

Any name and Bangladesh-format mobile number can be used. **No OTP is sent and no real identity is authenticated.**

## Main routes

| Route | Page |
|---|---|
| `/` | Homepage |
| `/doctors` | Doctor directory and filters |
| `/doctors/:id` | Doctor profile |
| `/book/:id` | Appointment request |
| `/consultation/:id` | Simulated consultation room |
| `/diagnostics` | Diagnostic test discovery |
| `/pharmacy` | Health essentials and demo cart |
| `/plans` | Membership plans |
| `/corporate` | Corporate healthcare |
| `/join-as-doctor` | Doctor onboarding interest form |
| `/patient` | Patient dashboard |
| `/doctor` | Doctor dashboard |
| `/admin` | Admin dashboard |
| `/about` | About Shustho |
| `/help` | Help centre and support form |
| `/privacy` | Draft privacy notice |
| `/terms` | Draft terms of use |

## Project structure

```text
shustho-bangladesh/
├── public/
│   ├── assets/
│   │   ├── hero-care.svg
│   │   └── shustho-mark.svg
│   └── manifest.webmanifest
├── scripts/
│   └── smoke-api.mjs
├── src/
│   ├── test/setup.js
│   ├── App.jsx
│   ├── App.test.jsx
│   ├── api.js
│   ├── api.test.js
│   ├── components.jsx
│   ├── data.js
│   ├── i18n.jsx
│   ├── main.jsx
│   ├── pages.jsx
│   ├── store.js
│   ├── store.test.js
│   └── styles.css
├── server/
│   ├── data/store.json
│   ├── api.test.js
│   └── index.js
├── docs/
│   ├── API.md
│   ├── COMPETITOR_INSPIRATION.md
│   ├── DEPLOYMENT.md
│   ├── PRODUCT_SCOPE.md
│   └── PRODUCTION_READINESS.md
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Design direction

- Brand concept: **Shustho (সুস্থ)** — temporary and replaceable
- Primary colour: deep healthcare green
- Supporting palette: mint, warm white, slate and restrained coral
- Visual direction: calm, modern, trustworthy and mobile-first
- Original vector artwork and iconography; no competitor logos or copied proprietary assets
- Bangla-friendly system font fallback and a Google Fonts enhancement when online

## Important before commercial launch

Read `docs/PRODUCTION_READINESS.md` before connecting real doctors, patients, payments, pharmacies or diagnostic providers. The current prototype intentionally does not implement production authentication, clinical data security, payment settlement, real-time video or medical workflows.

## Useful official references

- DGHS — National Telehealth Guideline for Bangladesh: <https://dghs.gov.bd/pages/publications/6a2abe744bbf12a41ac7369e>
- BMDC — Telemedicine Guidelines (July 2020): <https://www.bmdc.org.bd/docs/BMDC_Telemedicine_Guidelines_July2020.pdf>
- DGHS — Bangladesh Core FHIR Implementation Guide: <https://fhir.dghs.gov.bd/core/index.html>
- DGHS — Digital Health Strategy: <https://dghs.gov.bd/pages/static-pages/6922dfd6933eb65569e243cd>

---

**Project status:** Complete runnable frontend prototype + local demo API starter. Not production-certified or clinically deployable.
