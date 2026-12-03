import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

const body = 'I am building a Node.js client that retries idempotent HTTP requests when a connection times out. The service can receive the same operation twice, because a response can be lost after the server has already processed it. How should I use an idempotency key to keep repeated requests safe?';

test('ADD-REQ-002 (REQ-3.3): Selecting a tag suggestion does not publish the typed prefix as a tag', async ({ page }) => {
  const title = `SO Tag Suggestion Prefix ${randomUUID().slice(0, 8)}`;
  const questionHeading = page.getByRole('heading', { name: title, exact: true });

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

  await test.step('Choose node.js using its prefix and publish the question', async () => {
    await page.getByRole('textbox', { name: 'Title', exact: true }).fill(title);
    await page.getByRole('textbox', { name: 'Body', exact: true }).fill(body);
    await page.getByRole('textbox', { name: 'Tags', exact: true }).fill('http,nod');
    const suggestions = page.getByRole('region', { name: 'Suggestions', exact: true });
    await suggestions.getByRole('button', { name: 'node.js', exact: true }).click();
    await page.getByRole('button', { name: 'Post Your Question', exact: true }).click();
    await expect(questionHeading).toBeVisible();
  });

  await test.step('Reload and check the published tags', async () => {
    await page.reload();
    await expect(questionHeading).toBeVisible();
    const post = page.getByRole('region', { name: 'Question post', exact: true });
    await expect(post.getByRole('button', { name: 'http', exact: true })).toBeVisible();
    await expect(post.getByRole('button', { name: 'node.js', exact: true })).toBeVisible();
    await expect(post.getByRole('button', { name: 'nod', exact: true }), 'The typed prefix must not be published as a tag').toHaveCount(0);
  });
});
