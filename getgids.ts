import fetch from 'node-fetch';
import * as fs from 'fs';

async function run() {
  // 1. Fetch DSM-5
  const url1 = 'https://docs.google.com/spreadsheets/d/1VRUbtKDrg5rZTf1_dBH73GyrTHEwYWkJSl_SAxHdx1c/htmlview';
  const res1 = await fetch(url1);
  const html1 = await res1.text();
  fs.writeFileSync('dsm.html', html1);
  console.log('Saved dsm.html');

  // Look for any string with format: gid: "1234..." or gid: 1234
  const gidRegexes = [
    /gid\s*=\s*["']?(\d+)["']?/gi,
    /gid\s*:\s*["']?(\d+)["']?/gi,
    /["']gid["']\s*:\s*["']?(\d+)["']?/gi,
    /id\s*:\s*["'](\d+)["']/gi
  ];

  const foundGids1 = new Set<string>();
  gidRegexes.forEach(regex => {
    let match;
    while ((match = regex.exec(html1)) !== null) {
      foundGids1.add(match[1]);
    }
  });

  console.log('DSM-5 potential GIDs:', Array.from(foundGids1));

  // 2. Fetch Psych Tests
  const url2 = 'https://docs.google.com/spreadsheets/d/1Sz2ZD316gCGpXN2DpCTYC_0t8sVg6jBb8AmtEqEIOtg/htmlview';
  const res2 = await fetch(url2);
  const html2 = await res2.text();
  fs.writeFileSync('tests.html', html2);
  console.log('Saved tests.html');

  const foundGids2 = new Set<string>();
  gidRegexes.forEach(regex => {
    let match;
    while ((match = regex.exec(html2)) !== null) {
      foundGids2.add(match[1]);
    }
  });

  console.log('Psych Tests potential GIDs:', Array.from(foundGids2));
}

run().catch(console.error);
