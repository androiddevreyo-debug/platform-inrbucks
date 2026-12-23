# INRBucks Security & Compliance Policy

## 1. OWASP Alignment & Data Isolation

INRBucks enforces strict application security standards to protect consumer identity, prevent defamation abuse, and guarantee data privacy:

- **Private vs. Public Content Isolation**: Raw submitted text (`content`), author email addresses, and uploaded evidence are strictly restricted to authenticated `admin` and `moderator` sessions. Public APIs and server-rendered components consume only sanitized objects via `sanitizePublicSubmission()`.
- **Pre-Publication Human & Automated Moderation**: No consumer review, complaint, or brand response is published immediately upon submission. All items are staged in `UNDER_MODERATION` pending administrator review.
- **Role-Based Access Control (RBAC)**: Server-side permission verification is enforced across all API handlers.
- **Input Sanitization & Injection Protection**: Payload CMS parameterization protects against SQL injection, while Next.js React JSX rendering prevents XSS.

---

## 2. Statutory Compliance (India Jurisdiction)

- **Information Technology Act, 2000 & Intermediary Guidelines Rules, 2021**: Provides statutory Grievance Redressal Mechanism (`/grievance-redressal`) with acknowledgement within 24 hours and resolution within 15 days.
- **Digital Personal Data Protection Act, 2023 (DPDP Act)**: Consumer emails and contact details are collected strictly for service delivery and verification with clear consent checkboxes.
- **Consumer Protection Act, 2019 & Advertising Guidelines**: Paid advertisers cannot alter or suppress negative consumer reviews, ratings, or sentiment statistics. All promotional placements are labeled as "Sponsored" or "Advertisement".
