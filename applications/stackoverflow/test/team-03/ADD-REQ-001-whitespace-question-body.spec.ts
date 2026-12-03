import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

const whitespaceBody = ' '.repeat(220);
const bodyRequired = 'Question body is required (minimum 220 characters)';

test('ADD-REQ-001 (REQ-3.3): Reject a question body containing only 220 spaces', async ({ page }) => {
  const title = `SO Whitespace Body Boundary ${randomUUID().slice(0, 8)}`;
  const body = page.getByRole('textbox', { name: 'Body', exact: true });

  await test.step('Sign in and open Ask Question', async () => {
    await page.goto('/');
    await page.getByRole('banner').getByRole('button', { name: 'Log in', exact: true }).click();
    const login = page.getByRole('region', { name: 'Log in', exact: true });
    await login.getByLabel('Email', { exact: true }).fill(process.env.STACKOVERFLOW_TEST_EMAIL ?? 'question_creator@example.com');
    await login.getByLabel('Password', { exact: true }).fill(process.env.STACKOVERFLOW_TEST_PASSWORD ?? 'Password123!');
    await login.getByRole('button', { name: 'Log in', exact: true }).click();
    const feed = page.getByRole('region', { name: 'Question feed', exact: true });
    await feed.getByRole('button', { name: 'Ask Question', exact: true }).click();
  });

  await test.step('Submit a valid title and tag with exactly 220 spaces in Body', async () => {
    await page.getByRole('textbox', { name: 'Title', exact: true }).fill(title);
    await body.fill(whitespaceBody);
    expect(await body.inputValue()).toBe(whitespaceBody);
    await page.getByRole('textbox', { name: 'Tags', exact: true }).fill('http');
    await page.getByRole('button', { name: 'Post Your Question', exact: true }).click();
  });

  await test.step('Check that the editor rejects the blank body', async () => {
    const error = page.getByRole('alert').getByText(bodyRequired, { exact: true });
    const published = page.getByRole('heading', { name: title, exact: true });
    await expect(error.or(published)).toBeVisible();
    expect(await published.isVisible(), 'A body containing only spaces must not publish a question').toBe(false);
    await expect(error).toBeVisible();
    await expect(body).toBeEditable();
  });
});
