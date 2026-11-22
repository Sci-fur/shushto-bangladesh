# Demo API reference

Base URL: `http://localhost:4000`

All endpoints are demonstration endpoints. There is no production authentication or clinical-data security model.

## GET /api/health

Returns API status and demo mode.

## GET /api/doctors

Returns sample doctor profiles. Each record includes `verificationStatus: NOT_VERIFIED_SAMPLE`.

## GET /api/appointments

Returns appointments stored in the local JSON demo database.

Optional query: `?phone=01700000000`

## POST /api/appointments

Creates a demo appointment request.

Example body:

```json
{
  "patientName": "Demo Patient",
  "phone": "01700000000",
  "doctorId": "d1",
  "date": "2026-11-20",
  "time": "07:30 PM",
  "mode": "Video",
  "reason": "Demo reason only",
  "consent": true
}
```

The endpoint validates a Bangladesh mobile number, a known sample doctor, a date format, a supported mode and explicit demo consent. It does not create a real medical appointment.

## PATCH /api/appointments/:id/status

Updates a demo appointment status. Allowed values: `Pending`, `Confirmed`, `Cancelled (demo)`, `Completed (demo)`.

## POST /api/support

Stores a local support request. This is not connected to email or a ticketing system.

## GET /api/admin/metrics

Returns basic demo counts.

## GET /api/admin/support

Returns local demo support requests.

## Production API design notes

Before production, add authenticated identity, role/attribute-based authorization, per-object access control, rate limits, audit events, schema validation, encryption, retention controls, idempotency, monitoring and integration tests. Do not expose admin routes publicly. Use a managed database rather than JSON-file persistence.
