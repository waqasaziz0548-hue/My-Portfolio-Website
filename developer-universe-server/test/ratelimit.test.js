process.env.TEST_RATE_LIMIT = '1';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { app, request, fakeDb, rows } from './helpers.js';

test('login is rate limited after 10 attempts; contact after 5', async () => {
  fakeDb([[/FROM dbo\.Admins WHERE Email/, rows()]]);
  let last;
  for (let i = 0; i < 11; i++) last = await request(app).post('/api/v1/auth/login').send({ email: 'a@b.co', password: 'x' });
  assert.equal(last.status, 429); assert.equal(last.body.success, false);
  const msg = { name: 'Test User', email: 'a@b.co', subject: 'Hello', message: 'A sufficiently long message.', website: 'bot' };
  let c; for (let i = 0; i < 6; i++) c = await request(app).post('/api/v1/contact').send(msg);
  assert.equal(c.status, 429);
});
