import { test } from 'node:test';
import assert from 'node:assert/strict';
import {add, divide} from '../src/math.js';

test('add() 正確相加', () => {
        assert.equal(add(1,2), 3);
});

test('divide() 除以0會丟錯', () => {
        assert.throws(() => divide(1, 0), /Division by zero/);
});
