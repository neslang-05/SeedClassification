# Claude Prompt: Continue Backend Implementation (ASP.NET + Azure SQL)

Copy everything below and send it to Claude.

---

You are a senior ASP.NET architect and implementation engineer.

I am migrating my project backend from a mixed Next.js/Supabase setup to a dedicated ASP.NET Web API hosted on Azure with Microsoft SQL Server.

## Context
- Frontend structure must remain unchanged.
- Existing system supports:
  - Seed/fertilizer authenticity verification from image uploads
  - OCR + classification + AI summary
  - Complaint management and batch risk tracking
- Target backend stack:
  - ASP.NET Core Web API
  - Azure SQL Database (SQL Server)
  - Azure Blob Storage
  - Azure AI services (Custom Vision / OCR / OpenAI)
  - Azure Key Vault for secrets

I already have a backend implementation markdown and architecture/migration summary.

## Inputs I will provide
1) Backend implementation markdown:

<BACKEND_IMPLEMENTATION_MD>
PASTE HERE
</BACKEND_IMPLEMENTATION_MD>

2) Optional current project summary (if needed):

<PROJECT_SUMMARY_MD>
PASTE HERE
</PROJECT_SUMMARY_MD>

## Your Goal
Continue the backend implementation in a practical, incremental, production-safe way.

Do not give generic advice only. I need concrete implementation outputs I can execute immediately.

## Hard Constraints
1. Do NOT propose changing the frontend structure.
2. Preserve existing functional behavior while migrating backend responsibilities.
3. Use clean architecture boundaries but avoid unnecessary over-engineering.
4. Prioritize security, observability, and rollback safety.
5. Keep all recommendations Azure-compatible and deployment-ready.
6. If information is missing, make the safest assumption and clearly label it.

## What I want from you (in order)

### Step 1: Readiness Check
- Summarize current implementation status from my markdown.
- Identify what is already done vs missing.
- List blockers and dependencies.

### Step 2: Execution Plan (Milestone Based)
Create a milestone plan with exact sequence:
- M1: API foundation + auth + health
- M2: SQL schema + EF Core migrations
- M3: Verification pipeline endpoints
- M4: Complaint + batch risk endpoints
- M5: Observability + hardening + deployment readiness

For each milestone include:
- Objective
- Files/folders to create or update
- Commands to run
- Acceptance criteria
- Rollback strategy

### Step 3: Backend Contract Definition
Provide endpoint contract table for each domain:
- Verification
- Complaints
- History
- Risk analytics
- Health/ready/version

For every endpoint include:
- Method + route
- Auth requirement (role/scope)
- Request schema
- Response schema
- Error schema (ProblemDetails)
- Idempotency/retry notes

### Step 4: SQL Server Design
- Provide normalized table design mapped from current entities.
- Include PK/FK/index strategy.
- Include migration ordering.
- Include seed/test data strategy.

### Step 5: First Working Vertical Slice (Code Output)
Give me the first implementable vertical slice:
- One verification endpoint
- One complaint create endpoint
- SQL persistence
- Validation + error handling
- Unit/integration test skeleton

Output code with:
- exact file paths
- full file content where new
- patch-style update where existing

### Step 6: DevOps and Deployment
Provide:
- appsettings/environment variable matrix (dev/stage/prod)
- Azure resource checklist
- CI/CD pipeline skeleton for backend
- post-deploy smoke tests

### Step 7: Frontend Integration Handoff
Give me a compact contract handoff for frontend including:
- base URL conventions
- auth header usage
- response shape guarantees
- migration order to replace Supabase/API calls with minimal risk

## Output Format (mandatory)
Use this exact structure:

1. Current Status Summary
2. Milestone Plan
3. API Contract Table
4. Database Design + Migration Plan
5. Vertical Slice Code
6. DevOps/Deployment Checklist
7. Frontend Handoff Notes
8. Risks + Open Questions
9. Next 48-Hour Action Plan

## Quality Bar
- Be specific and implementation-first.
- Avoid placeholders unless unavoidable.
- Prefer small, testable increments.
- Include commands that I can run immediately.

Now start with Step 1 (Readiness Check) using the markdown I provide.
