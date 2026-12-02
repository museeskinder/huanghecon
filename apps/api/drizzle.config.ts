import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/schema.ts",
  out: "./migrations",
  driver: "d1-http",
  dbCredentials: {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID ?? "",
    databaseId:
      process.env.D1_DATABASE_ID ??
      "a98e4421-4a7b-4bdf-9479-0512403584ec",
    token: process.env.CLOUDFLARE_D1_TOKEN ?? "",
  },
});
