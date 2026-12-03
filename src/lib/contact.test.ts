import { describe, expect, it } from "vitest";
import { validateContact, type ContactInput } from "./contact";

const valid: ContactInput = {
  name: "Sam Rider",
  email: "sam@example.com",
  phone: "",
  topic: "Getting a finance quote",
  message: "I'd like to talk about finance.",
  consent: true,
};

describe("validateContact", () => {
  it("accepts a complete message, with the phone number optional", () => {
    expect(validateContact(valid)).toEqual({});
    expect(validateContact({ ...valid, phone: "07700 900123" })).toEqual({});
  });

  it("flags each missing or invalid field", () => {
    const errors = validateContact({ name: "", email: "nope", phone: "123", topic: "", message: "hi", consent: false });
    expect(Object.keys(errors).sort()).toEqual(["consent", "email", "message", "name", "phone", "topic"]);
  });

  it("asks for an email address when it is blank", () => {
    expect(validateContact({ ...valid, email: "  " }).email).toBe("Enter your email address.");
  });
});
