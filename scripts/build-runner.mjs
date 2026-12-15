import { mkdir, writeFile } from "node:fs/promises";
import { deploymentOrigins } from "../src/features/execution/origins.ts";
import { runnerAssets } from "./runner-assets.mjs";

const { appOrigin, runnerOrigin } = deploymentOrigins(
  process.env.NEXT_PUBLIC_APP_ORIGIN, process.env.NEXT_PUBLIC_RUNNER_ORIGIN,
);
const { files, frameHeaders, workerHeaders } = await runnerAssets(appOrigin, runnerOrigin);
const output = process.env.FAULTLINE_TEST_OUTPUT ?? ".vercel/output";
await mkdir(output + "/static", { recursive: true });
for (const [name, content] of Object.entries(files)) {
  await writeFile(output + "/static/" + name, content);
}
const config = {
  version: 3,
  routes: [
    { src: "^/worker[.]js$", headers: workerHeaders, continue: true },
    { src: "^/(?:index[.]html|bridge[.]js)$", headers: frameHeaders, continue: true },
    { src: "^/$", dest: "/index.html", headers: frameHeaders },
    { handle: "filesystem" },
    { src: "/.*", status: 404 },
  ],
};
await writeFile(output + "/config.json", JSON.stringify(config, null, 2));