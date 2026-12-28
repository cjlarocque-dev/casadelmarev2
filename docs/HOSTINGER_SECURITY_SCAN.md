# Hostinger Security Scan Integration

Automates checking Hostinger's malware/vulnerability scan results via the
[Hostinger API](https://developers.hostinger.com) and flags anything that
still needs attention.

## What this does — and doesn't do

Hostinger's Web/Cloud hosting plans run an automatic malware scanner
(Imunify) that detects and, where possible, quarantines or cleans malicious
files on its own. The Hostinger API only exposes **read** endpoints for this
scanner:

- `GET /api/hosting/v1/accounts/{username}/malware/overview` — detection
  counts and scanner status
- `GET /api/hosting/v1/accounts/{username}/malware/files` — individual
  detections with path, classification, and status (`detected`,
  `quarantined`, `cleaned`, `already_removed`)

**There is no "repair" endpoint.** This integration polls those endpoints on
a schedule and opens a GitHub issue whenever there's a detection still in
`detected` status (i.e. not yet auto-quarantined/cleaned). You then resolve
it manually — either let the scanner finish its job, or go into hPanel
(**Hosting → Security → Malware Scanner**) to review/remove the file
yourself.

Hostinger also runs a separate scanner for **Node.js hosting** that checks
installed npm packages against known CVE/GHSA advisories:

- `GET /api/hosting/v1/accounts/{username}/websites/{domain}/nodejs/vulnerabilities`
  — list of findings with package name, installed/fix version, severity,
  CVSS score, CVE/CWE IDs, and whether it's patchable
- `POST .../nodejs/vulnerabilities/patch` — **this one does fix things**: it
  asks Hostinger to open a GitHub pull request that bumps the affected
  package(s) to the fixed version

Auto-patching only works if the **Hostinger GitHub App has write access to
this repo** (hPanel → your website → **Git**). That's a one-time manual
connection in hPanel — it can't be granted via API token alone. If it isn't
connected, the patch call fails gracefully and the script just reports the
findings instead.

## Setup

### 1. Create a Hostinger API token

1. Log into [hPanel](https://hpanel.hostinger.com)
2. Go to **Account → API**
3. Create a token (optionally with an expiry)

### 2. Find your hosting account username

This is the `u123456789`-style username shown in hPanel for your hosting
account (also visible in your SSH/FTP credentials).

### 3. Add repository secrets

In GitHub: **Settings → Secrets and variables → Actions → New repository secret**

| Secret | Value |
|---|---|
| `HOSTINGER_API_TOKEN` | The token from step 1 |
| `HOSTINGER_USERNAME` | The username from step 2 |
| `HOSTINGER_DOMAIN` | The website domain to check for Node.js CVE vulnerabilities (e.g. `familybeachtrips.com`) |

### 4. Done

The workflow at `.github/workflows/hostinger-security-scan.yml` runs daily
(13:00 UTC) and can also be triggered manually from the **Actions** tab
("Hostinger security scan check" → **Run workflow**).

- If unresolved detections are found, it opens/updates a GitHub issue
  labeled `security, hostinger-scan` with the details.
- If everything is clear, it closes that issue automatically.
- If `HOSTINGER_DOMAIN` is set, it also checks Node.js package
  vulnerabilities and (when the GitHub App connection above is in place)
  attempts to auto-patch anything marked patchable.

## Related: code & dependency vulnerability scanning

This covers the hosting/server-side malware scanner. The app's own code and
dependencies are additionally covered by:

- **Dependabot** (`.github/dependabot.yml`) — weekly alerts/PRs for
  vulnerable npm packages and GitHub Actions.
- **`npm audit` workflow** (`.github/workflows/dependency-audit.yml`) — runs
  on every push/PR to `main` and weekly; fails on high/critical severity.
- **CodeQL** (`.github/workflows/codeql.yml`) — static analysis for security
  bugs in the JavaScript/TypeScript source, on every push/PR to `main` and
  weekly.

Findings from these show up under the repo's **Security** tab (Dependabot
alerts, code scanning alerts) and as failing checks on pull requests.

## Running it locally

```bash
HOSTINGER_API_TOKEN=xxx HOSTINGER_USERNAME=u123456789 HOSTINGER_DOMAIN=familybeachtrips.com \
  HOSTINGER_AUTO_PATCH=true node scripts/check-hostinger-security.mjs
```

Exits with a non-zero status if unresolved detections exist.
