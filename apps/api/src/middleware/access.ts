import { createRemoteJWKSet, jwtVerify } from "jose";
import type { MiddlewareHandler } from "hono";

interface AccessBindings {
  ACCESS_AUD?: string;
  ACCESS_TEAM_DOMAIN?: string;
}

type AccessEnv = { Bindings: AccessBindings };

const jwksByDomain = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

export const accessAuth: MiddlewareHandler<AccessEnv> = async (c, next) => {
  const domain = c.env.ACCESS_TEAM_DOMAIN?.trim().replace(/^https?:\/\//i, "");
  const audience = c.env.ACCESS_AUD?.trim();
  if (
    !domain ||
    !/^[a-z\d](?:[a-z\d.-]*[a-z\d])?$/i.test(domain) ||
    !audience
  ) {
    return c.json({ error: "Admin authentication is not configured." }, 503);
  }

  const authorization = c.req.header("Authorization");
  const token = authorization?.match(/^Bearer ([^\s]+)$/i)?.[1];
  if (!token) return c.json({ error: "Authentication required." }, 401);

  let jwks = jwksByDomain.get(domain);
  if (!jwks) {
    jwks = createRemoteJWKSet(new URL(`https://${domain}/cdn-cgi/access/certs`));
    jwksByDomain.set(domain, jwks);
  }

  try {
    await jwtVerify(token, jwks, {
      issuer: `https://${domain}`,
      audience,
    });
  } catch (error) {
    const code =
      error instanceof Error && "code" in error ? String(error.code) : "";
    const invalidToken =
      code.startsWith("ERR_JWT") ||
      code.startsWith("ERR_JWS") ||
      code === "ERR_JWKS_NO_MATCHING_KEY";
    if (!invalidToken) {
      return c.json(
        { error: "Admin authentication is temporarily unavailable." },
        503,
      );
    }
    return c.json({ error: "Invalid or expired authentication token." }, 401);
  }

  await next();
};
