export const localApp = "http://localhost:3000";
export const localExecutor = "http://127.0.0.1:4317";

function httpsOrigin(value: string | undefined) {
  if (!value) throw new Error("Both HTTPS origins are required");
  const url = new URL(value);
  if (url.protocol !== "https:" || url.origin !== value || !/^[a-z0-9.-]+$/.test(url.hostname)) {
    throw new Error("Use an exact HTTPS origin without a path or trailing slash");
  }
  return url.origin;
}

export function deploymentOrigins(app: string | undefined, runner: string | undefined) {
  const appOrigin = httpsOrigin(app);
  const runnerOrigin = httpsOrigin(runner);
  if (appOrigin === runnerOrigin) throw new Error("Runner must have a separate origin");
  return { appOrigin, runnerOrigin };
}
