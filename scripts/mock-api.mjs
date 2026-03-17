import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.resolve(__dirname, "..", "api", "mock-data.json");
const port = Number(process.env.MOCK_API_PORT ?? 3001);

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

const server = createServer(async (req, res) => {
  if (!req.url) {
    sendJson(res, 400, { error: "Missing request URL" });
    return;
  }

  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return;
  }

  if (req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  try {
    const raw = await readFile(dataPath, "utf8");
    const data = JSON.parse(raw);
    const url = new URL(req.url, `http://localhost:${port}`);

    if (url.pathname === "/health") {
      sendJson(res, 200, { status: "ok" });
      return;
    }

    if (url.pathname === "/api/mock") {
      sendJson(res, 200, data);
      return;
    }

    if (url.pathname === "/api/mock/leaderboard") {
      sendJson(res, 200, data.leaderboard);
      return;
    }

    if (url.pathname === "/api/mock/quests") {
      sendJson(res, 200, data.quests);
      return;
    }

    if (url.pathname === "/api/mock/languages") {
      sendJson(res, 200, data.languages);
      return;
    }

    sendJson(res, 404, { error: "Not found" });
  } catch (error) {
    sendJson(res, 500, {
      error: "Failed to load mock data",
      details: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

server.listen(port, () => {
  console.log(`Mock API running at http://localhost:${port}`);
});
