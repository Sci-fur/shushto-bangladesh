# Deployment notes

## Local development

Use `npm run dev:all` or the included start script for your operating system. The Vite website runs on port 5173 and the demo API runs on port 4000.

## Production topology (recommended direction)

Do not deploy the included demo API as a live telemedicine backend. A production architecture should separate:

- Public web frontend
- Authenticated patient and provider APIs
- Clinical record service
- Appointment and scheduling service
- Payment orchestration and reconciliation
- Notification service
- Video session/token service
- Pharmacy and diagnostic partner adapters
- Audit and monitoring pipeline

Use managed, supported infrastructure with private networking, backups, secrets management, monitoring and a reviewed disaster-recovery plan.

## Bangladesh hosting and data

The DGHS National Telehealth Guideline contains health-data privacy, security and geographic-location provisions. Obtain legal and regulatory advice on hosting, backups, processors, cross-border access and any applicable approvals before selecting a cloud region or provider. Do not assume a foreign cloud region is suitable for production health data.

## Frontend deployment

The Vite frontend can be built with:

```bash
npm run build
```

The static output is written to `dist/`. Configure the hosting platform to serve `index.html` for client-side routes (SPA fallback). Set `VITE_API_BASE_URL` to the production API origin at build time.

## API deployment

The demo API uses a JSON file for persistence and has no production authentication. Replace it with a managed database, authenticated API gateway, strict role/object access checks, validation, rate limits, audit events, monitoring and secure secret management before any real use.

## Domain and brand

Shustho is a temporary working name. Confirm trademark, company name, domain and social handle availability before public launch. Replace placeholder contact details and legal drafts.
