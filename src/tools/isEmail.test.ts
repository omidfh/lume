import { describe, it, expect } from "vitest";
import { isEmail } from "./isEmail";

describe("valid emails", () => {
  it("short but ok", () => {
    expect(isEmail("a@b.com")).toBe(true);
  });

  it("ok with . in it ", () => {
    expect(isEmail("name.last@mail.co")).toBe(true);
  });
  it("empty space around", () => {
    expect(isEmail("  a@b.com  ")).toBe(true);
  });
});
describe("invalid emails", () => {
  it("no @  and no . ", () => {
    expect(isEmail("abc")).toBe(false);
  });

  it("no . ", () => {
    expect(isEmail("a@b")).toBe(false);
  });
  it("space between", () => {
    expect(isEmail("a@a b@c.com")).toBe(false);
  });
  it("empty string", () => {
    expect(isEmail("")).toBe(false);
  });
});
