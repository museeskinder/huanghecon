import { describe, expect, it } from "vitest";
import { app } from "./index.js";

describe("contact endpoint", () => {
  it("rejects honeypot submissions without touching configured services", async () => {
    const response = await app.request(
      "/api/contact",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Automation",
          email: "bot@example.com",
          message: "Spam",
          turnstileToken: "unused-token",
          website: "filled-in",
        }),
      },
      {
        ACCESS_AUD: undefined,
        ACCESS_TEAM_DOMAIN: undefined,
        CONTACT_RECIPIENT_EMAIL: undefined,
        CONTACT_SENDER_EMAIL: undefined,
        DB: {} as D1Database,
        EMAIL: {} as SendEmail,
        PROJECT_IMAGES: {} as R2Bucket,
        TURNSTILE_SECRET_KEY: undefined,
      },
    );

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: "Submission could not be processed.",
    });
  });
});
