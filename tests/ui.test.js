import { test, expect } from '@playwright/test';

// Test case: Pos_UI_0001
test('Pos_UI_0001: Real-time translation updates while typing', async ({ page }) => {
  
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });


  const singlishInput = 'mama kadeeta yanavaa';
  const expectedSinhala = 'මම කඩේට යනවා';

 
  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  
  await inputField.fill('');
  await inputField.type(singlishInput, { delay: 100 });


  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);
  await outputField.waitFor({ state: 'visible', timeout: 5000 });


  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_UI_0001 executed successfully');
});
