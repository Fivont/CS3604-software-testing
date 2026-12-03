import {
  answer,
  createQuestion,
  expect,
  login,
  openQuestion,
  publishAnswer,
  suffix,
  test,
} from '../baseline/helpers';
import { answerBody } from '../baseline/fixtures/data';

// REQ-4.6 specifies a confirmation button labelled "Confirm deletion".
test('ADD-REQ-004 (REQ-4.6): Show the answer deletion confirmation label', async ({ page, browser }, info) => {
  const title = await createQuestion(browser, info, 'question_creator', 'SO Answer Delete Confirmation Label');
  const text = `${answerBody} (Test ${suffix(info)})`;
  await login(page, 'answer_delete_user');
  await openQuestion(page, title);
  await publishAnswer(page, text);

  const ownAnswer = answer(page, 'Stack User').filter({ hasText: text });
  await ownAnswer.getByRole('button', { name: 'Delete', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Confirm deletion', exact: true });
  await expect(dialog).toBeVisible();

  const confirmButton = dialog.getByRole('button', { name: 'Confirm deletion', exact: true });
  await expect(confirmButton).toBeVisible();
  await expect(confirmButton).toHaveText('Confirm deletion', { useInnerText: true });

  const backgroundColor = await confirmButton.evaluate(button => getComputedStyle(button).backgroundColor);
  await expect.soft(confirmButton, 'The confirmation label must differ in color from its background')
    .not.toHaveCSS('color', backgroundColor);

  await confirmButton.click();
  await expect(ownAnswer).toHaveCount(0);
});
