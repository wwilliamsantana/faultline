import { createServer } from "node:http";
import { build } from "esbuild";

const { outputFiles } = await build({
  entryPoints: ["src/features/execution/worker.ts"],
  bundle: true, format: "esm", write: false, platform: "browser",
});
const pages = new Map([
  ["/", ["text/html", '<!doctype html><script src="/bridge.js"></script>']],
  ["/bridge.js", ["text/javascript", `
    addEventListener("message", event => {
      if (event.origin !== "http://localhost:3000" || event.source !== parent ||
          event.data !== "run" || event.ports.length !== 1) return;
      const port = event.ports[0];
      port.onmessage = ({ data }) => {
        port.onmessage = null;
        const worker = new Worker("/worker.js", { type: "module" });
        const timer = setTimeout(() => finish(null), 3000);
        function finish(result) {
          clearTimeout(timer);
          worker.terminate();
          port.postMessage(result);
          port.close();
        }
        worker.onmessage = event => finish(event.data);
        worker.onerror = () => finish(null);
        worker.postMessage(data);
      };
    });
  `]],
  ["/worker.js", ["text/javascript", outputFiles[0].contents]],
]);

createServer((req, res) => {
  const entry = pages.get(req.url);
  if (req.headers.host !== "127.0.0.1:4317" || req.method !== "GET" || !entry) {
    res.writeHead(404).end();
    return;
  }
  const policy = req.url === "/worker.js"
    ? "default-src 'none'; script-src 'wasm-unsafe-eval'"
    : "default-src 'none'; script-src 'self'; worker-src 'self'; frame-ancestors http://localhost:3000";
  res.writeHead(200, {
    "Content-Type": entry[0], "Content-Security-Policy": policy,
    "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
  }).end(entry[1]);
}).listen(4317, "127.0.0.1", () => console.log("Local runner ready on port 4317"));
