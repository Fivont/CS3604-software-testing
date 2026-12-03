import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

const originalBody = 'I am building a Node.js client that retries idempotent HTTP requests when a connection times out. The service can receive the same operation twice, because a response can be lost after the server has already processed it. How should I use an idempotency key to keep repeated requests safe?';

test('ADD-REQ-003 (REQ-3.4): Selecting an older question revision loads its saved body', async ({ page }) => {
  const title = `SO Question Revision Selection ${randomUUID().slice(0, 8)}`;
  const firstBody = `${originalBody} Set a maximum of three retry attempts.`;
  const latestBody = `${originalBody} Use a ten-second deadline for all retry attempts.`;
  const post = page.getByRole('region', { name: 'Question post', exact: true });
  const body = page.getByRole('textbox', { name: 'Body', exact: true });

  await test.step('Sign in and publish a question', async () => {
    await page.goto('/');
    await page.getByRole('banner').getByRole('button', { name: 'Log in', exact: true }).click();
    const login = page.getByRole('region', { name: 'Log in', exact: true });
    await login.getByLabel('Email', { exact: true }).fill(process.env.STACKOVERFLOW_TEST_EMAIL ?? 'question_editor@example.com');
    await login.getByLabel('Password', { exact: true }).fill(process.env.STACKOVERFLOW_TEST_PASSWORD ?? 'Password123!');
    await login.getByRole('button', { name: 'Log in', exact: true }).click();
    const feed = page.getByRole('region', { name: 'Question feed', exact: true });
    await feed.getByRole('button', { name: 'Ask Question', exact: true }).click();
    await page.getByRole('textbox', { name: 'Title', exact: true }).fill(title);
    await body.fill(originalBody);
    await page.getByRole('textbox', { name: 'Tags', exact: true }).fill('http');
    await page.getByRole('button', { name: 'Post Your Question', exact: true }).click();
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(post).toContainText(originalBody);
  });

  await test.step('Save two revisions with distinct bodies', async () => {
    const revisions = [
      { text: firstBody, summary: 'Document the retry attempt limit.' },
      { text: latestBody, summary: 'Document the overall deadline.' },
    ];
    for (const revision of revisions) {
      await post.getByRole('button', { name: 'Edit', exact: true }).click();
      await body.fill(revision.text);
      await page.getByRole('textbox', { name: 'Edit Summary', exact: true }).fill(revision.summary);
      await page.getByRole('button', { name: 'Save edits', exact: true }).click();
      await expect(post).toContainText(revision.text);
    }
  });

  await test.step('Select Revision 1 and check the editor body', async () => {
    await post.getByRole('button', { name: 'Edit', exact: true }).click();
    await expect(body).toHaveValue(latestBody);
    const revisions = page.getByRole('combobox', { name: 'Rev', exact: true });
    await revisions.selectOption({ label: 'Revision 1' });
    await expect(revisions.getByRole('option', { selected: true })).toHaveText('Revision 1');
    await expect(body, 'The editor loads the body saved in Revision 1').toHaveValue(firstBody);
  });
});
