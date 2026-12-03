import {
  action,
  answer,
  asUser,
  createAnswer,
  createQuestion,
  expect,
  expectNumeric,
  login,
  numeric,
  openQuestion,
  ownProfile,
  profileNav,
  region,
  test,
} from '../baseline/helpers';

test('ADD-REQ-006 (REQ-4.2, REQ-7.1): Record an answer upvote in the author reputation history', async ({ page, browser }, info) => {
  const title = await createQuestion(browser, info, 'question_creator', 'SO Answer Upvote Reputation History');
  await createAnswer(browser, title, 'activity_user');
  await login(page, 'answer_voter');
  await openQuestion(page, title);
  const targetAnswer = answer(page, 'Stack User');
  const author = region(targetAnswer, 'Author');
  const upvote = action(targetAnswer, 'Up vote');

  await test.step('Upvote the answer and verify that the author gains 10 reputation', async () => {
    const reputationBefore = await numeric(author, 'Reputation');
    await expectNumeric(targetAnswer, 'Score', 0);
    await expect(upvote).toHaveAttribute('aria-pressed', 'false');
    await upvote.click();
    await expectNumeric(targetAnswer, 'Score', 1);
    await expect(upvote).toHaveAttribute('aria-pressed', 'true');
    await expectNumeric(author, 'Reputation', reputationBefore + 10);
  });

  await test.step('Find the new +10 entry in the answer author’s reputation history', async () => {
    await asUser(browser, 'activity_user', async authorPage => {
      await ownProfile(authorPage);
      await action(profileNav(authorPage), 'Reputation').click();
      const history = region(authorPage, 'Reputation history');
      await expect(history).toBeVisible();
      const upvotedAnswerParent = action(history, title);
      await expect(upvotedAnswerParent, 'Reputation history links to the question containing the newly upvoted answer').toBeVisible();
      const entry = upvotedAnswerParent.locator('..');
      await expect(entry).toContainText(/answer upvoted/i);
      await expect(entry.getByText('+10', { exact: true })).toBeVisible();
    });
  });
});
