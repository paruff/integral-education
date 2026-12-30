> Load with: "gitops skill" in your prompt
> Example: "Use the gitops skill to implement this feature."

# GitOps Skill

## Core Principle
`main` is the single source of truth. Nothing is deployed, configured, or
considered "live" unless it is a committed, merged change in git — no
hand-edited deploy artifacts, no manual GitHub Pages uploads, no config
changed by clicking in the GitHub UI without a matching PR.

## Reconciliation Path
```
PR opened → ci-quality.yml (build + validate) → human/CODEOWNERS review
   → merge to main → deploy-gh-pages.yml (auto build + publish)
```
- `deploy-gh-pages.yml` triggers only on push to `main` (or manual
  `workflow_dispatch`). It is the *only* path that publishes to GitHub
  Pages — never push directly to the `gh-pages` output.
- `ci-quality.yml` runs on every PR and every push to `main`; treat a red
  run as blocking, not advisory.

## Non-Negotiables
- No direct commits to `main` — every change lands via PR (see the
  `pr-contract` skill for review/size rules).
- No force-push, no history rewrite, on `main` or any shared branch.
- No skipped hooks (`--no-verify`) and no bypassed CI checks to land a change faster.
- Roll forward, don't hand-patch: fix a bad `main` with a revert commit or a
  new PR, never by editing deployed output or repo state out-of-band.
- Config-as-code: workflow, dependency (`dependabot.yml`), and repo-policy
  changes go through the same PR + review path as content changes — never
  edited only in repo settings.
- Commits stay small and mapped to one intent (see `pr-contract` skill);
  this keeps `git revert` safe and reconciliation diffs legible.

## Known Gap (flag, don't silently fix)
`main` is protected by two active repository rulesets (read 2026-12-30; re-read
before relying on this):

| Ruleset | Rules on `main` | Bypass |
|---|---|---|
| `main-1` | No deletion, no non-fast-forward, required check `Gitleaks` | None |
| `main-2` | Required checks `Build And Validate`, `Protocol Guardrails`, `CodeQL`, `NPM Audit`, `Dependency Review`; pull request with 1 approving review; `require_extra_approval_for_unattributed_changes` on | Repository admin role, always |

**The gap:** an admin, or anything using an admin's token, can bypass all of
`main-2`: push to `main` without a PR, or merge without the review or those
five checks. `main-1` still applies. A PR author can't approve their own PR, so
a PR opened under an admin's account needs someone else's approval or this
bypass. The bypass does not relax the Non-Negotiables above: agents don't use
it, and a human merges.

Not required by either ruleset: a branch up to date with `main`, a code owner
review, a new approval after later pushes, or resolved review threads.

Check the rules with:
```
gh api repos/paruff/integral-education/rules/branches/main   # rules in force; no bypass list
gh api repos/paruff/integral-education/rulesets              # ruleset ids
gh api repos/paruff/integral-education/rulesets/<id>         # one ruleset, with bypass_actors
```
`branches/main/protection` reports classic branch protection, not rulesets.
Changing a ruleset is a repo-settings change: surface it to a human, don't
toggle it unasked.
