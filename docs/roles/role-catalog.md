---
type: Reference
title: Crew Role Catalog
description: Complete specification of crew-route and the 7 context-driven roles (architect, designer, planner, coder, reviewer, security-auditor, docs-steward).
status: stable
tags: [roles, skills, planner, coder, architect, designer, reviewer, security, docs]
generated:
  by: crew/0.2.3
  at: "2026-12-13T02:02:31Z"
stale_after: "2027-06-13T02:02:31Z"
---

# Crew Role Catalog

Crew ships **8 multi-harness skills** (`skills/*/SKILL.md`) surfaced automatically on `crew.helms.ai` via read-only `deploy.config.json` `docs.mounts`:

| Stage | Skill | Backend | Core Responsibility |
| :--- | :--- | :--- | :--- |
| Router | `crew-route` | Native + MCP | Classifies context signals and builds sequential/parallel `RoleRoutingSlip` trees. |
| Stage 1 (parallel) | `crew-architect` | Native | Enforces GoF, EIP, Atomic Design layering, ADRs, and strict `lib/core` vs `lib/runtime` boundaries. |
| Stage 1 (parallel) | `crew-designer` | **Claude Opus Delegate** | Always invokes `crew_delegate_designer` (`claude -p --model opus`) combining Mobbin MCP, `frontend-design`, Hallmark v2.0.0, and `@helms-ai/tokens` + `@helms-ai/ui`. |
| Stage 2 | `crew-planner` | Native | Synthesizes hub rules, architecture blueprints, and design specs into phased `ExecutionPlan` deliverables. |
| Stage 3 | `crew-coder` | Native | Implements approved plans using browser-native strict TS, GoF/EIP discipline, regression tests, and same-commit docs parity. |
| Stage 4 (parallel) | `crew-reviewer` | Native | Audits diffs against plans, strict TS invariants, GoF/EIP coupling, and test assertions. |
| Stage 4 (parallel) | `crew-security-auditor` | Native | Verifies zero secret/personal-path leaks, SHA-256 pinning, `vendor.json` hygiene, and safe subprocess/MCP handling. |
| Stage 4 (parallel) | `crew-docs-steward` | Native | Enforces OKF 0.2 frontmatter, `docs/log.md`, `site/plugin.site.json` parity, and `.githooks/pre-commit` compliance. |

## Site deployment audits

For Helms AI plugin sites, the security auditor checks GitHub Actions secret names and repository access. Public sites on GitHub Free use selected organization grants. Private and personal sites keep credentials in their own repositories. A local secret with the same name overrides a shared value, so flag it for owner review.

Check that only the production Wrangler step on `main` receives Cloudflare credentials. Builds use the workflow token for package reads. Verify Dependabot package access and each GitHub App installation separately. Report gaps without copying credentials.

## Related Documentation

- Deep-dive into the Opus bridge in [Claude Opus Designer Delegation](designer-opus-delegation.md).
- Inspect rule precedence in [Rulebook Hub Compilation](../architecture/rulebook-compilation.md).
