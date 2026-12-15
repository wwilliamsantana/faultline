import { deploymentOrigins, localApp, localExecutor } from "./origins";

export function createRunner() {
  const { appOrigin, runnerOrigin } = location.origin === localApp
    ? { appOrigin: localApp, runnerOrigin: localExecutor }
    : deploymentOrigins(process.env.NEXT_PUBLIC_APP_ORIGIN, process.env.NEXT_PUBLIC_RUNNER_ORIGIN);
  if (location.origin !== appOrigin) throw new Error("Unexpected application origin");
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.title = "Faultline";
  frame.sandbox.add("allow-scripts", "allow-same-origin");
  frame.referrerPolicy = "no-referrer";
  const { port1, port2 } = new MessageChannel();
  frame.onload = () => {
    frame.onload = null;
    frame.contentWindow?.postMessage("run", runnerOrigin, [port2]);
  };
  frame.src = runnerOrigin + "/";
  document.body.append(frame);
  return Object.assign(port1, {
    terminate() {
      frame.onload = null;
      port2.close();
      port1.close();
      frame.remove();
    },
    onerror: null as Worker["onerror"],
  });
}
