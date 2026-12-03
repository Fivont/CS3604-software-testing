import { action, answer, comment, createAnswer, createQuestion, expect, login, openQuestion, publishComment, suffix, test } from '../baseline/helpers';

test('ADD-REQ-007 (REQ-5.5, REQ-5.7): Deleting an own answer comment removes it after reload', async ({ page, browser }, info) => {
  const title = await createQuestion(browser, info, 'question_creator', 'SO Answer Comment Delete');
  await createAnswer(browser, title, 'helpful_user');
  await login(page, 'comment_delete_user');
  await openQuestion(page, title);
  const target = answer(page, 'Helpful User');
  const text = `Please clarify this retry condition. ${suffix(info)}`;
  await publishComment(target, text);
  const ownComment = comment(target, text);
  const deletion = page.waitForResponse(response => response.request().method() === 'DELETE' && response.url().includes('/api/comments/'));
  await action(ownComment, 'Delete').click();
  const response = await deletion;
  expect(response.status()).toBe(200);
  await expect.soft(ownComment, 'The deleted answer comment disappears immediately').toHaveCount(0);
  const immediateCount = await ownComment.count();
  await page.reload();
  await expect(target).toBeVisible();
  const afterReloadCount = await comment(target, text).count();
  console.log(JSON.stringify({ case: 'ADD-REQ-007', title, comment: text, deleteStatus: response.status(), immediateCount, afterReloadCount }));
  await page.screenshot({ path: info.outputPath('ADD-REQ-007.png'), fullPage: true });
  await expect(comment(target, text), 'The deleted answer comment stays absent after reload').toHaveCount(0);
});

