import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/app.js';

let server;
let baseUrl;

before(async () => {
        server = createApp().listen(0);
        await once(server, 'listening');
        baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('GET /healthz 回傳OK', async () => {
        const res = await fetch(`${baseUrl}/healthz`);
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), {status: 'ok'});
});

test('GET /version 回傳1.0.0', async () => {
        const res = await fetch(`${baseUrl}/version`);
        assert.equal(res.status, 200);
        assert.deepEqual(await res.json(), {version: 'dev' });
});


test('GET /add 參數錯誤回傳400', async () => {
        const res = await fetch(`${baseUrl}/add?a=x&b=1`);
        assert.equal(res.status, 400);
});

test('GET /add 正確計算', async () => {
        const res = await fetch(`${baseUrl}/add?a=2&b=3`);
        assert.deepEqual(await res.json(), {result: 5});
});

test('GET /divide 參數錯誤回傳400', async () => {
        const res = await fetch(`${baseUrl}/divide?a=4&b=0`);
        assert.equal(res.status, 400);
});

test('GET /divide 正確計算', async () => {
        const res = await fetch(`${baseUrl}/divide?a=4&b=2`);
        assert.deepEqual(await res.json(), {result: 2});
});


