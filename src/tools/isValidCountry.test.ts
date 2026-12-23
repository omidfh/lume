import { describe, it, expect } from "vitest";
import { isValidCountry } from "./isValidCountry";

describe("test country inputs", () => {
  it("england", () => {
    expect(isValidCountry("england")).toBe(true);
  });

  it("empty string", () => {
    expect(isValidCountry("")).toBe(false);
  });
  it("spaced empty string", () => {
    expect(isValidCountry(" ")).toBe(false);
  });
});
