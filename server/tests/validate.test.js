import { describe, it, expect } from "vitest";
import { validateEvent } from "../validate.js";

const good = { title: "Hackathon", date: "2026-12-30" };

describe("validateEvent", () => {
  it("accepts a good event", () => {
    expect(validateEvent(good)).toBeNull();
  });

  it("needs a title", () => {
    const error = validateEvent({ ...good, title: "" });
    expect(error).toBe("Title is required");
  });

  it("refuses a wrong date", () => {
    const error = validateEvent({ ...good, date: "hello" });
    expect(error).toBe("Date is not valid");
  });
});
