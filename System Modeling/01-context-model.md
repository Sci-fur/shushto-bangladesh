# Context Model — Shustho Healthcare Platform

## What it shows
System boundaries and relationships with external systems/actors.

## Feature mapping
| # | Feature | Boundary element |
|---|---|---|
| 1 | Pre-consultation health summary | HealthProfile store → Doctor brief |
| 2 | Structured medication history | MedicationCatalog → profile |
| 3 | Smart vital validation | VITAL_RULES (client-side) |
| 4 | Cross-condition risk analysis | RISK_RULES (client-side) |
| 5 | AI-assisted prescription draft | Gemini API (external) |
| 6 | Risk-aware prioritisation | triageReason → appointment priority |
| 7 | Follow-up system | FollowUp store ↔ patient/doctor |
| 8 | Continuous care | HealthProfile persisted in localStorage / API store |

## Context diagram

```mermaid
flowchart LR
    Patient([Patient]) -->|book, symptoms, vitals, replies| WebApp[Shustho Web App<br/>React SPA]
    Doctor([Doctor]) -->|review brief, validate, prescribe| WebApp
    Admin([Admin]) -->|oversight| WebApp

    WebApp -->|REST /api/*| APIServer[Express Demo API<br/>server/index.js]
    APIServer -->|read/write| Store[(JSON store<br/>store.json / localStorage)]
    APIServer -->|POST /api/ai/prescription-draft| Gemini[[Gemini API<br/>GEMINI_API key]]

    WebApp -.->|fallback: local rules| HealthRules[src/health.js]

    External([External systems — NOT in scope]):::ext
    classDef ext fill:#fbe8e3,stroke:#b63d30;
```

## Key boundary rules
- **Inside the system:** health profile, medication catalog, vital rules,
  risk rules, triage, follow-up workflow, prescription draft workflow.
- **Outside the system:** real telemedicine video, payments, SMS/OTP,
  BMDC verification, pharmacy fulfilment, real EHR integration.
- The only external runtime dependency is the **Gemini API** (feature 5);
  every other feature degrades gracefully to local rules/offline storage.

## Activity diagram — booking → consultation → follow-up process

```mermaid
flowchart TD
    A[Patient opens booking] --> B[Enters reason + health summary]
    B --> C{triageReason}
    C -->|emergency keywords| D[Flag priority=Emergency<br/>show 999 warning]
    C -->|urgent| E[Flag priority=Urgent]
    C -->|routine| F[Flag priority=Routine]
    D & E & F --> G[submitAppointment → API or local store]
    G --> H[HealthProfile updated<br/>conditions + medications merged]
    H --> I[Doctor queue sorted:<br/>Emergency first]
    I --> J[Doctor opens Health brief]
    J --> K[Smart vital entry<br/>validateVital per field]
    K --> L[AI draft or manual note]
    L --> M{checkMedicationRisks}
    M -->|warnings| N[Doctor reviews warnings,<br/>adjusts medication]
    M -->|clean| O[Save draft note]
    O --> P[Follow-up scheduled<br/>3 days later]
    P --> Q[Patient answers check-in]
    Q --> R[Profile retained →<br/>next visit pre-filled]
```
