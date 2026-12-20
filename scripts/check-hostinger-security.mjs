// Polls the Hostinger API for malware scan results on a Web/Cloud hosting account
// and reports any detections that have not yet been quarantined or cleaned.
//
// Hostinger's scanner (Imunify) auto-quarantines/cleans what it can; this script
// only surfaces what still needs manual attention. There is no "repair" endpoint
// in the Hostinger API, so fixing a `detected` item means checking it in hPanel
// (Hosting > Security > Malware Scanner) or removing/patching the file yourself.
//
// Required environment variables:
//   HOSTINGER_API_TOKEN    - Bearer token from hPanel > Account > API
//   HOSTINGER_USERNAME     - hosting account username (e.g. u123456789)
//
// Exit code is non-zero when unresolved detections are found, so this can gate
// a CI job or trigger a notification step.

import fs from 'node:fs';
import process from 'node:process';

const API_BASE = 'https://developers.hostinger.com/api/hosting/v1';
const token = process.env.HOSTINGER_API_TOKEN;
const username = process.env.HOSTINGER_USERNAME;

if (!token || !username) {
  console.error('Missing HOSTINGER_API_TOKEN or HOSTINGER_USERNAME environment variables.');
  process.exit(2);
}

async function hostingerGet(path) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Hostinger API ${path} failed: ${response.status} ${body}`);
  }

  return response.json();
}

async function main() {
  const overview = await hostingerGet(`/accounts/${username}/malware/overview`);
  const detected = await hostingerGet(`/accounts/${username}/malware/files?status=detected`);

  const findings = detected.data ?? detected ?? [];

  console.log('--- Hostinger malware scan overview ---');
  console.log(JSON.stringify(overview, null, 2));
  console.log(`\nUnresolved ("detected") items: ${findings.length}`);

  if (findings.length > 0) {
    console.log('\n--- Unresolved detections ---');
    for (const item of findings) {
      console.log(`- [${item.classification}] ${item.file_path ?? item.path}`);
    }

    writeGithubOutput('has_findings', 'true');
    writeGithubOutput('findings_count', String(findings.length));
    writeGithubOutput(
      'findings_summary',
      findings.map((item) => `- \`${item.classification}\`: ${item.file_path ?? item.path}`).join('\n'),
    );
    process.exitCode = 1;
  } else {
    console.log('\nNo unresolved detections. All clear.');
    writeGithubOutput('has_findings', 'false');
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
