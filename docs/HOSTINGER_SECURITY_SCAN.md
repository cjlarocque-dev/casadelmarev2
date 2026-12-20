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

### 4. Done

The workflow at `.github/workflows/hostinger-security-scan.yml` runs daily
(13:00 UTC) and can also be triggered manually from the **Actions** tab
("Hostinger security scan check" → **Run workflow**).

- If unresolved detections are found, it opens/updates a GitHub issue
  labeled `security, hostinger-scan` with the details.
- If everything is clear, it closes that issue automatically.

## Running it locally

```bash
HOSTINGER_API_TOKEN=xxx HOSTINGER_USERNAME=u123456789 node scripts/check-hostinger-security.mjs
```

Exits with a non-zero status if unresolved detections exist.
