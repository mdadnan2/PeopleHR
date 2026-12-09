import { test, expect } from '@playwright/test';

test('open PeopleHR portal', async ({ page }) => {
  await page.goto('https://fyhba.peopleapps.in/Pages/LeftSegment/PeopleNewDashboard.aspx');

  console.log('Page title:', await page.title());

  await page.screenshot({
    path: 'screenshots/dashboard.png',
    fullPage: true
  });
});