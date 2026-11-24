# Structural Model — Shustho

## What it shows
System structure: classes/modules and their relationships (generalization,
aggregation, dependency).

## Module/class diagram

```mermaid
classDiagram
    class HealthProfile {
        +name: string
        +conditions: ConditionId[]
        +medications: Medication[]
        +allergies: string[]
        +reports: Report[]
        +vitals: Vitals
        +updatedAt: date
    }
    class Medication {
        +name: string
        +dose: string
        +frequency: string
    }
    class FollowUp {
        +id: string
        +question: string
        +dueDate: date
        +status: Pending|Answered
        +answer?: string
    }
    class Appointment {
        +id: string
        +patientName: string
        +priority: Routine|Urgent|Emergency
        +healthSummary: object
        +status: string
    }
    class PrescriptionDraft {
        +summary: string
        +medications: string[]
        +advice: string[]
        +safetyNotes: string[]
        +source: string
    }

    class HealthRules {
        <<module src/health.js>>
        +CONDITIONS
        +MEDICATION_CATALOG
        +VITAL_RULES
        +validateVital(field, raw)
        +triageReason(text)
        +checkMedicationRisks(text, profile)
        +buildConsultationBrief(appt, profile)
        +localPrescriptionDraft(input)
    }
    class Store {
        <<module src/store.js>>
        +getHealthProfile()
        +saveHealthProfile(p)
        +getFollowUps()
        +answerFollowUp(id, answer)
        +getAppointments()
    }
    class ApiClient {
        <<module src/api.js>>
        +requestPrescriptionDraft(payload)
        +submitAppointment(payload)
    }
    class GeminiEndpoint {
        <<Express route>>
        +POST /api/ai/prescription-draft
    }

    HealthProfile "1" *-- "0..*" Medication : contains
    HealthProfile "1" *-- "0..*" Report : contains
    Appointment "1" o-- "0..1" HealthSummary : carries
    FollowUp "0..*" --> "1" Appointment : references
    PrescriptionDraft ..> HealthProfile : screened against

    PatientDashboardPage --> Store : reads/writes
    DoctorDashboardPage --> Store : reads/writes
    BookingPage --> HealthRules : triage + profile merge
    DoctorDashboardPage --> HealthRules : brief, vitals, risks
    class GeminiAPI {
        <<external service>>
        +generateContent(prompt)
    }
    ApiClient --> GeminiEndpoint : draft request
    ApiClient --> HealthRules : fallback draft
    GeminiEndpoint --> GeminiAPI : generateContent
```

## Key relationships
- **Aggregation:** `HealthProfile` aggregates `Medication`, `Report`,
  `Vitals` — owned by the patient, shared read-only with doctors.
- **Dependency:** all smart features depend on `HealthRules` (pure functions)
  and `Store` (persistence). UI pages never touch rules directly except
  through these modules.
- **External association:** `GeminiEndpoint` is the only class with an
  outbound dependency; `ApiClient` encapsulates the fallback so the UI is
  unaware whether the draft came from Gemini or local rules.

## Feature → class traceability
| Feature | Primary classes |
|---|---|
| 1 Pre-consult summary | `HealthProfile`, `buildConsultationBrief`, `Appointment.healthSummary` |
| 2 Structured meds | `Medication`, `MEDICATION_CATALOG`, `med-chip` UI |
| 3 Smart validation | `VITAL_RULES`, `validateVital`, `vital-grid` UI |
| 4 Risk analysis | `RISK_RULES`, `checkMedicationRisks`, `risk-warnings` UI |
| 5 AI draft | `PrescriptionDraft`, `ApiClient`, `GeminiEndpoint`, `localPrescriptionDraft` |
| 6 Prioritisation | `triageReason`, `Appointment.priority`, sort in DoctorDashboard |
| 7 Follow-ups | `FollowUp`, `answerFollowUp`, `followup-list` UI |
| 8 Continuous care | `HealthProfile` persistence across sessions |
