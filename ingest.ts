import fetch from 'node-fetch';
import * as fs from 'fs';
import Papa from 'papaparse';

const dsmId = '1VRUbtKDrg5rZTf1_dBH73GyrTHEwYWkJSl_SAxHdx1c';
const testId = '1Sz2ZD316gCGpXN2DpCTYC_0t8sVg6jBb8AmtEqEIOtg';

// DSM-5 GIDs pointing to different tabs/disorder chapters
const dsmGids = [
  { gid: '0', tab: 'Anxiety Alerts & Somatoform' },
  { gid: '235956444', tab: 'Trauma & Stress' },
  { gid: '527932779', tab: 'OCD and Related' },
  { gid: '970844801', tab: 'Somatic Symptom' },
  { gid: '147989196', tab: 'Dissociative' },
  { gid: '2106422411', tab: 'Depressive' },
  { gid: '1107191058', tab: 'Bipolar & Related' },
  { gid: '2008631675', tab: 'Eating & Feeding' },
  { gid: '461535', tab: 'Sexual Dysfunctions' },
  { gid: '2012799699', tab: 'Substance-Related' },
  { gid: '81595190', tab: 'Disruptive & Conduct' },
  { gid: '64876662', tab: 'Personality Disorders' },
  { gid: '1494059105', tab: 'Schizophrenia & Psychotic' },
  { gid: '1075681825', tab: 'Neurodevelopmental' },
  { gid: '836827740', tab: 'Neurocognitive' }
];

// Psych Tests GIDs
const testGids = [
  { gid: '1469948054', tab: 'CHED Annex B' },
  { gid: '1906687127', tab: 'Popular Tests' }
];

async function ingestDSM() {
  console.log('Ingesting DSM-5 Disorders with PapaParse...');
  const allDisorders: any[] = [];

  for (const sheet of dsmGids) {
    const url = `https://docs.google.com/spreadsheets/d/${dsmId}/export?format=csv&gid=${sheet.gid}`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        console.warn(`Failed to fetch DSM-5 gid ${sheet.gid}`);
        continue;
      }
      const csvText = await res.text();
      
      const parsed = Papa.parse<string[]>(csvText, {
        skipEmptyLines: true
      });
      const rows = parsed.data;
      console.log(`Tab: ${sheet.tab} (GID: ${sheet.gid}) - Row count: ${rows.length}`);

      // Usually Row 0 and Row 1 are headers.
      // We keep any rows starting with non-empty first column.
      let dataRows = rows.filter((r, idx) => {
        if (idx < 2) return false;
        const col0 = (r[0] || '').trim();
        return col0 !== '';
      });

      console.log(`  Parsed data rows for ${sheet.tab}: ${dataRows.length}`);

      dataRows.forEach((r, idx) => {
        const name = r[0] || '';
        const keyFeatures = r[1] || '';
        const specifiersCell = r[2] || '';
        const symptoms = r[3] || '';
        const duration = r[4] || '';
        const memoryTrick = r[5] || '';
        const onset = r[6] || '';
        const epidemiology = r[7] || '';
        const differentialsCell = r[8] || '';
        const comorbidities = r[9] || '';
        const etiology = r[10] || '';
        const psychotherapy = r[11] || '';
        const pharmacotherapy = r[12] || '';

        let category: any = 'Anxiety-OCD-Trauma';
        const t = sheet.tab.toLowerCase();
        if (t.includes('neurodevelopmental')) {
          category = 'Neurodevelopmental';
        } else if (t.includes('schizophrenia') || t.includes('psychotic')) {
          category = 'Schizophrenia-Psychotic';
        } else if (t.includes('depressive') || t.includes('bipolar') || t.includes('mood')) {
          category = 'Mood-Suicide';
        } else if (t.includes('personality')) {
          category = 'Personality-Clusters';
        } else if (t.includes('eating') || t.includes('sleep') || t.includes('feeding')) {
          category = 'Eating-Sleep';
        } else if (t.includes('neurocognitive') || t.includes('sexual') || t.includes('substance') || t.includes('conduct') || t.includes('disruptive')) {
          category = 'Neurocognitive-Others';
        }

        const specifiers = specifiersCell ? specifiersCell.split(/[•\n\r]+/).map(s => s.trim()).filter(Boolean) : [];

        const criteriaSummary: string[] = [];
        if (keyFeatures) criteriaSummary.push(`Key Feature: ${keyFeatures}`);
        if (symptoms) {
          const syms = symptoms.split(/[•\n\r]+/).map(s => s.trim()).filter(Boolean);
          criteriaSummary.push(...syms);
        }

        const differentials = differentialsCell ? differentialsCell.split(/[•\n\r,;]+/gi).map(d => d.trim()).filter(Boolean) : [];

        let clinicalGem = `Treatment psychotherapy: ${psychotherapy || 'N/A'}`;
        if (memoryTrick) {
          clinicalGem = `Memory Trick: ${memoryTrick} | Psychotherapy: ${psychotherapy || 'N/A'}`;
        } else if (epidemiology) {
          clinicalGem = `Epidemiology: ${epidemiology} | Psychotherapy: ${psychotherapy || 'N/A'}`;
        }

        if (comorbidities) {
          clinicalGem += ` (Comorbidities: ${comorbidities})`;
        }

        let code = 'DSM-5';
        const codeMatches = name.match(/(\d+\.\d+|\b[Ff]\d+\.\d+)/g);
        if (codeMatches && codeMatches.length > 0) {
          code = codeMatches.join(' / ');
        }

        allDisorders.push({
          code,
          name: name.replace(/\s*\([^)]*\d+[^)]*\)/g, '').trim(),
          category,
          durationRequired: duration || onset || 'Detailed within clinical history',
          criteriaSummary: criteriaSummary.length > 0 ? criteriaSummary : ['No detailed criteria provided.'],
          differentials: differentials.length > 0 ? differentials : ['None specified.'],
          clinicalGem,
          specifiers: specifiers.length > 0 ? specifiers : undefined
        });
      });
    } catch (e) {
      console.error(`Error in GID ${sheet.gid}:`, e);
    }
  }

  console.log(`Total DSM-5 Disorders Compiled: ${allDisorders.length}`);
  return allDisorders;
}

async function ingestTests() {
  console.log('Ingesting Psychological Instruments with child-row context...');
  const allTests: any[] = [];
  let currentTest: any = null;

  for (const sheet of testGids) {
    const url = `https://docs.google.com/spreadsheets/d/${testId}/export?format=csv&gid=${sheet.gid}`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        console.warn(`Failed to fetch Psych Test gid ${sheet.gid}`);
        continue;
      }
      const csvText = await res.text();
      
      const parsed = Papa.parse<string[]>(csvText, {
        skipEmptyLines: true
      });
      const rows = parsed.data;
      console.log(`Tab: ${sheet.tab} (GID: ${sheet.gid}) - Row count: ${rows.length}`);

      const authorIndex = 1;
      const purposeIndex = 2;
      const modeIndex = 3;
      const trainingIndex = 4;
      const ageIndex = 5;
      const itemsIndex = 6;
      const timeIndex = 7;
      const scoringIndex = 8;
      const notesIndex = 9;
      const factorsIndex = 10;

      rows.forEach((r, idx) => {
        if (idx < 2) return;
        const col0 = (r[0] || '').trim();
        const col10 = (r[factorsIndex] || '').trim();

        // Detect if this row is a new test
        if (col0 && !col0.toLowerCase().includes('test name') && !col0.toLowerCase().includes('category') && !col0.toLowerCase().includes('specific subtests')) {
          const testName = col0;

          // Clean acronym inside parentheses
          let acronym = '';
          const parenMatch = testName.match(/\(([^)]+)\)/);
          if (parenMatch) {
            acronym = parenMatch[1].trim();
          } else {
            // make an acronym from capitals
            acronym = testName.split(/\s+/).map(w => w[0]).join('').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
            if (acronym.length > 8) acronym = acronym.substring(0, 5);
          }

          if (acronym.length < 2) {
            acronym = testName.substring(0, 6).toUpperCase();
          }

          const cleanName = testName.replace(/\([^)]+\)/g, '').trim();

          // Determine Category/Type
          let testType: any = 'Objective Personality';
          const tLower = testName.toLowerCase() + ' ' + (r[purposeIndex] || '').toLowerCase();
          if (tLower.includes('wechsler') || tLower.includes('intelligence') || tLower.includes('iq') || tLower.includes('aptitude') || tLower.includes('achievement') || tLower.includes('raven') || tLower.includes('cognitive') || tLower.includes('stanford-binet') || tLower.includes('woodcock')) {
            testType = 'Cognitive/Intelligence';
          } else if (tLower.includes('projective') || tLower.includes('rorschach') || tLower.includes('thematic') || tLower.includes('tat') || tLower.includes('cat') || tLower.includes('hfd') || tLower.includes('house-tree') || tLower.includes('sentence completion') || tLower.includes('draw') || tLower.includes('sacks') || tLower.includes('bender gestalt') || tLower.includes('bgt')) {
            testType = 'Projective Personality';
          } else if (tLower.includes('neuropsychological') || tLower.includes('bender') || tLower.includes('luria') || tLower.includes('halstead') || tLower.includes('wisconsin') || tLower.includes('stroop')) {
            testType = 'Neuropsychological';
          } else if (tLower.includes('vocational') || tLower.includes('career') || tLower.includes('strong interest') || tLower.includes('specialty')) {
            testType = 'Vocational/Specialty';
          } else if (tLower.includes('personality') || tLower.includes('mmpi') || tLower.includes('16pf') || tLower.includes('neo') || tLower.includes('mbti') || tLower.includes('cpi') || tLower.includes('clinical inventory')) {
            testType = 'Objective Personality';
          }

          const author = r[authorIndex] || 'Unknown Author';
          const purpose = r[purposeIndex] || 'Assesses clinical or psychometric constructs';
          const mode = r[modeIndex] || 'N/A';
          const training = r[trainingIndex] || 'N/A';
          const ageRange = r[ageIndex] || 'All Ages';
          const numItems = r[itemsIndex] || 'Variable';
          const timeLimit = r[timeIndex] || 'Variable';
          const scoring = r[scoringIndex] || 'N/A';
          const notes = r[notesIndex] || '';

          const keyScales: string[] = [];
          if (col10) {
            col10.split(/[\n\r]+/).map(f => f.trim()).filter(Boolean).slice(0, 6).forEach(f => {
              keyScales.push(f);
            });
          }

          let clinicalUtility = `Author: ${author.replace(/^•\s*/, '')}. Purpose: ${purpose.replace(/^•\s*/, '')}. Target age: ${ageRange}.`;
          if (scoring && scoring !== 'N/A') {
            clinicalUtility += ` Scoring framework: ${scoring.replace(/^•\s*/, '')}.`;
          }

          let phContextTip = notes ? `Review Note: ${notes.replace(/^•\s*/, '')}` : `Standard board review context: Often integrated in boards test batteries. Focus on validation indices and ethical test guidelines.`;

          // Clean up bullet points & formatting
          clinicalUtility = clinicalUtility.replace(/\n\s*•/g, '\n-').replace(/^•\s*/, '');
          phContextTip = phContextTip.replace(/\n\s*•/g, '\n-').replace(/^•\s*/, '');

          currentTest = {
            id: `test-${sheet.gid}-${idx}`,
            name: cleanName,
            acronym,
            type: testType,
            description: purpose.replace(/^•\s*/, '').replace(/\n\s*•/g, '\n-'),
            clinicalUtility,
            keyScales,
            phContextTip
          };
          allTests.push(currentTest);

        } else if (!col0 && col10 && currentTest) {
          // It's a subscale/factor of the current active test
          const cleanFactor = col10.split(/[\n\r]+/)[0].trim().replace(/^•\s*/, '');
          if (cleanFactor && !currentTest.keyScales.includes(cleanFactor) && !cleanFactor.toLowerCase().includes('specific subtests')) {
            currentTest.keyScales.push(cleanFactor);
          }
        }
      });
    } catch (e) {
      console.error(`Error in GID ${sheet.gid}:`, e);
    }
  }

  // Pre-fill keyscales if empty
  allTests.forEach(test => {
    if (test.keyScales.length === 0) {
      test.keyScales.push("Primary Scaling Framework", "Domain Validity Indicators");
    }
    // Limit keyscales to a nice number of 8 items max so display isn't overwhelmed
    if (test.keyScales.length > 8) {
      test.keyScales = test.keyScales.slice(0, 8);
    }
  });

  console.log(`Total Psych Tests Compiled: ${allTests.length}`);
  return allTests;
}

async function main() {
  const dsmData = await ingestDSM();
  const testData = await ingestTests();

  const dsmOutputFile = 'src/dsmData.ts';
  const dsmContent = `// Automatically generated from Google Sheets data. DO NOT EDIT DIRECTLY.
export interface DSMDisorder {
  code: string;
  name: string;
  category: 'Neurodevelopmental' | 'Schizophrenia-Psychotic' | 'Anxiety-OCD-Trauma' | 'Mood-Suicide' | 'Personality-Clusters' | 'Eating-Sleep' | 'Neurocognitive-Others';
  durationRequired: string;
  criteriaSummary: string[];
  differentials: string[];
  clinicalGem: string;
  specifiers?: string[];
}

export const DSM_DATA: DSMDisorder[] = ${JSON.stringify(dsmData, null, 2)};
`;
  fs.writeFileSync(dsmOutputFile, dsmContent);
  console.log(`Saved compiled DSM data to ${dsmOutputFile}`);

  const testOutputFile = 'src/testData.ts';
  const testContent = `// Automatically generated from Google Sheets data. DO NOT EDIT DIRECTLY.
export interface PsychTest {
  id: string;
  name: string;
  acronym: string;
  type: 'Objective Personality' | 'Projective Personality' | 'Cognitive/Intelligence' | 'Neuropsychological' | 'Vocational/Specialty';
  description: string;
  clinicalUtility: string;
  keyScales: string[];
  phContextTip?: string;
}

export const PSYCH_TEST_LIBRARY: PsychTest[] = ${JSON.stringify(testData, null, 2)};
`;
  fs.writeFileSync(testOutputFile, testContent);
  console.log(`Saved compiled Psych Tests to ${testOutputFile}`);
}

main().catch(console.error);
