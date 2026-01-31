import { test, expect } from '@playwright/test';

//testcase: Pos_Fun_0001

test('Pos_Fun_0001: Standard Greeting', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'ahakata venna';
  const expectedSinhala = 'අහකට වෙන්න';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0001 executed successfully');

});

//testcase: Pos_Fun_0002

test('Pos_Fun_0002: Simple Food Request', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mata paan kanna oonee';
  const expectedSinhala = 'මට පාන් කන්න ඕනේ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0002 executed successfully');
});

//testcase: Pos_Fun_0003

test('Pos_Fun_0003: Question about time', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'kiiyatadha oyaa enne?';
  const expectedSinhala = 'කීයටද ඔයා එන්නෙ?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0003 executed successfully');
});

//testcase: Pos_Fun_0004

test('Pos_Fun_0004: Polite question request', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mata boolayak aran dhenna puluvandha?';
  const expectedSinhala = 'මට බෝලයක් අරන් දෙන්න පුලුවන්ද?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0004 executed successfully');
});

//testcase: Pos_Fun_0005

test('Pos_Fun_0005: Conditional complex sentence', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'oyaa yanavaanam mama gedhara yannam, baduth aran yannam.';
  const expectedSinhala = 'ඔයා යනවානම් මම ගෙදර යන්නම්, බඩුත් අරන් යන්නම්.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0005 executed successfully');
});

//testcase: Pos_Fun_0006

test('Pos_Fun_0006: Simple question about state', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'oyaage geval kohedha?';
  const expectedSinhala = 'ඔයාගෙ ගෙවල් කොහෙද?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0006 executed successfully');
});

//testcase: Pos_Fun_0007

test('Pos_Fun_0007: Future tense plan', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'api anidhdhaa pansal yamu';
  const expectedSinhala = 'අපි අනිද්දා පන්සල් යමු';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0007 executed successfully');
});

//testcase: Pos_Fun_0008

test('Pos_Fun_0008: Night greeting', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'suBha raathriyak';
  const expectedSinhala = 'සුභ රාත්‍රියක්';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0008 executed successfully');
});

//testcase: Pos_Fun_0009

test('Pos_Fun_0009: Past tense action', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'api iiye gedhara giyaa';
  const expectedSinhala = 'අපි ඊයෙ ගෙදර ගියා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0009 executed successfully');
});

//testcase: Pos_Fun_0010

test('Pos_Fun_0010: Long paragraph robustness with mixed English', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'adha weather eka poddak narakayi, namuth mama office yanna oone. bus eka late unoth mama taxi ekak gannam. mama 9.00 AM kalin arrive venna try karanava, ethakota manager ta call karala update karannam. Colombo road ekath traffic nisaa slow.';
  const expectedSinhala = 'අද weather එක පොඩ්ඩක් නරකයි, නමුත් මම office යන්න ඕනෙ. bus එක late උනොත් මම taxi එකක් ගන්නම්. මම 9.00 AM කලින් arrive වෙන්න try කරනව, එතකොට manager ට call කරල update කරන්නම්. Colombo road එකත් traffic නිසා slow.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0010 executed successfully');
});

//testcase: Pos_Fun_0011

test('Pos_Fun_0011: Sentence with abbreviations (OTPAC, NIC, URL)', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mata OTP eka enavadha? NIC eka saha URL eka dhaanna.';
  const expectedSinhala = 'මට OTP එක එනවද? NIC එක සහ URL එක දාන්න.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0011 executed successfully');
});

//testcase: Pos_Fun_0012

test('Pos_Fun_0012: Mixed Singlish + English technical terms with time', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'adha Teams meeting eka 9.30 AM thiyanna balaaporoththu venavaa, link eka WhatsApp karanna.';
  const expectedSinhala = 'අද Teams meeting එක 9.30 AM තියන්න බලාපොරොත්තු වෙනවා, link එක WhatsApp කරන්න.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0012 executed successfully');
});

//testcase: Pos_Fun_0013

test('Pos_Fun_0013: Currency amount', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mata 2$ k  Rs.618.60 kata maaru karaganna oonee.';
  const expectedSinhala = 'මට 2$ ක්  Rs.618.60 කට මාරු කරගන්න ඕනේ.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0013 executed successfully');
});

//testcase: Pos_Fun_0014

test('Pos_Fun_0014: Simple negation', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'nangita eeka dhenna epaa';
  const expectedSinhala = 'නන්ගිට ඒක දෙන්න එපා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0014 executed successfully');
});

//testcase: Pos_Fun_0015

test('Pos_Fun_0015: Cannot statement', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'Oyata ooka karanna baee';
  const expectedSinhala = 'ඔයට ඕක කරන්න බෑ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0015 executed successfully');
});

//testcase: Pos_Fun_0016

test('Pos_Fun_0016: Polite command', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'karunaakarala chuttak mee paeththata ennakoo';
  const expectedSinhala = 'කරුනාකරල චුට්ටක් මේ පැත්තට එන්නකෝ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0016 executed successfully');
});

//testcase: Pos_Fun_0017

test('Pos_Fun_0017: Convert repeated-word emphasis expression', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'hari hari, api yamu.';
  const expectedSinhala = 'හරි හරි, අපි යමු.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0017 executed successfully');
});

//testcase: Pos_Fun_0018

test('Pos_Fun_0018: Multiple spaces preserved reasonably', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama   gedhara   innavaa..';
  const expectedSinhala = 'මම   ගෙදර   ඉන්නවා..';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0018 executed successfully');
});

//testcase: Pos_Fun_0019

test('Pos_Fun_0019: Word collocation / multi-word expression', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'poddak inna, Api gihin ayeth ennam.';
  const expectedSinhala = 'පොඩ්ඩක් ඉන්න, අපි ගිහින් අයෙත් එන්නම්.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0019 executed successfully');
});


//testcase: Pos_Fun_0020

test('Pos_Fun_0020: Date formats (dd/mm/yyyy and ISO) in one input', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama 14/01/2025 vedhdhi enavaa. 2026-01-14 vage yanna balagena thamayi enne.';
  const expectedSinhala = 'මම 14/01/2025 වෙද්දි එනවා. 2026-01-14 වගෙ යන්න බලගෙන තමයි එන්නෙ.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0020 executed successfully');
});


//testcase: Pos_Fun_0021

test('Pos_Fun_0021: Convert informal phrasing / slang greeting', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'ela machan! maru neh?';
  const expectedSinhala = 'එල මචන්! මරු නෙහ්?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0021 executed successfully');
});

//testcase: Pos_Fun_0022

test('Pos_Fun_0022: Convert greeting with punctuation and exclamation', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'aayubovan! oyaata kohomadha?';
  const expectedSinhala = 'ආයුබොවන්! ඔයාට කොහොමද?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0022 executed successfully');
});


//testcase: Pos_Fun_0023

test('Pos_Fun_0023: Convert greeting with punctuation and exclamation', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'Rs. 3500 thiyenavaa, 10kg ka haal ganna.';
  const expectedSinhala = 'Rs. 3500 තියෙනවා, 10kg ක හාල් ගන්න.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0023 executed successfully');
});

//testcase: Pos_Fun_0024

test('Pos_Fun_0024: Frequently used day-to-day expression with semicolon', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mata nidhimathayi; api passe kathaa karamu.';
  const expectedSinhala = 'මට නිදිමතයි; අපි පස්සෙ කතා කරමු.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill(''); // Clear any previous input
  await inputField.type(singlishInput, { delay: 50 }); // Type the Singlish input

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0017 executed successfully');
});


