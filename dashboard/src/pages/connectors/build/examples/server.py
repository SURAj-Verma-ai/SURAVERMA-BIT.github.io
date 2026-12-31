from typing import Annotated

from mcp.server import MCPServer
from mcp.types import CallToolResult, TextContent, ToolAnnotations
from pydantic import Field

READS = ToolAnnotations(readOnlyHint=True)
CHANGES = ToolAnnotations(readOnlyHint=False)

server = MCPServer("Reading List", version="1.0.0")
books = {
    "b1": {"id": "b1", "title": "The Sea", "status": "to read"},
}


@server.tool(title="Search books", annotations=READS)
def search_books(
    query: Annotated[str, Field(description="Words in the title")],
) -> list[dict]:
    """Find books by title. Returns each book's id, title and status."""
    words = query.lower()
    return [b for b in books.values() if words in b["title"].lower()]


@server.tool(title="Add a book", annotations=CHANGES)
def add_book(
    title: Annotated[
        str, Field(min_length=1, description="The full title")
    ],
) -> dict:
    """Add one book to the list. Returns the new book with its id."""
    if any(b["title"].lower() == title.lower() for b in books.values()):
        problem = f"{title} is already on the reading list."
        return CallToolResult(
            is_error=True, content=[TextContent(type="text", text=problem)]
        )
    new = f"b{len(books) + 1}"
    books[new] = {"id": new, "title": title, "status": "to read"}
    return books[new]


if __name__ == "__main__":
    server.run(transport="streamable-http", port=8000)
