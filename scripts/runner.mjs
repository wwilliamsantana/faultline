import { createServer } from "node:http";
import { localApp, localExecutor } from "../src/features/execution/origins.ts";
import { runnerAssets } from "./runner-assets.mjs";

const { files, frameHeaders, workerHeaders } = await runnerAssets(localApp, localExecutor);
const { hostname, host, port } = new URL(localExecutor);
createServer((req, res) => {
  const file = req.url === "/" ? "index.html" : req.url.slice(1);
  if (req.headers.host !== host || req.method !== "GET" || !Object.hasOwn(files, file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {
    ...file === "worker.js" ? workerHeaders : frameHeaders,
    "Content-Type": file === "index.html" ? "text/html" : "text/javascript",
  }).end(files[file]);
}).listen(Number(port), hostname, () => console.log("Local runner ready on port " + port));