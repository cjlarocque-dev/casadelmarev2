// Polls the Hostinger API for malware scan results on a Web/Cloud hosting account
// and reports any detections that have not yet been quarantined or cleaned.
//
// Hostinger's scanner (Imunify) auto-quarantines/cleans what it can; this script
// only surfaces what still needs manual attention. There is no "repair" endpoint
// for malware in the Hostinger API, so fixing a `detected` item means checking it
// in hPanel (Hosting > Security > Malware Scanner) or removing/patching the file
// yourself.
//
// Also checks the separate Node.js vulnerability scanner (npm package CVEs/GHSA
// advisories) for the configured domain, and can trigger Hostinger's own
// auto-patch (opens a GitHub PR) for anything it marks as patchable.
//
// Required environment variables:
//   HOSTINGER_API_TOKEN    - Bearer token from hPanel > Account > API
//   HOSTINGER_USERNAME     - hosting account username (e.g. u123456789)
// Optional:
//   HOSTINGER_DOMAIN       - Node.js website domain to check for CVEs (e.g.
//                            familybeachtrips.com). Skips the Node.js
//                            vulnerability check if unset.
//   HOSTINGER_AUTO_PATCH   - set to "true" to request Hostinger auto-patch any
//                            patchable Node.js vulnerabilities (requires the
//                            Hostinger GitHub App to have write access to this
//                            repo; configured in hPanel under Websites > Git).
//
// Exit code is non-zero when unresolved findings (malware or vulnerabilities)
// are found, so this can gate a CI job or trigger a notification step.

import fs from 'node:fs';
import process from 'node:process';

const API_BASE = 'https://developers.hostinger.com/api/hosting/v1';
const token = process.env.HOSTINGER_API_TOKEN;
const username = process.env.HOSTINGER_USERNAME;
const domain = process.env.HOSTINGER_DOMAIN;
const autoPatch = process.env.HOSTINGER_AUTO_PATCH === 'true';

if (!token || !username) {
  console.error('Missing HOSTINGER_API_TOKEN or HOSTINGER_USERNAME environment variables.');
  process.exit(2);
}

async function hostingerRequest(path, { method = 'GET', body } = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const responseBody = await response.text();
    throw new Error(`Hostinger API ${method} ${path} failed: ${response.status} ${responseBody}`);
  }

  return response.json();
}

async function checkMalware() {
  const overview = await hostingerRequest(`/accounts/${username}/malware/overview`);
  const detected = await hostingerRequest(`/accounts/${username}/malware/files?status=detected`);
  const findings = detected.data ?? detected ?? [];

  console.log('--- Hostinger malware scan overview ---');
  console.log(JSON.stringify(overview, null, 2));
  console.log(`\nUnresolved ("detected") items: ${findings.length}`);

  if (findings.length > 0) {
    console.log('\n--- Unresolved malware detections ---');
    for (const item of findings) {
      console.log(`- [${item.classification}] ${item.file_path ?? item.path}`);
    }
  } else {
    console.log('No unresolved malware detections.');
  }

  return findings;
}

async function checkNodeVulnerabilities() {
  if (!domain) {
    console.log('\nHOSTINGER_DOMAIN not set; skipping Node.js vulnerability check.');
    return [];
  }

  console.log(`\n--- Hostinger Node.js vulnerability scan (${domain}) ---`);
  const result = await hostingerRequest(`/accounts/${username}/websites/${domain}/nodejs/vulnerabilities`);
  const vulnerabilities = result.data ?? result ?? [];

  console.log(`Vulnerabilities found: ${vulnerabilities.length}`);
  for (const vuln of vulnerabilities) {
    console.log(
      `- [${vuln.severity ?? 'unknown'}] ${vuln.package_name ?? vuln.packageName} @ ${
        vuln.installed_version ?? vuln.installedVersion
      } - ${vuln.cve ?? vuln.vulnerability_id ?? vuln.vulnerabilityId} (CVSS ${vuln.cvss_score ?? vuln.cvssScore ?? 'n/a'})` +
        (vuln.is_patchable ?? vuln.isPatchable ? ` — patchable to ${vuln.fix_version ?? vuln.fixVersion}` : ' — not auto-patchable'),
    );
  }

  const patchable = vulnerabilities.filter((v) => (v.is_patchable ?? v.isPatchable) && !(v.is_patching_in_progress ?? v.isPatchingInProgress));

  if (patchable.length > 0 && autoPatch) {
    const vulnerabilityIds = patchable.map((v) => v.vulnerability_id ?? v.vulnerabilityId);
    console.log(`\nRequesting Hostinger auto-patch for: ${vulnerabilityIds.join(', ')}`);
    try {
      const patchResult = await hostingerRequest(
        `/accounts/${username}/websites/${domain}/nodejs/vulnerabilities/patch`,
        { method: 'POST', body: { vulnerability_ids: vulnerabilityIds } },
      );
      console.log('Patch request accepted:', JSON.stringify(patchResult, null, 2));
    } catch (error) {
      console.error(
        'Auto-patch request failed. This requires the Hostinger GitHub App to have write access ' +
          'to this repository (hPanel > Websites > Git).',
      );
      console.error(error.message);
    }
  } else if (patchable.length > 0) {
    console.log(`\n${patchable.length} patchable vulnerabilit${patchable.length === 1 ? 'y' : 'ies'} available. Set HOSTINGER_AUTO_PATCH=true to request Hostinger open a fix PR.`);
  }

  return vulnerabilities;
}

async function main() {
  const malwareFindings = await checkMalware();
  const nodeVulnerabilities = await checkNodeVulnerabilities();

  const hasFindings = malwareFindings.length > 0 || nodeVulnerabilities.length > 0;

  writeGithubOutput('has_findings', hasFindings ? 'true' : 'false');
  writeGithubOutput('malware_count', String(malwareFindings.length));
  writeGithubOutput('vulnerability_count', String(nodeVulnerabilities.length));

  const summaryLines = [
    ...malwareFindings.map((item) => `- Malware (\`${item.classification}\`): ${item.file_path ?? item.path}`),
    ...nodeVulnerabilities.map(
      (vuln) =>
        `- Vulnerability (${vuln.severity ?? 'unknown'}): ${vuln.package_name ?? vuln.packageName} — ${
          vuln.cve ?? vuln.vulnerability_id ?? vuln.vulnerabilityId
        }`,
    ),
  ];
  writeGithubOutput('findings_summary', summaryLines.join('\n'));

  if (hasFindings) {
    process.exitCode = 1;
  } else {
    console.log('\nAll clear: no malware detections or Node.js vulnerabilities.');
  }
}

function writeGithubOutput(name, value) {
  const outputFile = process.env.GITHUB_OUTPUT;
  if (!outputFile) return;

  if (value.includes('\n')) {
    const delimiter = `EOF_${name}_${Date.now()}`;
    fs.appendFileSync(outputFile, `${name}<<${delimiter}\n${value}\n${delimiter}\n`);
  } else {
    fs.appendFileSync(outputFile, `${name}=${value}\n`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});

