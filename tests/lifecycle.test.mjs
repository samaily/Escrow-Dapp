import test from "node:test";
import assert from "node:assert/strict";
import { availableActions } from "../lib/contract/lifecycle.ts";

const parties = { buyer: "0xBuyer", seller: "0xSeller", arbiter: "0xArbiter" };
const actions = (state, now, account) => availableActions(state, 100n, now, parties, account);

test("buyer can release and dispute before the deadline", () => {
  assert.deepEqual(actions(0, 99n, "0xbuyer"), ["release", "dispute"]);
});
test("buyer can refund at the deadline and can still release", () => {
  assert.deepEqual(actions(0, 100n, parties.buyer), ["release", "refund"]);
});
test("seller can dispute before the deadline only", () => {
  assert.deepEqual(actions(0, 99n, parties.seller), ["dispute"]);
  assert.deepEqual(actions(0, 100n, parties.seller), []);
});
test("only the arbiter can resolve an active dispute", () => {
  assert.deepEqual(actions(3, 99n, parties.arbiter), ["sellerWins", "buyerWins"]);
  assert.deepEqual(actions(3, 99n, parties.buyer), []);
});
test("settled, disconnected and unrelated accounts have no actions", () => {
  for (const state of [1, 2]) assert.deepEqual(actions(state, 101n, parties.buyer), []);
  assert.deepEqual(actions(0, 99n, undefined), []);
  assert.deepEqual(actions(0, 99n, "0xOther"), []);
});
