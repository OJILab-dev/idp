import { describe, expect, it } from "vitest";
import { isInitiateLoginUriRegistrable } from "../src/index.js";
import { vectors } from "../../../contract/test/vectors.js";

describe("initiate_login_uri registration (contract vectors)", () => {
  it.each(vectors.initiate_login_uri.valid)("accepts %s", (uri) => {
    expect(isInitiateLoginUriRegistrable(uri)).toBe(true);
  });
  it.each(vectors.initiate_login_uri.invalid)("rejects $value ($reason)", ({ value }) => {
    expect(isInitiateLoginUriRegistrable(value)).toBe(false);
  });
  it("accepts the length boundary and rejects one more character", () => {
    const prefix = "https://app.example.com/";
    const uri = prefix + "a".repeat(vectors.initiate_login_uri.max_length - prefix.length);
    expect(isInitiateLoginUriRegistrable(uri)).toBe(true);
    expect(isInitiateLoginUriRegistrable(uri + "a")).toBe(false);
  });
});
