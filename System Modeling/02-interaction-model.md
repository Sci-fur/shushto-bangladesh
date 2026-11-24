# Interaction Model — Shustho

## What it shows
Communication between actors and the system, and between internal components.

## Actors
- **Patient** — books, enters health summary, answers follow-ups, views profile
- **Doctor** — reviews briefs, validates vitals, drafts notes, sees risks
- **Admin** — oversight only (no clinical interaction)

## Use case diagram

```mermaid
flowchart LR
    Patient --> UC1[Book appointment<br/>with health summary]
    Patient --> UC2[Self-triage emergency<br/>quick action]
    Patient --> UC3[Answer follow-up<br/>check-in]
    Patient --> UC4[Edit health profile]
    Patient --> UC5[Join consultation room<br/>view health brief]

    Doctor --> UC6[Review health brief<br/>before consult]
    Doctor --> UC7[Enter vitals<br/>smart validation]
    Doctor --> UC8[Generate AI draft]
    Doctor --> UC9[Screen medication<br/>cross-condition risks]
    Doctor --> UC10[Save draft note<br/>+ follow-up]

    UC1 -.->|updates| HP[(HealthProfile)]
    UC3 -.->|answers| FU[(FollowUps)]
    UC8 -.->|calls| API[[/api/ai/prescription-draft]]
    UC10 -.->|creates| FU
```

## Sequence diagram — AI-assisted prescription draft (feature 5)

```mermaid
sequenceDiagram
    actor Doc as Doctor
    participant UI as DoctorDashboardPage
    participant API as api.js
    participant SRV as Express API
    participant GEM as Gemini API
    participant Store as store.js

    Doc->>UI: Click "AI draft"
    UI->>UI: buildConsultationBrief(appointment, profile)
    UI->>API: requestPrescriptionDraft(payload)
    API->>SRV: POST /api/ai/prescription-draft
    alt API + key available
        SRV->>GEM: generateContent(prompt + patient context)
        GEM-->>SRV: JSON draft (summary, meds, advice, safetyNotes)
        SRV-->>API: { draft, source: "gemini:..." }
    else offline / no key / error
        SRV--xAPI: 503 or unreachable
        API->>API: localPrescriptionDraft() fallback
        API-->>UI: { draft, source: "local-rules" }
    end
    API-->>UI: draft
    UI->>UI: fill summary/notes/medications + aiSource badge
    Doc->>UI: Edit + save
    UI->>Store: createPrescription(...) with riskWarnings
```

## Sequence diagram — risk-aware booking (features 1, 6, 8)

```mermaid
sequenceDiagram
    actor Pat as Patient
    participant Book as BookingPage
    participant Health as health.js
    participant Store as store.js
    participant APIS as api.js
    participant Doc as DoctorDashboard

    Pat->>Book: reason + conditions + meds + symptoms
    Book->>Health: triageReason(reason)
    Health-->>Book: level + matched terms
    alt emergency
        Book-->>Pat: red banner "call 999"
    end
    Book->>Store: saveHealthProfile(merged)
    Book->>APIS: submitAppointment({priority, healthSummary})
    APIS->>Store: createAppointment / POST /api/appointments
    Store-->>Doc: appointments list (Emergency sorted first)
    Doc->>Doc: buildConsultationBrief → Health brief modal
```
