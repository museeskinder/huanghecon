import { describe, expect, it } from "vitest";
import {
  ContactArchiveRecordSchema,
  ContactRequestSchema,
} from "./contact.js";

describe("Contact schemas", () => {
  it("requires a valid email, message, and Turnstile token", () => {
    const result = ContactRequestSchema.safeParse({
      name: "A Client",
      email: "not-an-email",
      message: "Please contact me.",
      turnstileToken: "",
    });

    expect(result.success).toBe(false);
  });

  it("keeps anti-spam fields out of archived records", () => {
    const result = ContactArchiveRecordSchema.safeParse({
      id: "submission-id",
      name: "A Client",
      email: "client@example.com",
      phone: null,
      message: "Please contact me.",
      createdAt: "2026-12-01T10:00:00.000Z",
      turnstileToken: "token",
      website: "",
    });

    expect(result.success).toBe(false);
  });
});
