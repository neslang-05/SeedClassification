# Claude Meta-Prompt: Make Claude Return a Prompt Only

Copy everything below and send it to Claude.

---

You are an expert Prompt Engineer.

Your job is to generate **one production-ready prompt** that I can use to continue backend implementation for my project migration.

## Important Output Rules
1. Return **only one final prompt**.
2. Do **not** include analysis, commentary, rationale, alternatives, or step-by-step explanation.
3. Do **not** include any text before or after the prompt.
4. The prompt must be in plain markdown text (no JSON).
5. The prompt must be directly copy-paste ready.

## Project Context to Use
- Frontend must remain unchanged in structure.
- Backend target: ASP.NET Core Web API on Azure.
- Database target: Microsoft SQL Server (Azure SQL).
- Services: Blob Storage, Azure AI (Custom Vision/OCR/OpenAI), Key Vault.
- Need incremental migration from existing mixed Next.js/Supabase backend behavior.

## Inputs to Embed as Placeholders in the Prompt
Your generated prompt must include these placeholders exactly so I can fill them later:
- `<BACKEND_IMPLEMENTATION_MD>`
- `<PROJECT_SUMMARY_MD>`
- `<CURRENT_BLOCKERS>`

## What the Generated Prompt Must Ask For
The prompt you generate should instruct the model to return:
1. Current status/readiness check (done vs missing)
2. Milestone execution plan (M1 to M5)
3. API contract table (verification, complaints, history, risk, health)
4. SQL Server schema + migration plan
5. First vertical slice code plan (one verification endpoint + one complaint endpoint)
6. DevOps/deployment checklist (env matrix + CI/CD + smoke tests)
7. Frontend integration handoff notes
8. Risks/open questions
9. Next 48-hour execution plan

## Additional Constraints for the Generated Prompt
- Must be implementation-first and concrete.
- Must preserve existing frontend structure.
- Must include acceptance criteria per milestone.
- Must include rollback guidance.
- Must prefer small, testable increments.
- Must avoid generic architecture-only advice.

## Required Structure of the Generated Prompt
The generated prompt must enforce this exact output structure from the target model:
1. Current Status Summary
2. Milestone Plan
3. API Contract Table
4. Database Design + Migration Plan
5. Vertical Slice Implementation Plan
6. DevOps/Deployment Checklist
7. Frontend Handoff Notes
8. Risks + Open Questions
9. Next 48-Hour Action Plan

Now generate the single final prompt only.
