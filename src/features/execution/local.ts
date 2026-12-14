export function localRunner() {
  if (location.origin !== "http://localhost:3000") throw new Error("Local use only");
  const origin = "http://127.0.0.1:4317";
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.title = "Local test runner";
  frame.sandbox.add("allow-scripts", "allow-same-origin");
  frame.referrerPolicy = "no-referrer";
  const { port1, port2 } = new MessageChannel();
  frame.onload = () => frame.contentWindow?.postMessage("run", origin, [port2]);
  frame.src = origin;
  document.body.append(frame);
  return Object.assign(port1, {
    terminate() {
      port1.close();
      frame.remove();
    },
    onerror: null as Worker["onerror"],
  });
}
