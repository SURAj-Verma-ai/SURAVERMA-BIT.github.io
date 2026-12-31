import { createMcpExpressApp } from "@modelcontextprotocol/express";
import { toNodeHandler } from "@modelcontextprotocol/node";
import {
  createMcpHandler, McpServer,
} from "@modelcontextprotocol/server";
import { z } from "zod";

const books = new Map([
  ["b1", { id: "b1", title: "The Sea", status: "to read" }],
]);
const text = (value) => ({ content: [{ type: "text", text: value }] });
const has = (book, words) =>
  book.title.toLowerCase().includes(words.toLowerCase());

function readingList() {
  const server = new McpServer({
    name: "Reading List", version: "1.0.0",
  });

  server.registerTool("search_books", {
    title: "Search books",
    description: "Find books by title. Returns id, title and status.",
    inputSchema: z.object({
      query: z.string().describe("Words in the title"),
    }),
    annotations: { readOnlyHint: true },
  }, async ({ query }) => {
    const found = [...books.values()].filter((book) => has(book, query));
    return text(JSON.stringify(found));
  });

  server.registerTool("add_book", {
    title: "Add a book",
    description: "Add one book to the list. Returns the new book.",
    inputSchema: z.object({
      title: z.string().min(1).describe("The full title"),
    }),
    annotations: { readOnlyHint: false },
  }, async ({ title }) => {
    const same = (b) => b.title.toLowerCase() === title.toLowerCase();
    if ([...books.values()].some(same)) {
      const problem = `${title} is already on the reading list.`;
      return { ...text(problem), isError: true };
    }
    const book = { id: `b${books.size + 1}`, title, status: "to read" };
    books.set(book.id, book);
    return text(JSON.stringify(book));
  });

  return server;
}

const app = createMcpExpressApp();
const handle = toNodeHandler(createMcpHandler(readingList));
app.all("/mcp", (req, res) => handle(req, res, req.body));
app.listen(8000, "127.0.0.1", () => console.log("Ready"));
