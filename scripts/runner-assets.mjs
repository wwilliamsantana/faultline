import { build } from "esbuild";

export async function runnerAssets(appOrigin, runnerOrigin) {
  const { outputFiles } = await build({
    entryPoints: ["src/features/execution/worker.ts"],
    bundle: true, format: "esm", write: false, platform: "browser", minify: true,
  });
  const bridge = `
    addEventListener("message", event => {
      if (location.origin !== ${JSON.stringify(runnerOrigin)} ||
          event.origin !== ${JSON.stringify(appOrigin)} || event.source !== parent ||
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
  `;
  const policies = {
    frame: "default-src 'none'; script-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors " + appOrigin,
    worker: "default-src 'none'; script-src 'wasm-unsafe-eval'; connect-src 'none'",
  };
  const headers = policy => ({
    "Content-Security-Policy": policy,
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
  });
  return {
    files: {
      "index.html": '<!doctype html><title>Faultline</title><script src="/bridge.js"></script>',
      "bridge.js": bridge,
      "worker.js": outputFiles[0].contents,
    },
    frameHeaders: headers(policies.frame),
    workerHeaders: headers(policies.worker),
  };
}