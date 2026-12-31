server.registerTool("find_orders", {
  title: "Find orders",
  description:
    "Find a person's orders by status, newest first. Use it when they ask " +
    "where an order is. Returns each order's id, title, status and url.",
  inputSchema: z.object({
    status: z.enum(["open", "sent", "delivered"])
      .describe("Which orders to find"),
    since: z.iso.date().optional()
      .describe("Earliest order date: 2026-12-31"),
    limit: z.number().int().min(1).max(20).default(10)
      .describe("How many"),
  }),
  annotations: { readOnlyHint: true },
}, findOrders);
