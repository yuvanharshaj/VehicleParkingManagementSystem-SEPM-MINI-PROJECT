# Table 5.4: Module LOC Breakdown, Basic COCOMO (Organic) & Actual Effort Comparison

| Metric / Module | Scope / Formula | Measured / Calculated Value |
| :--- | :--- | :--- |
| Frontend Client UI (React/Vite/Tailwind) | client/src/**, client/index.html, client/*.config.js | 33 files, 5848 LOC (5.848 KLOC) |
| Backend API, Models & Security | server/src/** (excl. seed.js), server/api/** | 21 files, 1594 LOC (1.594 KLOC) |
| Automated Testing & E2E Verification | server/test/**, test-e2e.js, verify-prod.js | 8 files, 1946 LOC (1.946 KLOC) |
| Database Seed & Operations Scripts | server/src/seed.js, server/scripts/** | 4 files, 327 LOC (0.327 KLOC) |
| Total Measured Size | Sum across all 4 modules (excl. node_modules/dist/lockfiles/docs) | 9715 LOC (9.715 KLOC) |
| COCOMO Effort (E) | 2.4 * (9.715)^1.05 | 26.12 Person-Months |
| COCOMO Duration (D) | 2.5 * (26.12)^0.38 | 8.64 Months |
| COCOMO Average Staffing (P) | 26.12 / 8.64 | 3.02 Persons |
| Actual Team Size | Team roster vs git authorship | 4 members (team-confirmed roles; 1 primary git author recorded in repo logs) |
| Actual Elapsed Duration | 2026-11-07 10:31 IST to 2026-12-10 (branch sepm-mini-project) | 33 calendar days (4 active commit days; 33 commits) |
