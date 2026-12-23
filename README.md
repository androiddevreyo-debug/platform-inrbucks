# INRBucks (inrbucks-anv) — MVP 1.1

> **"Real Experiences. Real Accountability."**

INRBucks is an independent consumer experience, review, complaint, feedback, and brand reputation intelligence platform designed for India. Built on a modular, TypeScript-first Next.js 15 App Router architecture with Payload CMS 3.0 and PostgreSQL (Neon).

---

## 🚀 Technology Stack

- **Framework**: Next.js 15 (App Router, Server Components by default)
- **CMS & Backend**: Payload CMS 3.0 (Payload Local API + REST)
- **Database**: PostgreSQL (Neon PostgreSQL managed DB adapter)
- **UI & Styling**: Tailwind CSS v4, Radix UI, Lucide Icons
- **Localization**: `next-intl` (English & Hindi default; extensible to Marathi and regional Indian languages)
- **Analytics**: Google Analytics 4 (PII-stripped, consent-aware tracking)
- **Moderation Engine**: Custom Multilingual Profanity Masking (English, Hindi, Hinglish) & Risk Classifier
- **Sentiment Intelligence**: Automated Sentiment Scoring with Minimum Sample Threshold Safeguards

---

## 📁 Repository Architecture

```
inrbucks-anv/
├── payload.config.ts            # Payload CMS Collections (Users, Brands, Submissions, BrandResponses, ModerationLogs, Advertisements, Grievances)
├── src/
│   ├── app/
│   │   ├── [locale]/            # Localized Next.js App Router Routes (/en, /hi)
│   │   │   ├── page.tsx         # Homepage (Hero, Trending Brands, Sentiment Highlights, Categories)
│   │   │   ├── brands/          # Brands Directory & Brand Profile Pages (/brands/[slug])
│   │   │   ├── reviews/         # Public Reviews Feed
│   │   │   ├── complaints/      # Public Complaints Tracker Feed
│   │   │   ├── submit/          # Write Review & Raise Complaint Submission Forms
│   │   │   ├── insights/        # Industry Consumer Sentiment Intelligence Dashboard
│   │   │   ├── advertise/       # Advertise with INRBucks Information & Inquiry
│   │   │   ├── grievance-redressal/ # Statutory Grievance Portal (India IT Act 2021)
│   │   │   ├── admin/           # Admin Authentication & Moderation Queue Console
│   │   │   └── (legal)/         # Terms, Privacy Policy, Content Policy, Community Guidelines
│   │   ├── api/                 # Secure Next.js Server API Routes (/api/submissions, /api/brands, /api/admin/moderation/[id])
│   │   ├── sitemap.ts           # Dynamic XML Sitemap Generator
│   │   └── robots.txt           # Crawler Instructions (disallows /admin and private endpoints)
│   ├── components/
│   │   ├── layout/              # Header, Footer, LanguageSwitcher
│   │   ├── ui/                  # Button, Card, Badge, Input, Textarea, Tabs
│   │   ├── sentiment/           # SentimentChart Gauge & Metrics
│   │   └── analytics/           # GoogleAnalytics Component
│   ├── lib/
│   │   ├── moderation/          # Multilingual Profanity Masking & Risk Detector Engine
│   │   ├── sentiment/           # Sentiment Classifier & Aggregate Telemetry Calculator
│   │   ├── security/            # Role Access Control & Public Data Sanitization Helper
│   │   └── data/                # Mock Seed Dataset
│   ├── i18n/                    # next-intl Request Configuration
│   ├── messages/                # Translation Dictionaries (en.json, hi.json)
│   └── middleware.ts            # Locale Detection & i18n Routing Middleware
└── README.md
```

---

## 🛡️ Core Moderation & Data Security Model

1. **Strict Data Isolation**:
   - Original consumer submissions (`content`) are stored privately in access-controlled database tables.
   - Raw submitted text is accessible **ONLY** by authorized super admins, moderators, and legal reviewers.
   - Public pages and public API routes only expose the profanity-masked version (`maskedContent`).

2. **Multilingual Profanity Masking**:
   - Supports English, Hindi (Devanagari), and Hinglish (transliterated profanity).
   - Preserves the first character and replaces remaining letters with asterisks (e.g. `f***ing`, `c******`).
   - Does NOT mask legitimate negative consumer feedback (e.g., "poor service", "terrible quality").

3. **Risk & Safety Classification**:
   - Automatically scans for phone numbers, email addresses, physical threats, and unverified criminal allegations.
   - Flags items in the admin moderation queue before approval.

4. **Minimum Sample Safeguard**:
   - Brand sentiment statistics enforce a minimum threshold (5 approved submissions) before displaying aggregated percentages.

---

## 🛠️ Local Setup & Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Copy the environment template:
   ```bash
   cp .env.example .env
   ```
   Configure `DATABASE_URL` with your Neon PostgreSQL connection string and `PAYLOAD_SECRET`.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Vercel & Neon Deployment Guide

1. **Database Setup (Neon)**:
   - Create a project on [Neon](https://neon.tech).
   - Copy the Pooled Connection String to `DATABASE_URL`.

2. **Deploy on Vercel**:
   - Import the GitHub repository into Vercel.
   - Add environment variables (`DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`).
   - Click **Deploy**.

3. **Post-Deployment Verification**:
   - Access `/admin/login` to log into the moderation console.
   - Verify localization switches between `/en` and `/hi`.
   - Submit a test review at `/submit/review` and approve it from `/admin/moderation`.
