@server.tool(title="Find orders", annotations=READS)
def find_orders(
    status: Annotated[
        Literal["open", "sent", "delivered"],
        Field(description="Which orders to find"),
    ],
    since: Annotated[
        date | None, Field(description="Earliest order date: 2026-12-31")
    ] = None,
    limit: Annotated[int, Field(ge=1, le=20, description="How many")] = 10,
) -> list[dict]:
    """Find a person's orders by status, newest first. Use it when they ask
    where an order is. Returns each order's id, title, status and url."""
