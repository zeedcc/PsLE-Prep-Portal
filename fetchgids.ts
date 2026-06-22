import fetch from 'node-fetch';
import * as fs from 'fs';

async function fetchCSV(id: string, gid: string) {
  const url = `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const text = await res.text();
    return text;
  } catch (e) {
    return null;
  }
}

async function run() {
  const dsmId = '1VRUbtKDrg5rZTf1_dBH73GyrTHEwYWkJSl_SAxHdx1c';
  const testId = '1Sz2ZD316gCGpXN2DpCTYC_0t8sVg6jBb8AmtEqEIOtg';

  const dsmGids = [
    '880749847', '0', '235956444', '527932779',
    '970844801', '147989196', '2106422411', '1107191058',
    '2008631675', '461535', '2012799699', '81595190',
    '64876662', '1494059105', '1075681825', '836827740'
  ];

  const testGids = [
    '1187683544', '1469948054', '1906687127'
  ];

  console.log('=== DSM-5 Sheets ===');
  for (const gid of dsmGids) {
    const csv = await fetchCSV(dsmId, gid);
    if (csv) {
      const lines = csv.split('\n').map(l => l.trim()).filter(Boolean);
      console.log(`GID: ${gid}, Size: ${csv.length} bytes, Lines: ${lines.length}`);
      if (lines.length > 0) {
        console.log(`  Row 1: ${lines[0].substring(0, 120)}`);
        if (lines[1]) console.log(`  Row 2: ${lines[1].substring(0, 120)}`);
        if (lines[2]) console.log(`  Row 3: ${lines[2].substring(0, 120)}`);
      }
    }
  }

  console.log('\n=== Psych Tests Sheets ===');
  for (const gid of testGids) {
    const csv = await fetchCSV(testId, gid);
    if (csv) {
      const lines = csv.split('\n').map(l => l.trim()).filter(Boolean);
      console.log(`GID: ${gid}, Size: ${csv.length} bytes, Lines: ${lines.length}`);
      if (lines.length > 0) {
        console.log(`  Row 1: ${lines[0].substring(0, 120)}`);
        if (lines[1]) console.log(`  Row 2: ${lines[1].substring(0, 120)}`);
        if (lines[2]) console.log(`  Row 3: ${lines[2].substring(0, 120)}`);
      }
    }
  }
}

run().catch(console.error);
