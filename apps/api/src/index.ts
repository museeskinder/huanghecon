import { createDb } from "./db/client.js";
import { projects } from "./db/schema.js";

interface Bindings {
  DB: D1Database;
}

export default {
  async fetch(request: Request, env: Bindings): Promise<Response> {
    const url = new URL(request.url);
    if (request.method !== "GET" || url.pathname !== "/health") {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    await createDb(env.DB)
      .select({ id: projects.id })
      .from(projects)
      .limit(1);

    return Response.json({ status: "ok" });
  },
};
