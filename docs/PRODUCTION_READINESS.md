# Production readiness and safety checklist

This prototype must not be used for real patients. Healthcare production deployment requires legal, clinical, security, privacy, operational and infrastructure work beyond this starter project.

## 1. Regulatory and clinical governance

- Obtain a written Bangladesh legal assessment of the operator model, telehealth service scope, provider obligations, pharmacy and diagnostic partner arrangements, consumer terms and applicable data rules.
- Review the current DGHS National Telehealth Guideline and all applicable updates before launch.
- Review BMDC Telemedicine Guidelines and confirm current doctor training, registration, professional conduct and prescribing requirements.
- Verify each doctor directly against BMDC records before activation. Store evidence, reviewer, date, expiry/recheck schedule and status. Do not rely on self-declaration alone.
- Display provider name, qualification and registration information as required.
- Define clinical governance, scope-of-practice rules, referral pathways and clinical incident review.
- Require explicit telemedicine consent and record the consent version, time, patient identity, provider and channel.
- Ensure only authorised registered professionals provide clinical advice and issue prescriptions.
- Define when remote care is inappropriate and when in-person evaluation is required.
- Keep emergency messaging prominent. The platform is not a substitute for emergency services.
- Create a grievance, refund, safeguarding and complaint escalation process.

## 2. Privacy and health-data protection

- Complete a data-protection impact assessment and data inventory.
- Identify the data controller/operator, processors, purposes, lawful basis, retention periods and user rights.
- Confirm applicable Bangladesh data residency and cross-border transfer obligations with counsel and the relevant authority.
- Select hosting and backup providers only after validating applicable Bangladesh health-data location requirements and contract controls.
- Use data minimisation; do not collect contacts, photos, microphone or location unless necessary and explicitly authorised.
- Encrypt data in transit and at rest with managed key rotation.
- Separate clinical records from marketing, analytics and ordinary support systems.
- Use least-privilege RBAC/ABAC, MFA for privileged accounts and just-in-time administrative access.
- Keep tamper-evident audit logs for access, export, edits, prescription changes and consent.
- Provide patient access, correction, export, retention and deletion workflows consistent with legal obligations.
- Define breach detection, response, notification and recovery procedures.
- Use synthetic or de-identified data in development and testing.

## 3. Authentication and application security

- Replace demo role switching with a vetted authentication provider or audited OTP implementation.
- Add session rotation, CSRF protection where applicable, secure cookies, device/session management and account recovery.
- Add rate limiting, bot protection, abuse monitoring and phone/email verification.
- Validate and encode all input on both client and server.
- Add strict API schemas and object-level authorization to every endpoint.
- Add dependency scanning, SAST, DAST, penetration testing and security review.
- Remove demo endpoints, sample credentials and local JSON storage from production.
- Use secrets management; never commit API keys or credentials.

## 4. Clinical workflow controls

- Confirm patient identity and doctor identity at the start of each consultation.
- Capture explicit consent before the consultation proceeds.
- Provide a doctor-controlled workflow for notes, diagnosis, treatment and prescriptions.
- Ensure prescription author, timestamp, version, signature and amendment history are retained.
- Do not allow platform support staff or AI features to prescribe or provide clinical counselling.
- Support attachments and reports with malware scanning, content validation and access logging.
- Record when a clinician recommends in-person review or emergency referral.
- Define service-specific protocols for each specialty; do not assume every condition is suitable for telemedicine.

## 5. Video and communications

- Use a production-grade video provider or reviewed WebRTC deployment with end-to-end security assessment.
- Use short-lived room tokens issued only after both parties are authenticated and consent is recorded.
- Do not expose room URLs or access tokens in public pages or logs.
- Provide audio-only fallback and reconnection handling for low-bandwidth networks.
- Obtain consent before recording; default to no recording unless there is a lawful, justified, disclosed process.
- Ensure chat attachments, notifications and SMS do not reveal sensitive clinical details unnecessarily.

## 6. Payments, pharmacy and diagnostics

- Integrate bKash, Nagad and card processing only through approved merchant arrangements and provider documentation.
- Use signed server-side payment verification, idempotency keys, reconciliation and refund workflows.
- Never store card data directly.
- Validate pharmacy licences and authorised dispensing arrangements before listing a partner.
- Require valid prescriptions where applicable and implement pharmacist review before dispensing prescription medicines.
- Validate diagnostic provider licences, quality processes, sample handling, result authentication and turnaround commitments.
- Avoid clinical referral incentives that could influence treatment decisions.
- Publish transparent fees, partner roles, cancellation, refund and delivery terms.

## 7. Data standards and interoperability

- Review DGHS Bangladesh Core FHIR Implementation Guide and relevant versions before designing production interoperability.
- Map patient, practitioner, appointment, encounter, observation, diagnostic report, medication request and consent concepts to appropriate FHIR resources/profiles.
- Validate payloads against the official guide and test sandbox where appropriate.
- Establish terminology, coding, identity matching and duplicate-record resolution rules.
- Do not claim conformance until implementation is tested and formally assessed.

## 8. Reliability and operations

- Use managed PostgreSQL, encrypted object storage, secure queues and separate environments.
- Implement automated backups, restore tests, disaster recovery and defined RPO/RTO.
- Add monitoring, alerting, structured logs, tracing and uptime checks.
- Define provider availability, on-call escalation, support staffing and service-level agreements.
- Load test appointment booking, notifications and video token issuance.
- Conduct accessibility and usability testing in Bangla and English, including low-end Android devices.
- Establish a controlled release process and rollback plan.

## 9. Launch gates

Do not launch real clinical services until all of the following are signed off:

- Legal and regulatory review
- Clinical governance approval
- Doctor credential verification process
- Privacy and security assessment
- Data hosting and residency assessment
- Production authentication and access controls
- Clinical consent and record workflow
- Emergency and referral protocols
- Payment and refund reconciliation
- Partner due diligence
- Security testing and incident response
- Customer support and grievance operations
