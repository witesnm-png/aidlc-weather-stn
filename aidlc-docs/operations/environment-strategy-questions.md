# Environment Strategy Questions

## Question 1: Deployment Targets
What are the deployment targets for this application?

A) Cloud containers only (ECS/Kubernetes/Cloud Run)
B) On-premises servers (bare metal/VM)
C) Hybrid (cloud containers + on-premises)
D) Serverless (Lambda/Functions/App Runner)
E) Other (please describe)

[Answer]: A

---

## Question 2: Environment Strategy
How many environments do you need?

A) 2 environments (staging + production)
B) 3 environments (staging + UAT + production)
C) 4+ environments (dev + staging + UAT + production)
D) Other (please describe)

[Answer]: A

---

## Question 3: Branch Strategy
How should branches map to environments?

A) GitFlow (main=prod, develop=staging, release/*=UAT)
B) Trunk-based (main=prod, staging branch, feature branches)
C) Branch-per-environment (staging branch → staging, uat branch → UAT, main → prod)
D) Other (please describe)

[Answer]: B

---

## Question 4: Deployment Automation
What level of CI/CD automation is needed?

A) Full automation (push-to-deploy for staging, approval gate for production)
B) Semi-automated (manual trigger, automated execution)
C) Manual with scripts (documented manual steps)
D) Other (please describe)

[Answer]: C

---

## Question 5: Database Strategy
How should database schema/seed data be managed across environments?

A) ORM migrations (EF/Alembic/Flyway — code-first, versioned)
B) SQL scripts (manually managed, versioned in repo)
C) Auto-migration on app startup (dev/staging only, manual for prod)
D) Other (please describe)

[Answer]: C

---

## Question 6: Stage 3 Simulation Scope
What should Stage 3 (local staging simulation) include?

A) Full architecture locally (DB engine container + app on matching machine + web server)
B) Partial simulation (only components that differ from Stage 2)
C) Other (please describe)

[Answer]: A
