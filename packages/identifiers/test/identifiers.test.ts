import { describe, expect, it } from "vitest";
import { isClientId, isDisplayName, isRandomTokenFormat, isUuidV4, MAX_NAME_LENGTH, newUuidV4, randomToken } from "../src/index.js";
import { vectors } from "../../../contract/test/vectors.js";

describe("isUuidV4", () => {
  it.each(vectors.uuid_v4.valid)("accepts %s", (value) => {
    expect(isUuidV4(value)).toBe(true);
  });

  it.each(vectors.uuid_v4.invalid)("rejects '$value' ($reason)", ({ value }) => {
    expect(isUuidV4(value)).toBe(false);
  });

  it("accepts what newUuidV4 generates", () => {
    for (let i = 0; i < 100; i++) {
      expect(isUuidV4(newUuidV4())).toBe(true);
    }
  });
});

describe("isClientId", () => {
  it.each(vectors.client_id.valid)("accepts %s", (value) => {
    expect(isClientId(value)).toBe(true);
  });

  it.each(vectors.client_id.invalid)("rejects '$value' ($reason)", ({ value }) => {
    expect(isClientId(value)).toBe(false);
  });
});

describe("isDisplayName", () => {
  it.each(["A", "山田 太郎", "Café", "a".repeat(MAX_NAME_LENGTH), "😀".repeat(MAX_NAME_LENGTH)])("accepts %s", (value) => {
    expect(isDisplayName(value)).toBe(true);
  });

  it.each([
    ["empty", ""],
    ["leading whitespace", " name"],
    ["trailing whitespace", "name "],
    ["surrounding Unicode whitespace", "\u3000name\u3000"],
    ["65 code points", "a".repeat(MAX_NAME_LENGTH + 1)],
    ["65 supplementary code points", "😀".repeat(MAX_NAME_LENGTH + 1)],
    ["control", "na\u0000me"],
    ["format", "na\u200bme"],
    ["surrogate", "na\ud800me"],
    ["private-use", "na\ue000me"],
    ["unassigned", "na\u0378me"],
    ["line separator", "na\u2028me"],
    ["paragraph separator", "na\u2029me"],
    ["NFD", "Cafe\u0301"],
  ])("rejects %s", (_reason, value) => {
    expect(isDisplayName(value)).toBe(false);
  });
});

describe("random tokens", () => {
  it.each(vectors.random_token.valid)("accepts %s", (value) => {
    expect(isRandomTokenFormat(value)).toBe(true);
  });

  it.each(vectors.random_token.invalid)("rejects '$value' ($reason)", ({ value }) => {
    expect(isRandomTokenFormat(value)).toBe(false);
  });

  it("generates distinct tokens in the contract format", () => {
    const tokens = Array.from({ length: 100 }, () => randomToken());
    for (const token of tokens) {
      expect(token).toHaveLength(43);
      expect(isRandomTokenFormat(token)).toBe(true);
    }
    expect(new Set(tokens).size).toBe(tokens.length);
  });
});
