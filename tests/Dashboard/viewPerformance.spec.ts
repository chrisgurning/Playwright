import { test, expect } from '@playwright/test';

test('view Menu Performance', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview');
  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchEvaluatePerformanceReview')
  await page.waitForTimeout(3000)
});