import test from "node:test";
import assert from "node:assert/strict";
import contributor from "../site/assets/contributor.js";

const { validUsername } = contributor;

test("validUsername accepts valid GitHub usernames", () => {
  const names = [
    "owo",
    "a",
    "123",
    "hello-world",
    "a-b-c",
    "a1b2c3",
    "a".repeat(39),
  ];

  for (const name of names) {
    assert.equal(validUsername(name), true, name);
  }
});

test("validUsername rejects invalid GitHub usernames", () => {
  const names = [
    "",
    "a".repeat(40),
    "-a",
    "a-",
    "a--b",
    "hello world",
    "hello_world",
    "hello.world",
    "<script>",
    null,
    undefined,
    123,
  ];

  for (const name of names) {
    assert.equal(validUsername(name), false, String(name));
  }
});