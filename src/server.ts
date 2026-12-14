import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { journalFeed, journalPublicationStatus, scheduledJournalImage } from "./lib/scheduled-journal.server";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const { pathname } = new URL(request.url);
      if ((request.method === "GET" || request.method === "HEAD") && pathname === "/rss.xml") {
        return new Response(request.method === "HEAD" ? null : journalFeed(), {
          headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "no-store" },
        });
      }
      if (request.method === "GET" && pathname === "/api/journal/status") {
        return Response.json(journalPublicationStatus(), { headers: { "Cache-Control": "no-store" } });
      }
      const image = /^\/journal-media\/([a-z0-9]+(?:-[a-z0-9]+)*)\.jpg$/.exec(pathname);
      if (image && (request.method === "GET" || request.method === "HEAD")) {
        const response = scheduledJournalImage(image[1]);
        return request.method === "HEAD"
          ? new Response(null, { status: response.status, headers: response.headers })
          : response;
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      if (pathname === "/" || /^\/journal(?:\/|$)/.test(pathname)) {
        const headers = new Headers(normalized.headers);
        headers.set("Cache-Control", "no-store");
        return new Response(normalized.body, { status: normalized.status, headers });
      }
      return normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
