# Behavioral Model — Shustho

## What it shows
How the system behaves during operation — activity flows and state machines
(data-driven and event-driven).

## Activity diagram — doctor prescription workflow (features 3, 4, 5)

```mermaid
flowchart TD
    A[Doctor clicks Draft note] --> B[Modal opens:<br/>patient + smart intake]
    B --> C{Enter vitals}
    C -->|value out of range| D[validateVital → red error<br/>blocks save]
    C -->|all valid| E[Enter proposed medications]
    E --> F[checkMedicationRisks<br/>vs HealthProfile.conditions]
    F -->|warnings found| G[Show risk-warnings panel<br/>doctor must acknowledge/adjust]
    F -->|no warnings| H[Ready to save]
    G --> H
    B -.->|optional| I[Click AI draft]
    I --> J{API reachable + key?}
    J -->|yes| K[Gemini draft<br/>source=gemini:*]
    J -->|no| L[localPrescriptionDraft<br/>source=local-rules]
    K & L --> E
    H --> M[Save draft note<br/>createPrescription + riskWarnings]
    M --> N[Follow-up auto-suggested<br/>due in N days]
```

## State diagram — appointment priority (event-driven, feature 6)

```mermaid
stateDiagram-v2
    [*] --> Pending : booking submitted
    Pending --> Routine : triage=none
    Pending --> Urgent : urgent keywords
    Pending --> Emergency : emergency keywords
    Routine --> Confirmed : doctor confirms
    Urgent --> Confirmed : doctor confirms
    Emergency --> Confirmed : jumps queue,<br/>doctor confirms ASAP
    Confirmed --> InConsultation : join room
    InConsultation --> Completed : note saved
    Completed --> FollowUpPending : follow-up created
    FollowUpPending --> FollowUpAnswered : patient replies
    FollowUpAnswered --> [*]
    Pending --> Cancelled : patient cancels
    Routine --> Cancelled
    Urgent --> Cancelled
```

## State diagram — health profile lifecycle (data-driven, feature 8)

```mermaid
stateDiagram-v2
    [*] --> SeededDemo : first load<br/>demo profile (diabetes+HTN)
    SeededDemo --> Active : patient edits<br/>or booking merges data
    Active --> Active : booking adds<br/>conditions/meds/allergies
    Active --> Active : doctor saves note<br/>+ vitals
    Active --> Stale : no activity > 180 days
    Stale --> Active : patient returns<br/>profile pre-fills brief
    Active --> Archived : user resets demo data
```

## State diagram — follow-up item (feature 7)

```mermaid
stateDiagram-v2
    [*] --> Pending : created at consult/saveRx
    Pending --> Answered : patient submits reply<br/>answerFollowUp()
    Answered --> Reviewed : doctor views<br/>in dashboard
    Pending --> Expired : dueDate passed<br/>unanswered (demo: stays visible)
```

## Behavior notes per feature

| # | Feature | Trigger | Behavior |
|---|---|---|---|
| 1 | Pre-consult summary | Doctor clicks "Health brief" | `buildConsultationBrief` merges profile + `healthSummary` → modal |
| 2 | Structured meds | Booking/profile edit | `MEDICATION_CATALOG` chips → `medications[]` objects |
| 3 | Smart validation | Each vital keystroke | `validateVital` → inline error; save blocked while errors exist |
| 4 | Risk analysis | Medications field change | `checkMedicationRisks` re-runs → warning panels render |
| 5 | AI draft | "AI draft" click | Async call; loading state; source badge; fallback silent |
| 6 | Prioritisation | `reason` input / emergency button | `triageReason` → banner + `priority` field → queue sort |
| 7 | Follow-ups | Note saved / seeded data | `FollowUp` rows; patient reply → `Answered` |
| 8 | Continuous care | Any profile write | `saveHealthProfile` merges → all future briefs use it |

## Event → handler quick reference
| Event | Handler | Effect |
|---|---|---|
| reason text change | `triageReason` | banner + priority |
| vital input | `validateVital` | inline error state |
| meds textarea change | `checkMedicationRisks` | risk warnings |
| AI draft click | `requestPrescriptionDraft` | async fill + badge |
| follow-up reply | `answerFollowUp` | status → Answered |
| profile save | `saveHealthProfile` | persistent merge |
