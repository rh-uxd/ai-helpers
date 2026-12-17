import { test, expect } from '@playwright/test';
import { evidence } from '../helpers/evidence.js';

async function enter(page, query = '') {
  await page.goto(`/tabs/${query}`);
  await page.keyboard.press('Tab');
  await expect(page.locator('#before')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('tab', { name: 'Summary' })).toBeFocused();
}

async function selected(page, name, panel) {
  await expect(page.getByRole('tab', { selected: true })).toHaveCount(1);
  await expect(page.getByRole('tab', { name })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toHaveCount(1);
  await expect(page.getByRole('tabpanel', { name })).toHaveAttribute('id', panel);
}

for (const orientation of ['horizontal', 'vertical']) {
  for (const activation of ['manual', 'automatic']) {
    test(`${orientation} ${activation}: navigation, selection, panel access, exit`, async ({ page }, testInfo) => {
      await enter(page, `?orientation=${orientation}&activation=${activation}`);
      const next = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
      const previous = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
      const details = page.getByRole('tab', { name: 'Details' });
      await expect(page.getByRole('tablist')).toHaveAccessibleName('Report');
      for (const id of ['summary', 'details', 'history']) {
        await expect(page.locator(`#${id}-tab`)).toHaveAttribute('aria-controls', id);
        await expect(page.locator(`#${id}`)).toHaveAttribute('aria-labelledby', `${id}-tab`);
      }
      await page.keyboard.press(next);
      await expect(details).toBeFocused();
      if (activation === 'manual') {
        await selected(page, 'Summary', 'summary');
        // Leaving an unselected tab and returning restores the selected entry stop.
        await page.keyboard.press('Shift+Tab');
        await expect(page.locator('#before')).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(page.locator('#summary-tab')).toBeFocused();
        await page.keyboard.press(next);
        await page.keyboard.press('Enter');
      }
      await selected(page, 'Details', 'details');
      await expect(details).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.locator('#download')).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.locator('#after')).toBeFocused();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Shift+Tab');
      await expect(details).toBeFocused();
      await page.keyboard.press(next);
      if (activation === 'manual') await page.keyboard.press('Space');
      await selected(page, 'History', 'history');
      await page.keyboard.press('Tab');
      await expect(page.locator('#history')).toBeFocused();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press(next);
      await expect(page.locator('#summary-tab')).toBeFocused();
      await page.keyboard.press(previous);
      await expect(page.locator('#history-tab')).toBeFocused();
      await evidence(page, testInfo, `${orientation}-${activation}`);
    });
  }
}

test('horizontal tabs do not cancel vertical arrow keys', async ({ page }) => {
  await enter(page);
  await page.evaluate(() => {
    window.cancelledKeys = [];
    document.addEventListener('keydown', event => window.cancelledKeys.push(event.defaultPrevented));
  });
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowUp');
  await expect(page.locator('#summary-tab')).toBeFocused();
  expect(await page.evaluate(() => window.cancelledKeys)).toEqual([false, false]);
});

test('negative: visible panel changes but exposed selection stays stale', async ({ page }, testInfo) => {
  await enter(page, '?variant=stale-selection');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(page.locator('#details-tab')).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Details' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Summary' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#details-tab')).toHaveAttribute('aria-selected', 'false');
  await evidence(page, testInfo, 'negative-stale-selection');
});

test('negative: the initially selected tab has a broken panel reference', async ({ page }, testInfo) => {
  await enter(page, '?variant=broken-reference');
  await selected(page, 'Summary', 'summary');
  await expect(page.locator('#summary-tab')).toHaveAttribute('aria-controls', 'missing-panel');
  await expect(page.locator('#missing-panel')).toHaveCount(0);
  await evidence(page, testInfo, 'negative-broken-reference');
});

test('lazy panel references resolve on activation, not on manual focus', async ({ page }, testInfo) => {
  await enter(page, '?variant=lazy-panel');
  await expect(page.locator('#details')).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#details-tab')).toBeFocused();
  await selected(page, 'Summary', 'summary');
  await expect(page.locator('#details')).toHaveCount(0);
  await page.keyboard.press('Enter');
  await selected(page, 'Details', 'details');
  await expect(page.locator('#details-tab')).toHaveAttribute('aria-controls', 'details');
  await expect(page.locator('#details')).toHaveAttribute('aria-labelledby', 'details-tab');
  await expect(page.locator('#summary')).toHaveCount(0);
  await page.keyboard.press('Tab');
  await expect(page.locator('#download')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#after')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Space');
  await selected(page, 'Summary', 'summary');
  await expect(page.locator('#details')).toHaveCount(0);
  await evidence(page, testInfo, 'lazy-panel');
});

test('overflow keeps focused tabs and their outlines within the scrollport', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await enter(page, '?variant=overflow');
  const list = page.getByRole('tablist');
  expect(await list.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
  for (const [key, id] of [['ArrowRight', 'details-tab'], ['ArrowRight', 'history-tab'], ['ArrowRight', 'summary-tab'], ['ArrowLeft', 'history-tab']]) {
    await page.keyboard.press(key);
    await expect(page.locator(`#${id}`)).toBeFocused();
    // Locator visibility alone does not detect clipping by an overflow ancestor.
    await expect.poll(() => list.evaluate(el => {
      const tab = document.activeElement;
      const rect = tab.getBoundingClientRect();
      const port = el.getBoundingClientRect();
      const style = getComputedStyle(tab);
      const ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
      return rect.left - ring >= port.left && rect.right + ring <= port.right &&
        rect.top - ring >= port.top && rect.bottom + ring <= port.top + el.clientHeight;
    })).toBe(true);
  }
  expect(await list.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await selected(page, 'Summary', 'summary');
  await evidence(page, testInfo, 'overflow-focused-unselected-tab');
});
