import {
  createMcpExpressApp, getOAuthProtectedResourceMetadataUrl,
  mcpAuthMetadataRouter, requireBearerAuth,
} from "@modelcontextprotocol/express";
import { toNodeHandler } from "@modelcontextprotocol/node";
import {
  createMcpHandler, McpServer, OAuthError, OAuthErrorCode,
} from "@modelcontextprotocol/server";
import { createRemoteJWKSet, jwtVerify } from "jose";

const ADDRESS = process.env.ADDRESS; // this server: https://mcp.example.com/mcp
const SIGN_IN = process.env.SIGN_IN; // your sign-in server: https://auth.example.com

const keys = createRemoteJWKSet(new URL(`${SIGN_IN}/.well-known/jwks.json`));
const books = { "person-1": [{ id: "b1", title: "Emma", status: "to read" }] };

// Accept a token only if your sign-in server made it, for this server,
// and it has not run out.
async function verifyAccessToken(token) {
  try {
    const { payload } = await jwtVerify(token, keys, {
      algorithms: ["RS256"],
      issuer: SIGN_IN,
      audience: ADDRESS,
      requiredClaims: ["exp", "sub"],
    });
    return {
      token,
      clientId: payload.client_id ?? "",
      scopes: (payload.scope ?? "").split(" "),
      expiresAt: payload.exp,
      resource: new URL(ADDRESS),
      extra: { person: payload.sub },
    };
  } catch {
    throw new OAuthError(OAuthErrorCode.InvalidToken, "Please sign in again.");
  }
}

function readingList({ authInfo }) {
  const server = new McpServer({ name: "Reading List", version: "1.0.0" });
  server.registerTool("my_books", {
    title: "My books",
    description: "Every book on this person's list, with its id, title and status.",
    annotations: { readOnlyHint: true },
  }, async () => {
    const mine = books[authInfo.extra.person] ?? [];
    return { content: [{ type: "text", text: JSON.stringify(mine) }] };
  });
  return server;
}

const resourceServerUrl = new URL(ADDRESS);
const metadata = await fetch(`${SIGN_IN}/.well-known/oauth-authorization-server`);
const oauthMetadata = await metadata.json();
const signedIn = requireBearerAuth({
  verifier: { verifyAccessToken },
  requiredScopes: ["books"],
  resourceMetadataUrl: getOAuthProtectedResourceMetadataUrl(resourceServerUrl),
});

const app = createMcpExpressApp({
  host: "0.0.0.0",
  allowedHosts: [resourceServerUrl.hostname],
});
const handle = toNodeHandler(createMcpHandler(readingList));
app.use(mcpAuthMetadataRouter({
  oauthMetadata, resourceServerUrl, scopesSupported: ["books"],
}));
app.all("/mcp", signedIn, (req, res) => handle(req, res, req.body));
app.listen(process.env.PORT ?? 8000);
