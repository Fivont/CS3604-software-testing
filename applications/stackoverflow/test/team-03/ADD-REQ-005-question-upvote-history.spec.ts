import {
  action,
  activity,
  createQuestion,
  expect,
  expectNumeric,
  login,
  openQuestion,
  post,
  test,
} from '../baseline/helpers';

test('ADD-REQ-005 (REQ-3.6, REQ-7.4): Record a question upvote in the voter activity', async ({ page, browser }, info) => {
  const title = await createQuestion(browser, info, 'question_creator', 'SO Question Upvote History');
  await login(page, 'question_upvoter');
  await openQuestion(page, title);
  const question = post(page);
  const upvote = action(question, 'Up vote');

  await test.step('Upvote the question and verify that the vote survives reload', async () => {
    await expectNumeric(question, 'Score', 0);
    await expect(upvote).toHaveAttribute('aria-pressed', 'false');
    await upvote.click();
    await expectNumeric(question, 'Score', 1);
    await expect(upvote).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    await expectNumeric(question, 'Score', 1);
    await expect(upvote).toHaveAttribute('aria-pressed', 'true');
  });

  await test.step('Find the new question upvote in the voter’s own history', async () => {
    const votes = await activity(page, 'Votes');
    await expect(votes.getByRole('heading', { name: 'Votes', exact: true })).toBeVisible();
    const votedQuestion = action(votes, title);
    await expect(votedQuestion, 'Votes shows the question this user just upvoted').toBeVisible();
    await expect(votedQuestion.locator('..')).toContainText(/upvote/i);
  });
});
