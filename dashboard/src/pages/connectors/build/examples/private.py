import asyncio
import os
from urllib.parse import urlsplit

import jwt
from mcp.server import MCPServer
from mcp.server.auth.middleware.auth_context import get_access_token
from mcp.server.auth.provider import AccessToken
from mcp.server.auth.settings import AuthSettings
from mcp.server.transport_security import TransportSecuritySettings
from mcp.types import ToolAnnotations

ADDRESS = os.environ["ADDRESS"]  # this server: https://mcp.example.com/mcp
SIGN_IN = os.environ["SIGN_IN"]  # your sign-in server: https://auth.example.com

keys = jwt.PyJWKClient(f"{SIGN_IN}/.well-known/jwks.json")
books = {"person-1": [{"id": "b1", "title": "Emma", "status": "to read"}]}


class Tokens:
    async def verify_token(self, token: str) -> AccessToken | None:
        """Accept a token only if your sign-in server made it, for this server,
        and it has not run out."""
        try:
            key = await asyncio.to_thread(keys.get_signing_key_from_jwt, token)
            claims = jwt.decode(
                token, key, algorithms=["RS256"], issuer=SIGN_IN, audience=ADDRESS,
                options={"require": ["exp", "sub"]},
            )
        except jwt.PyJWTError:
            return None
        return AccessToken(
            token=token,
            client_id=claims.get("client_id", ""),
            subject=claims["sub"],
            scopes=claims.get("scope", "").split(),
            expires_at=claims["exp"],
            resource=ADDRESS,
        )


server = MCPServer(
    "Reading List",
    version="1.0.0",
    token_verifier=Tokens(),
    auth=AuthSettings(
        issuer_url=SIGN_IN,
        resource_server_url=ADDRESS,
        validate_token_resource=True,
        required_scopes=["books"],
    ),
)


@server.tool(title="My books", annotations=ToolAnnotations(readOnlyHint=True))
def my_books() -> list[dict]:
    """Every book on this person's list, with its id, title and status."""
    return books.get(get_access_token().subject, [])


if __name__ == "__main__":
    server.run(
        transport="streamable-http",
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 8000)),
        transport_security=TransportSecuritySettings(
            allowed_hosts=[urlsplit(ADDRESS).netloc]
        ),
    )
