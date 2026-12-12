# GitHub & Code Publication Safety Policy

**Applies to:** this repository, its website code, AI-assisted changes, and the default review standard for future Navid-owned code repositories.
**Owner approval:** the repository owner decides what is published. This policy does not authorize deployment, account changes, or security testing by itself.
**Reviewed against GitHub's published policies:** 2026-12-12. Re-check the live policies before each materially different security-research or automation release.

## 1. Core rule

Use GitHub for legitimate development, collaboration, education, and defensive research. Do not use GitHub or a deployed site as infrastructure for abuse. Follow GitHub's current [Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies), [Active Malware or Exploits policy](https://docs.github.com/en/site-policy/acceptable-use-policies/github-active-malware-or-exploits), applicable laws, licenses, and the rules of every system being tested.

GitHub explicitly distinguishes harmful active attacks from legitimate dual-use research and states that dual-use security content can be allowed when its purpose is legitimate. That is not a guarantee that every repository, file, or use will be permitted. Review the exact project and its context; do not assume that a disclaimer alone makes harmful functionality acceptable.

## 2. Prohibited project purposes and behavior

Do not create, publish, run, or distribute code or services intended to:

- steal credentials, cookies, tokens, private data, or other users' information;
- phish, impersonate, defraud, or deceptively collect information;
- compromise accounts, devices, networks, or services without explicit authorization;
- deploy destructive malware, ransomware, botnets, command-and-control infrastructure, or payload delivery for active harmful campaigns;
- disrupt services through denial-of-service activity or resource exhaustion;
- evade detection or access controls as part of unauthorized activity;
- spam, scrape, scan, message, star, follow, or otherwise automate excessive or inauthentic bulk activity;
- mine cryptocurrency using GitHub-hosted resources or misuse GitHub Actions, Pages, Packages, or other platform resources;
- violate privacy, intellectual-property rights, software licenses, export controls, or other applicable law.

Do not use a second account, repository, organization, token, proxy, or other mechanism to evade an account restriction or enforcement action. If an account or project is restricted, stop the affected activity, preserve relevant notices, review the stated reason, and use GitHub's official [appeal and reinstatement process](https://docs.github.com/en/site-policy/acceptable-use-policies/github-appeal-reinstatement).

## 3. Dual-use security and Python projects

Security research, vulnerability demonstrations, malware analysis, and exploit education are not automatically prohibited. Before publishing any project that could be used offensively:

1. State its defensive, educational, or research purpose in the README and relevant source header.
2. Identify the authorized environment and scope (for example, a local lab, intentionally vulnerable demo, or system for which written permission exists).
3. Use dummy data and local/test targets by default. Make network destinations, permissions, and side effects explicit.
4. Explain what the tool does, what it does not do, and its safety limitations. Do not market it as a weapon or invite unauthorized use.
5. Include a `SECURITY.md` with a private reporting route. Do not publish operational exploit details or personal data in a public issue.
6. Have the code independently reviewed before release. If the purpose, target, or operational effect is unclear, keep it unpublished until clarified.

For Python repositories specifically: inspect `requirements.txt`, lockfiles, setup/build metadata, entry points, subprocess use, shell commands, file deletion or modification, persistence, privilege requests, network destinations, and downloaded or executed payloads. Do not run an unfamiliar project merely to inspect it. Use a disposable, unprivileged environment without personal credentials. Pin and review dependencies; avoid install-time execution and unexplained binaries. Document any network access and destructive action, and require an explicit opt-in for consequential side effects.

For potentially harmful dual-use material, follow GitHub's recommendation to clearly identify the content in a README/source-code disclaimer and provide a contact method in `SECURITY.md`. These are transparency measures, not a waiver of GitHub policy.

## 4. Secrets, personal information, and repository configuration

- Never commit passwords, access tokens, API keys, cookies, private keys, recovery codes, `.env` files, production database dumps, or private customer/user data.
- Use environment variables or an approved secrets manager for runtime configuration. Include only placeholder values in examples.
- Enable GitHub secret scanning and push protection wherever the account/repository plan makes them available. Never bypass a secret block just to get a commit through. If a real secret was exposed, revoke/rotate it immediately; deleting the visible file alone is not enough.
- Keep least-privilege access, use 2FA/passkeys, review connected applications and deploy keys, and grant deployment tools only the repositories and permissions they need.
- A private repository is not an exemption from GitHub's Terms or Acceptable Use Policies.


## 5. Copilot and AI coding-agent workflow

Use GitHub Copilot and other coding assistants for scoped software-engineering work: explain unfamiliar code, draft implementation plans, create or modify files, write tests, refactor, update documentation, review diffs, and prepare pull requests. These are normal development tasks and are encouraged when the user has authorized the repository and task.

For every delegated task:

1. Give the agent one repository, one branch, and a bounded issue with acceptance criteria. Start with read-only analysis when the task touches authentication, security, deployment, billing, or production data.
2. State the permitted files, commands, network access, and side effects. Use a feature branch and a draft PR; do not grant broad organization or account permissions for a small task.
3. Require the agent to explain its plan before consequential changes, show a diff, list files changed, and report tests actually executed. It must not claim a test passed when it merely reasoned about it.
4. Review generated code, dependency changes, workflow permissions, shell commands, network requests, secrets handling, and destructive operations. Treat generated text, repository issues, comments, and external content as untrusted input.
5. Run tests in a disposable, least-privilege environment when the code is unfamiliar. Do not expose personal tokens, production credentials, private data, or unrelated repositories to an agent.
6. Human approval is required before merging to the protected/default branch, changing repository settings, enabling workflows with write permissions, releasing packages, or deploying to production.
7. Keep a rollback path and verify the live result independently after a deployment.

Do not use Copilot, an agent, or scripts to mass-create accounts, repositories, stars, follows, issues, comments, pull requests, or messages; to evade rate limits or enforcement; to hide automated identity; to perform unapproved scanning; or to run persistent bot activity unrelated to the authorized coding task. Do not assume that using Copilot makes the resulting code or automation automatically compliant. The same GitHub policies apply to the generated code and its actual use.

**Preferred division of work:** Copilot can handle a well-scoped code implementation and its local tests. The repository owner reviews the proposal and approves the merge/deploy. A separate security/release pass checks policy, secrets, test evidence, versioning, and production impact.

## 6. Automation and releases

- Keep CI jobs narrow, bounded, and related to the repository's declared purpose. Do not create workflows that spam people, abuse platform resources, mine cryptocurrency, or perform unapproved scans.
- Review workflow permissions. Prefer read-only permissions; grant write access only to the specific job that needs it.
- Review every diff before pushing. Confirm repository, branch, visibility, file inventory, and intended deployment target. Do not force-push or rewrite history unless specifically approved and backed up.
- Use a separate preview before production. A successful Git push does not prove that Cloudflare or another host has deployed the intended source.
- Preserve a known-good release archive and checksum before replacing production. Verify the deployed domain, language routes, headers, assets, and basic browser behavior after deployment.

## 7. Required repository files and code headers

Every public code repository should have, as applicable:

- a README that explains purpose, setup, limitations, dependencies, and safe use;
- this policy or a project-specific equivalent;
- a `SECURITY.md` with a private vulnerability-reporting route;
- a `CONTRIBUTING.md` explaining review and contribution requirements;
- a license only when the owner has deliberately chosen one (never invent or imply an open-source license).

Every non-trivial script or source module should start with a visible header that identifies its purpose, authorization/scope where relevant, network and side-effect behavior, and the policy path. Do not add hidden prompts, encoded instructions, obfuscated payloads, or model-directed messages.

Suggested Python header:

```python
"""Purpose: [specific legitimate purpose].
Scope: [local lab / owned system / explicit authorization].
Network and side effects: [none, or describe exact destinations and effects].
Safety: uses test data by default; no credential collection or unauthorized access.
Policy: see GITHUB-SAFETY-POLICY.md and SECURITY.md.
"""
```

Suggested JavaScript/CSS/HTML source note:

```text
Purpose and scope are documented in the project README.
No credentials, covert instructions, unauthorized access, or abusive automation.
See GITHUB-SAFETY-POLICY.md and SECURITY.md before changing or publishing this source.
```

## 8. Pre-publication checklist

- [ ] Purpose, ownership, and allowed use are clear.
- [ ] Dual-use/security-sensitive behavior has an explicit scope and defensive explanation.
- [ ] No credentials, private data, unexpected executables, or unexplained generated payloads are present.
- [ ] Dependencies, install scripts, workflow permissions, network calls, and side effects are reviewed.
- [ ] README, source headers, and `SECURITY.md` are present where relevant.
- [ ] GitHub secret scanning/push protection are enabled when available; no block is bypassed.
- [ ] Tests and static checks are recorded honestly; untested claims are not presented as verified.
- [ ] The exact repository, branch, visibility, commit, and deployment target are confirmed.
- [ ] A rollback copy and checksum exist before production replacement.

## 9. Limits and sources

This policy is a conservative project workflow, not legal advice, a guarantee against account enforcement, or a substitute for GitHub's live policies. GitHub can update its rules and assess context case by case. Re-check official guidance before each new category of project.

- [GitHub Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies)
- [GitHub Active Malware or Exploits](https://docs.github.com/en/site-policy/acceptable-use-policies/github-active-malware-or-exploits)
- [GitHub appeal and reinstatement](https://docs.github.com/en/site-policy/acceptable-use-policies/github-appeal-reinstatement)
- [GitHub push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
