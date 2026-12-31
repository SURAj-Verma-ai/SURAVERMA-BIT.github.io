import serverPy from "./examples/server.py?raw";
import serverJs from "./examples/server.mjs?raw";
import ordersPy from "./examples/orders.py?raw";
import ordersJs from "./examples/orders.mjs?raw";
import privatePy from "./examples/private.py?raw";
import privateJs from "./examples/private.mjs?raw";

const clean = (code) => code.replace(/\r\n/g, "\n").trim();
const both = (python, js) => [
  { name: "server.py", lang: "python", code: clean(python) },
  { name: "server.mjs", lang: "js", code: clean(js) },
];
const shell = (python, js) => [
  { name: "Terminal", lang: "shell", code: python },
  { name: "Terminal", lang: "shell", code: js },
];
const part = (code, from, to) => { const all = clean(code); return all.slice(all.indexOf(from), all.indexOf(to)).trim(); };
const json = (value) => JSON.stringify(value, null, 2);

export const server = both(serverPy, serverJs);
export const orders = both(ordersPy, ordersJs);
export const privateServer = both(privatePy, privateJs);

/** The example's second tool on its own, cut from the file so it is always the same code. */
export const addBook = part(serverPy, '@server.tool(title="Add a book"', 'if __name__');

export const install = shell(
  'pip install "mcp>=2,<3"',
  "npm install @modelcontextprotocol/server@2 @modelcontextprotocol/express@2 @modelcontextprotocol/node@2 express zod",
);
export const run = shell("python server.py", "node server.mjs");
export const installPrivate = shell('pip install "mcp>=2,<3"', "npm install jose");

export const exchange = [
  { name: "Request", lang: "json", code: json({ method: "tools/call", params: { name: "search_books", arguments: { query: "sea" } } }) },
  { name: "Answer", lang: "json", code: json({ content: [{ type: "text", text: '[{"id":"b1","title":"The Sea","status":"to read"}]' }] }) },
];

export const inspect = [
  { name: "List your tools", lang: "shell", code: "npx @modelcontextprotocol/inspector --cli http://127.0.0.1:8000/mcp --method tools/list" },
  { name: "Call one", lang: "shell", code: "npx @modelcontextprotocol/inspector --cli http://127.0.0.1:8000/mcp --method tools/call --tool-name search_books --tool-arg query=sea" },
];

export const hints = both(
  "# Runs when the person asks\nREADS = ToolAnnotations(readOnlyHint=True)\n\n# Shows the change and waits for approval\nCHANGES = ToolAnnotations(readOnlyHint=False)",
  "// Runs when the person asks\nannotations: { readOnlyHint: true },\n\n// Shows the change and waits for approval\nannotations: { readOnlyHint: false },",
);

export const answers = [
  { name: "Items", lang: "json", code: json([{ id: "o_1042", title: "Desk lamp", status: "sent", url: "https://example.com/orders/1042" }]) },
  { name: "Error", lang: "json", code: json({ isError: true, content: [{ type: "text", text: "Emma is already on the reading list." }] }) },
  { name: "Too many requests", lang: "http", code: "HTTP/1.1 429 Too Many Requests\nRetry-After: 30" },
];

export const signIn = [
  { name: "1. Your server refuses", lang: "http", code: 'HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource/mcp"' },
  { name: "2. Your server names its sign-in", lang: "json", code: json({
    resource: "https://mcp.example.com/mcp",
    authorization_servers: ["https://auth.example.com"],
    scopes_supported: ["books"],
  }) },
  { name: "3. Your sign-in server describes itself", lang: "json", code: json({
    issuer: "https://auth.example.com",
    authorization_endpoint: "https://auth.example.com/authorize",
    token_endpoint: "https://auth.example.com/token",
    registration_endpoint: "https://auth.example.com/register",
    revocation_endpoint: "https://auth.example.com/revoke",
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    token_endpoint_auth_methods_supported: ["none"],
    code_challenge_methods_supported: ["S256"],
  }) },
];

export const prompt = [{ name: "Prompt", lang: "text", code: `Read https://xiteai.com/connectors/build/ and follow it.
Build an MCP server that connects [your app] to XOS1.
People should be able to: [the things they will ask for].
Mark a tool read-only only if it changes nothing.
When it is finished, go through the checklist at the end of the guide and tell me anything that does not pass.` }];
