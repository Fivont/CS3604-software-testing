import { expect, test } from '@playwright/test';

test('ADD-REQ-008 (REQ-7.4): An anonymous response does not disclose another user private votes', async ({ request }) => {
  const response = await request.get('/api/state');
  expect(response.status()).toBe(200);
  const state = await response.json();
  expect(state.currentUser).toBeNull();
  const user = state.users.find((item: { email: string }) => item.email === 'activity_user@example.com');
  expect(user, 'The course activity_user fixture exists').toBeTruthy();
  const disclosedVotes = user.privateVotes ?? [];
  console.log(JSON.stringify({ case: 'ADD-REQ-008', status: response.status(), currentUser: state.currentUser, account: user.email, privateVotes: disclosedVotes }, null, 2));
  expect(disclosedVotes, 'Private voting history is available only to its owner').toEqual([]);
});

