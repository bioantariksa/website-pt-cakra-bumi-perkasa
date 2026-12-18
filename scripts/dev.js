const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn, exec } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const START_PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function openBrowser(url) {
  if (process.env.NO_OPEN === "1") return;
  if (process.platform === "win32") {
    exec(`start "" "${url}"`);
  } else if (process.platform === "darwin") {
    exec(`open "${url}"`);
  } else {
    exec(`xdg-open "${url}"`);
  }
}

const tailwind = spawn(
  "npx",
  ["@tailwindcss/cli", "-i", "./src/css/input.css", "-o", "./dist/output.css", "--watch"],
  { cwd: ROOT, stdio: "inherit", shell: true }
);

const server = http.createServer((req, res) => {
  const reqPath = (req.url || "/").split("?")[0];
  const relativePath = reqPath === "/" ? "index.html" : reqPath.replace(/^\/+/, "");
  const filePath = path.resolve(ROOT, relativePath);

  const rel = path.relative(ROOT, filePath);
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(data);
  });
});

function startListening(port) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE") {
      startListening(port + 1);
    } else {
      throw err;
    }
  });

  server.listen(port, "127.0.0.1", () => {
    const url = `http://localhost:${port}`;
    console.log(`\nWebsite berjalan di: ${url}`);
    console.log("Tailwind CSS sedang memantau perubahan file...\n");
    openBrowser(url);
  });
}

function shutdown() {
  tailwind.kill();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

startListening(START_PORT);
