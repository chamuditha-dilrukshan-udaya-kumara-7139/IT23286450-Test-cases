import { test, expect } from '@playwright/test';

//testcase: Neg_Fun_0001

test('Neg_Fun_0001: Missing space between words', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mamapaasalyannahadhannee';
  const expectedSinhala = 'මම පාසල් යන්න හදන්නේ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0001 executed successfully');

});

//testcase: Neg_Fun_0002

test('Neg_Fun_0002: Mixed spacing issues', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mata   gedara    gihin    enna   oonee';
  const expectedSinhala = 'මට ගෙදර ගිහින් එන්න ඕනේ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0002 executed successfully');

});

//testcase: Neg_Fun_0003

test('Neg_Fun_0003: Heavy typos cause incorrect conversion', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama gedhara yanava adha';
  const expectedSinhala = 'මමපාසල්යන්නහදන්නේ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0003 executed successfully');

});

//testcase: Neg_Fun_0004

test('Neg_Fun_0004: Mixed spacing issues', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'adha   mama   gamee   yanavaa';
  const expectedSinhala = 'අද මම ගමේ යනවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0004 executed successfully');

});

//testcase: Neg_Fun_0005

test('Neg_Fun_0005: Mixed spacing issues', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mamaFacebookekatagiyaa ';
  const expectedSinhala = 'මම Facebook එකට ගියා ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0005 executed successfully');

});

//testcase: Neg_Fun_0006

test('Neg_Fun_0006: Question with spacing error', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'oyaakaaladhayanne?';
  const expectedSinhala = 'ඔයා කාලද යන්නෙ?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0006 executed successfully');

});

//testcase: Neg_Fun_0007

test('Neg_Fun_0007: Abbreviation in sentence', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mata ASAP paththaree oona venavaa';
  const expectedSinhala = 'මට ඉක්මනින් පත්තරේ ඕන වෙනවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0007 executed successfully');

});

//testcase: Neg_Fun_0008

test('Neg_Fun_0008: Colloquial expression', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'adooo mokadha oya paeththee vennee';
  const expectedSinhala = 'අඩෝඔ මොකද ඔය පැත්තේ වෙන්නේ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0008 executed successfully');

});

//testcase: Neg_Fun_0009

test('Neg_Fun_0009: Complex slang statement', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'aa bro kohomadha oyaata?';
  const expectedSinhala = 'ආ bro කොහොමද ඔයාට?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0009 executed successfully');

});

//testcase: Neg_Fun_0010

test('Neg_Fun_0010: Informal slang phrase', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'machan uba hetadha paasal yanne';
  const expectedSinhala = 'මචන් උබ හෙටද පාසල් යන්නෙ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Neg_Fun_0010 executed successfully');

});