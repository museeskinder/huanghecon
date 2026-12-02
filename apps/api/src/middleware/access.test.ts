import { describe, expect, it } from "vitest";
import { app } from "../index.js";

const unavailableBindings = {
  ACCESS_AUD: undefined,
  ACCESS_TEAM_DOMAIN: undefined,
  CONTACT_RECIPIENT_EMAIL: undefined,
  CONTACT_SENDER_EMAIL: undefined,
  DB: {} as D1Database,
  EMAIL: {} as SendEmail,
  PROJECT_IMAGES: {} as R2Bucket,
  TURNSTILE_SECRET_KEY: undefined,
};

describe("admin access middleware", () => {
  it("fails closed when Access configuration is missing", async () => {
    const response = await app.request(
      "/api/admin/projects",
      { method: "GET" },
      unavailableBindings,
    );

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      error: "Admin authentication is not configured.",
    });
  });

  it("rejects admin requests without an Access bearer token", async () => {
    const response = await app.request(
      "/api/admin/projects",
      { method: "GET" },
      {
        ...unavailableBindings,
        ACCESS_AUD: "test-audience",
        ACCESS_TEAM_DOMAIN: "team.cloudflareaccess.com",
      },
    );

    expect(response.status).toBe(401);
  });
});
