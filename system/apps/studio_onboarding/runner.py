"""Serve the onboarding page and its local dictation assets."""

from pathlib import Path

from flask import Flask, Response, send_from_directory
from werkzeug.serving import run_simple

DIST = Path(__file__).resolve().parent / "dist"
PORT = 8554
DESCRIPTION = "Describe something you want to make, then draft it into Studio Chat."
app = Flask(__name__, static_folder=None)


@app.after_request
def set_policy(response: Response) -> Response:
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; "
        "connect-src 'self' https://huggingface.co https://*.hf.co; "
        "object-src 'none'; base-uri 'none'; form-action 'none'"
    )
    response.headers["X-Content-Type-Options"] = "nosniff"
    return response


@app.get("/")
def index() -> Response:
    return send_from_directory(DIST, "index.html")


@app.get("/assets/<path:name>")
def asset(name: str) -> Response:
    return send_from_directory(DIST / "assets", name)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/schema")
def schema() -> dict:
    return {
        "openapi": "3.1.0",
        "info": {"title": "Studio Onboarding", "description": DESCRIPTION, "version": "1.0.0"},
        "paths": {
            "/": {"get": {"responses": {"200": {"description": "Onboarding screen"}}}},
            "/assets/{name}": {
                "parameters": [{"name": "name", "in": "path", "required": True, "schema": {"type": "string"}}],
                "get": {"responses": {"200": {"description": "Browser asset"}, "404": {"description": "Missing asset"}}},
            },
            "/health": {"get": {"responses": {"200": {"description": "Service is up"}}}},
            "/api/schema": {"get": {"responses": {"200": {"description": "This API document"}}}},
        },
    }


if __name__ == "__main__":
    run_simple("127.0.0.1", PORT, app, threaded=True)
