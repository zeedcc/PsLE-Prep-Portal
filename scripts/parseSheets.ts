import * as xlsx from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

function getDSMGroup(sheetName: string): string {
  switch (sheetName) {
    case 'Neurodevelopmental':
      return 'Neurodevelopmental';
    case 'Schizophrenia':
      return 'Schizophrenia-Psychotic';
    case 'Anxiety':
    case 'Trauma- & Stressor-Related':
    case 'Obsessive-Compulsive':
      return 'Anxiety-OCD-Trauma';
    case 'Depressive':
    case 'Bipolar':
      return 'Mood-Suicide';
    case 'Personality':
      return 'Personality-Clusters';
    case 'Eating & Sleeping':
      return 'Eating-Sleep';
    default:
      return 'Neurocognitive-Others';
  }
}

function extractDifferentials(text: string | undefined): string[] {
  if (!text) return ['Other related mental conditions'];
  const lines = text.split('\n');
  const items: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*')) {
      const match = trimmed.match(/^[•\-\*]\s*([^-\n:]+)/);
      if (match) {
        items.push(match[1].trim());
      }
    }
  }
  if (items.length === 0) {
    return text.split(/[,;\n]/).map(s => s.trim()).filter(s => s.length > 0 && s.length < 50);
  }
  return items.slice(0, 8); // Limit to 8 pills to keep UI clean
}

function determineTestType(categoryName: string, testName: string): string {
  const cat = (categoryName || '').toLowerCase();
  const test = (testName || '').toLowerCase();
  
  if (cat.includes('intelligence') || cat.includes('aptitude') || cat.includes('cognitive') || cat.includes('achievement') || cat.includes('developmental')) {
    return 'Cognitive/Intelligence';
  }
  if (cat.includes('personality') || cat.includes('objective')) {
    if (test.includes('projective') || test.includes('tat') || test.includes('rorschach') || test.includes('sentence completion') || test.includes('draw-a-person') || test.includes('machover') || test.includes('bender') || test.includes('house-tree-person') || test.includes('htp')) {
      return 'Projective Personality';
    }
    return 'Objective Personality';
  }
  if (cat.includes('projective')) {
    return 'Projective Personality';
  }
  if (cat.includes('neuropsychological') || cat.includes('neuro')) {
    return 'Neuropsychological';
  }
  if (cat.includes('vocational') || cat.includes('preference') || cat.includes('interest') || cat.includes('specialty')) {
    return 'Vocational/Specialty';
  }
  
  if (test.includes('intelligence') || test.includes('scholastic') || test.includes('cognitive') || test.includes('iq') || test.includes('ability') || test.includes('aptitude')) {
    return 'Cognitive/Intelligence';
  }
  if (test.includes('rorschach') || test.includes('projective') || test.includes('thematic apperception') || test.includes('sentence completion') || test.includes('draw-a-person') || test.includes('htp') || test.includes('house-tree-person')) {
    return 'Projective Personality';
  }
  if (test.includes('neuro') || test.includes('bender') || test.includes('boston') || test.includes('halstead') || test.includes('memory scale') || test.includes('cognitive status')) {
    return 'Neuropsychological';
  }
  if (test.includes('vocational') || test.includes('preference') || test.includes('interest') || test.includes('career') || test.includes('occupational')) {
    return 'Vocational/Specialty';
  }
  
  return 'Objective Personality';
}

async function run() {
  const dsmUrl = 'https://docs.google.com/spreadsheets/d/1VRUbtKDrg5rZTf1_dBH73GyrTHEwYWkJSl_SAxHdx1c/export?format=xlsx';
  const testsUrl = 'https://docs.google.com/spreadsheets/d/1Sz2ZD316gCGpXN2DpCTYC_0t8sVg6jBb8AmtEqEIOtg/export?format=xlsx';

  console.log('Downloading DSM-5 Disorders...');
  const dsmRes = await fetch(dsmUrl);
  const dsmBuffer = await dsmRes.arrayBuffer();
  const dsmWb = xlsx.read(new Uint8Array(dsmBuffer), { type: 'array' });
  
  const dsmDisorders: any[] = [];
  
  dsmWb.SheetNames.forEach((sheetName) => {
    if (sheetName === 'Sources' || sheetName === 'READ ME!') return;
    
    const sheet = dsmWb.Sheets[sheetName];
    const rows = xlsx.utils.sheet_to_json<any[]>(sheet, { header: 1 });
    
    // Rows starting from index 2
    for (let i = 2; i < rows.length; i++) {
      const row = rows[i];
      if (!row || !row[0]) continue;
      
      const name = String(row[0]).trim();
      if (name === '' || name.toLowerCase().includes('disorder') && name.length > 85) continue;
      
      const dsmGroup = getDSMGroup(sheetName);
      
      const coreFeatures = row[1] ? String(row[1]).trim() : '';
      const specifiers = row[2] ? String(row[2]).trim() : '';
      const symptoms = row[3] ? String(row[3]).trim() : '';
      const duration = row[4] ? String(row[4]).trim() : '';
      const memoryTricks = row[5] ? String(row[5]).trim() : '';
      const onset = row[6] ? String(row[6]).trim() : '';
      const differentialsText = row[7] ? String(row[7]).trim() : '';
      const comorbidities = row[8] ? String(row[8]).trim() : '';
      const etiology = row[9] ? String(row[9]).trim() : '';
      const psychotherapy = row[10] ? String(row[10]).trim() : '';
      const pharmacotherapy = row[11] ? String(row[11]).trim() : '';
      
      const durationRequired = duration || 'No specific minimum duration required';
      
      const criteriaSummary: string[] = [];
      if (coreFeatures) criteriaSummary.push(`Key Feature: ${coreFeatures}`);
      if (symptoms) {
        symptoms.split('\n').map(line => line.trim()).filter(line => line.length > 0).forEach(line => {
          criteriaSummary.push(line);
        });
      }
      
      const differentials = extractDifferentials(differentialsText);
      
      const gemSections: string[] = [];
      if (memoryTricks) gemSections.push(`💡 MEMORY TRICK:\n${memoryTricks}`);
      if (onset) gemSections.push(`⏳ ONSET: ${onset}`);
      if (comorbidities) gemSections.push(`🤝 COMORBIDITIES:\n${comorbidities}`);
      if (etiology) gemSections.push(`🧬 ETIOLOGY:\n${etiology}`);
      if (psychotherapy) gemSections.push(`🗣️ PSYCHOTHERAPY:\n${psychotherapy}`);
      if (pharmacotherapy) gemSections.push(`💊 PHARMACOTHERAPY:\n${pharmacotherapy}`);
      
      const clinicalGem = gemSections.join('\n\n') || 'Review focus: Assess core clinical differentiation and DSM-5-TR standard specifiers.';
      
      const sheetAbbr = sheetName.replace(/[^a-zA-Z]/g, '').slice(0, 4).toUpperCase();
      const code = `DSM5-${sheetAbbr}-${i - 1}`;
      
      const parsedSpecifiers = specifiers && specifiers.toLowerCase() !== 'none'
        ? specifiers.split('\n').map(s => s.trim().replace(/^•\s*/, '')).filter(s => s.length > 0)
        : undefined;

      dsmDisorders.push({
        code,
        name,
        category: dsmGroup,
        durationRequired,
        criteriaSummary,
        differentials,
        clinicalGem,
        specifiers: parsedSpecifiers
      });
    }
  });

  const dsmFileContent = `// Automatically generated from Google Sheets data. DO NOT EDIT DIRECTLY.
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

export const DSM_DATA: DSMDisorder[] = ${JSON.stringify(dsmDisorders, null, 2)};
`;

  fs.writeFileSync(path.join(process.cwd(), 'src/dsmData.ts'), dsmFileContent);
  console.log(`Successfully generated src/dsmData.ts with ${dsmDisorders.length} disorders.`);

  // Parse Psychological Tests
  console.log('Downloading Psychological Tests...');
  const testsRes = await fetch(testsUrl);
  const testsBuffer = await testsRes.arrayBuffer();
  const testsWb = xlsx.read(new Uint8Array(testsBuffer), { type: 'array' });
  
  const psychTests: any[] = [];
  let testCounter = 1;

  testsWb.SheetNames.forEach((sheetName) => {
    if (sheetName === 'READ ME!') return;
    
    const sheet = testsWb.Sheets[sheetName];
    const rows = xlsx.utils.sheet_to_json<any[]>(sheet, { header: 1 });
    
    let currentCategory = '';
    let currentTest: any = null;
    let currentSubscales: string[] = [];
    
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!row) continue;
      
      if (row[0] === 'CATEGORY' && row[1]) {
        currentCategory = String(row[1]).trim();
        continue;
      }
      
      const firstCell = row[0] ? String(row[0]).trim() : '';
      if (firstCell && firstCell !== 'Test Name' && firstCell !== 'CATEGORY' && !firstCell.startsWith('Notes') && !firstCell.startsWith('CHED')) {
        if (currentTest) {
          currentTest.keyScales = currentSubscales.length > 0 ? currentSubscales : ['General assessment guidelines only'];
          psychTests.push(currentTest);
        }
        
        const rawName = firstCell;
        let acronym = '';
        const acronymMatch = rawName.match(/\(([^)]+)\)$/);
        if (acronymMatch) {
          acronym = acronymMatch[1].trim();
        } else {
          acronym = rawName.split(/\s+/).map(w => w[0]).join('').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 10);
        }
        
        const author = row[1] ? String(row[1]).trim().replace(/^•\s*/, '') : 'Standardized Review';
        const purpose = row[2] ? String(row[2]).trim() : '';
        const mode = row[3] ? String(row[3]).trim() : 'Individual / Group';
        const level = row[4] ? String(row[4]).trim() : 'Level B/C';
        const ageRange = row[5] ? String(row[5]).trim() : 'All Ages';
        const numItems = row[6] ? String(row[6]).trim() : 'Variable';
        const timeRequired = row[7] ? String(row[7]).trim() : 'Un-timed';
        const scoring = row[8] ? String(row[8]).trim() : 'Standardized';
        const mainNotes = row[9] ? String(row[9]).trim() : '';
        
        const type = determineTestType(currentCategory || sheetName, rawName);
        const description = purpose || `Comprehensive assessment psychometric instrument under the ${sheetName} guidelines.`;
        
        const utilSections = [];
        if (author) utilSections.push(`Author/Key Figure: ${author}`);
        if (mode) utilSections.push(`Administration Mode: ${mode}`);
        if (level) utilSections.push(`Professional Training Level: ${level}`);
        if (ageRange) utilSections.push(`Target Population Age Range: ${ageRange}`);
        if (numItems) utilSections.push(`Item Volume Count: ${numItems}`);
        if (timeRequired) utilSections.push(`Completion Timeline: ${timeRequired}`);
        if (scoring) utilSections.push(`Scoring Metrics & Standard Scores:\n${scoring}`);
        
        const clinicalUtility = utilSections.join('\n\n');
        const phContextTip = mainNotes || undefined;
        
        currentTest = {
          id: `test-${testCounter++}-${acronym.toLowerCase()}`,
          name: rawName,
          acronym,
          type,
          description,
          clinicalUtility,
          keyScales: [],
          phContextTip
        };
        currentSubscales = [];
      } else if (currentTest && row[10]) {
        const subscaleName = String(row[10]).trim();
        const highDesc = row[11] ? String(row[11]).trim() : '';
        const lowDesc = row[12] ? String(row[12]).trim() : '';
        
        if (subscaleName && subscaleName !== 'Factors / Subscales / Concepts' && subscaleName !== 'Notes') {
          let subscaleStr = subscaleName;
          if (highDesc || lowDesc) {
            const highPart = highDesc ? `High: ${highDesc.replace(/^•\s*/, '').replace(/\s+/g, ' ')}` : '';
            const lowPart = lowDesc ? `Low: ${lowDesc.replace(/^•\s*/, '').replace(/\s+/g, ' ')}` : '';
            
            if (highPart && lowPart) {
              subscaleStr += ` \n[${highPart} | ${lowPart}]`;
            } else if (highPart) {
              subscaleStr += ` \n[${highPart}]`;
            } else if (lowPart) {
              subscaleStr += ` \n[${lowPart}]`;
            }
          }
          currentSubscales.push(subscaleStr);
        }
      }
    }
    
    if (currentTest) {
      currentTest.keyScales = currentSubscales.length > 0 ? currentSubscales : ['General assessment guidelines only'];
      psychTests.push(currentTest);
    }
  });

  const testsFileContent = `// Automatically generated from Google Sheets data. DO NOT EDIT DIRECTLY.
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

export const PSYCH_TEST_LIBRARY: PsychTest[] = ${JSON.stringify(psychTests, null, 2)};
`;

  fs.writeFileSync(path.join(process.cwd(), 'src/testData.ts'), testsFileContent);
  console.log(`Successfully generated src/testData.ts with ${psychTests.length} tests.`);
}

run().catch(console.error);
