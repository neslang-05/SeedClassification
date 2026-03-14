# Project Summary and Backend API Migration Plan

## 1) Executive Summary

Fake Seed Detection is a Next.js application focused on seed/fertilizer authenticity verification and complaint handling, supported by Azure AI services.

The current implementation combines frontend + server actions with direct integrations to:
- Supabase (data/auth)
- Azure Custom Vision (classification)
- Azure Computer Vision (OCR)
- Azure OpenAI (farmer-friendly AI summary)

### Migration Goal
Move backend responsibilities to a dedicated **ASP.NET Web API** hosted on **Azure**, with **Microsoft SQL Server** as the primary transactional database, while **keeping the current frontend structure intact**.

---

## 2) Current Project Snapshot

## Product Capabilities
- Image-based verification of seed packets/fertilizer packaging
- AI summary and interpretation for farmer-friendly outcomes
- Complaint lifecycle for suspicious/fake product batches
- Officer-facing risk visibility and complaint monitoring

## Current Stack
- Frontend: Next.js 16 + React 19 + TypeScript + Tailwind
- Runtime logic: Next.js server actions + API routes
- Data/auth: Supabase
- AI: Azure Custom Vision, Azure Computer Vision, Azure OpenAI
- Tests: Jest

## Notable Current Integration Points
- `src/app/actions/guest-verification.ts`
  - Processes uploaded image(s)
  - Calls Azure Custom Vision directly
  - Calls AI interpreter for synthesized summary
- `src/lib/supabase/client.ts`
  - Browser Supabase client setup from `NEXT_PUBLIC_SUPABASE_*`
- `src/types/packet-verification.ts`
  - Verification request/response contracts, OCR/classification structures
- `src/types/complaints.ts`
  - Complaint and batch-risk contracts used by UI/data flows
- `supabase/migrations/*`
  - Existing schema and RLS policy evolution for complaints/verification history

---

## 3) Target Architecture (High Level)

## Core Principle
Frontend UX and page/component structure remain unchanged. The backend boundary changes.

## Target Flow
1. Client uploads image(s) in current Next.js UI
2. Frontend calls ASP.NET API endpoints (instead of direct Supabase / direct AI service calls)
3. ASP.NET API orchestrates:
   - Validation
   - Storage handling
   - Azure AI calls (OCR, classification, summary)
   - SQL persistence
4. API returns normalized response DTOs used by existing frontend screens

## Target Services
- Web/API: ASP.NET Core Web API (Azure App Service or Container Apps)
- Database: Azure SQL Database (Microsoft SQL Server)
- File/Image storage: Azure Blob Storage
- Secrets: Azure Key Vault
- Monitoring: Application Insights + Log Analytics

---

## 4) What Moves to ASP.NET API

## Business Logic to Centralize
- Guest/farmer image processing and aggregated verdict logic
- AI orchestration (Custom Vision/OCR/OpenAI synthesis)
- Complaint write/read/update workflows
- Batch risk computation and officer analytics aggregation
- Authorization and role-based access decisions

## What Stays in Frontend
- UI components, pages, and routing structure
- User interactions and state management
- Local validation and display logic
- Calling backend APIs via typed HTTP client

---

## 5) Migration Strategy (Phased Cutover)

## Phase 0 — Alignment and Contract Freeze
**Outcome:** A stable integration contract before code migration.
- Finalize OpenAPI/Swagger for all required endpoints
- Freeze response DTOs for verification, AI summary, complaints, history
- Agree auth model (JWT or Azure Entra ID)
- Publish environment matrix (local/dev/staging/prod)

## Phase 1 — Build API Foundation
**Outcome:** Deployable backend skeleton with health and auth.
- Create ASP.NET solution structure (Controllers/Services/Repositories)
- Add `/health` and `/ready` endpoints
- Add centralized error format (ProblemDetails)
- Configure CORS for frontend origins
- Deploy initial API to Azure (dev)

## Phase 2 — Data Layer Migration to SQL Server
**Outcome:** SQL schema replaces Supabase dependency.
- Translate Supabase schema to SQL Server tables/constraints/indexes
- Introduce EF Core migrations (or migration scripts)
- Implement complaint + verification repositories
- Add audit fields and role-safe data access

## Phase 3 — Verification and AI Endpoints
**Outcome:** End-to-end verification available via API.
- Implement image ingestion endpoint(s)
- Move classification + OCR + AI synthesis calls into API services
- Persist technical + simplified results in SQL
- Return frontend-compatible verification DTO

## Phase 4 — Complaint and Risk Endpoints
**Outcome:** Officer/farmer complaint workflows API-backed.
- Implement complaint create/list/detail/update endpoints
- Implement batch risk summary endpoints
- Enforce role-based access in API

## Phase 5 — Frontend Integration Switch
**Outcome:** Frontend uses API without structural rewrite.
- Introduce shared typed API client in Next.js
- Replace Supabase data paths with API calls per feature
- Replace direct AI/server-action orchestration calls with API endpoints
- Keep current page/component hierarchy unchanged

## Phase 6 — Cutover and Stabilization
**Outcome:** Production traffic served by new backend.
- Deploy to staging and run contract/integration tests
- Execute production cutover using feature flags
- Observe telemetry, error rates, response latency
- Disable obsolete Supabase-dependent paths after validation window

---

## 6) API Contract Areas Required from Backend Team

The backend team should provide complete details for these endpoint domains:

1. **Verification APIs**
   - Upload/process image(s)
   - Return technical predictions + simplified AI summary
2. **Complaint APIs**
   - Create/list/detail/update complaint
3. **History APIs**
   - Verification history with pagination/filtering
4. **Risk/Analytics APIs**
   - Batch-level risk aggregates for officer dashboard
5. **System APIs**
   - Health/readiness/version metadata

For each endpoint: method, URL, auth, request schema, response schema, error schema, idempotency/retry guidance.

---

## 7) Data Migration Plan (Supabase → SQL Server)

## Scope
- Product complaints
- Batch risk data
- Verification history and AI result artifacts

## Approach
1. Define SQL schema equivalent to current core entities
2. Export existing Supabase data snapshots
3. Transform to SQL-compatible format
4. Import to Azure SQL in staging first
5. Validate row counts, integrity, and key joins
6. Re-run verification/complaint business checks
7. Promote to production data migration window

## Validation Checks
- Row-count parity by table
- Nullability and enum/value integrity
- Complaint-to-user and complaint-to-batch relationship integrity
- Historical timestamps preserved

---

## 8) Frontend Change Plan (Minimal Structural Impact)

## Required Code Changes
- Add API base URL config (e.g., `NEXT_PUBLIC_BACKEND_API_URL`)
- Add typed HTTP client wrapper
- Replace Supabase read/write calls with API service methods
- Keep all page routes and components as-is

## Recommended Sequence
1. Integrate verification endpoints first
2. Integrate complaint endpoints second
3. Integrate history/analytics endpoints third
4. Remove Supabase runtime dependencies only after successful cutover

---

## 9) DevOps and Environment Transition

## Environments
- **Local:** local frontend + local or dev API + dev SQL/AI services
- **Dev/Staging:** isolated Azure resources per environment
- **Prod:** locked configuration with monitoring/alerts

## CI/CD Streams
- Frontend pipeline (build/test/deploy)
- Backend pipeline (build/test/migrate/deploy)
- Database migration pipeline (ordered, reversible)

## Operational Requirements
- Key Vault-backed secret management
- CORS + TLS enforced
- API telemetry and distributed tracing
- Deployment rollback plan for app and DB

---

## 10) Risk Register and Mitigation

1. **Contract mismatch risk**
   - Mitigation: OpenAPI-first and generated TypeScript client/types
2. **Data migration inconsistency**
   - Mitigation: staged dry runs + reconciliation scripts
3. **Latency increase from central orchestration**
   - Mitigation: async processing where needed, caching, and endpoint tuning
4. **Cutover instability**
   - Mitigation: feature flags, canary release, fast rollback
5. **Auth/CORS errors during switch**
   - Mitigation: pre-cutover checklist + smoke tests per environment

---

## 11) Definition of Done for Migration

Migration is complete when all are true:
- Frontend verification flow fully served by ASP.NET API
- Frontend complaints and risk dashboard fully served by ASP.NET API
- No runtime read/write dependency on Supabase in production paths
- SQL Server is source of truth for operational data
- Monitoring dashboards and alerts are active
- Runbooks exist for deployment, rollback, and incident response

---

## 12) Immediate Action Checklist (Next 1–2 Weeks)

## Week 1
- Finalize backend API contracts and auth decisions
- Provision Azure API + SQL + Key Vault (dev)
- Deliver initial `/health` and auth-protected sample endpoint

## Week 2
- Implement verification API (image → classification/OCR/summary)
- Integrate frontend verification calls to API in a feature-flagged path
- Validate E2E flow in staging-like environment

---

## 13) Suggested Ownership Split

## Backend Developer
- ASP.NET API design and implementation
- SQL schema, migrations, and data-layer services
- AI service orchestration, secrets, auth, and observability

## Fullstack/DevOps (You)
- Frontend integration and migration sequencing
- Environment wiring, CI/CD coordination, cutover planning
- Quality gates, smoke tests, and rollback readiness

---

## 14) Final Recommendation

Adopt a **strangler migration**: switch feature-by-feature behind flags, preserve current UI structure, and avoid a big-bang rewrite. This minimizes delivery risk and keeps the team shipping while the backend modernizes.
