import test from 'node:test';
import assert from 'node:assert/strict';
import { addCartItem, orderTotals } from '../src/data/cart.ts';

test('selected quantity is added and existing basket lines are incremented', () => {
  const product = { id: 'sample-1', stock: true };
  const first = addCartItem([], product, 3);
  assert.deepEqual(first, [{ productId: 'sample-1', quantity: 3 }]);
  assert.deepEqual(addCartItem(first, product, 2), [{ productId: 'sample-1', quantity: 5 }]);
  assert.equal(first[0].quantity, 3);
});
test('unavailable products and invalid quantities cannot enter the basket', () => {
  assert.deepEqual(addCartItem([], { id: 'sample-1', stock: false }, 1), []);
  for (const quantity of [0, -1, 1.5, NaN, Infinity]) {
    assert.deepEqual(addCartItem([], { id: 'sample-1', stock: true }, quantity), []);
  }
});
test('basket and checkout totals recalculate the same coupon after quantity changes', () => {
  assert.deepEqual(orderTotals(1000, 'MAHATEX10'), { discount: 100, total: 900 });
  assert.deepEqual(orderTotals(3000, 'MAHATEX10'), { discount: 300, total: 2700 });
  assert.deepEqual(orderTotals(0, 'MAHATEX10'), { discount: 0, total: 0 });
  assert.deepEqual(orderTotals(1000, ''), { discount: 0, total: 1000 });
});
