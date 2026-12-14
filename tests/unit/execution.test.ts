import { expect, test, vi } from "vitest";
import { challenges } from "../../src/content/challenges";
import { runChallenge } from "../../src/features/execution/run";

const { tests } = challenges[0];
function start() {
  const controller = new AbortController();
  const worker = { terminate: vi.fn(), postMessage: vi.fn(), onmessage: vi.fn<(event: MessageEvent) => void>() };
  const result = runChallenge("", tests, 1, () => worker as unknown as Worker, controller.signal);
  const { id } = worker.postMessage.mock.calls[0][0];
  const send = (patch = {}) => worker.onmessage(new MessageEvent("message", {
    data: { id, revision: 1, status: "complete", values: tests.map(t => t.expected), ...patch },
  }));
  return { result, worker, controller, send };
}

test("only the active revision and run can finish", async () => {
  const { result, worker, send } = start();
  send({ revision: 0 });
  send({ id: "previous" });
  expect(worker.terminate).not.toHaveBeenCalled();
  send();
  expect((await result).status).toBe("passed");
});

test.each([{ values: [] }, { status: "passed" }, { values: ["invalid"] }])(
  "rejects invalid results %j", async patch => {
    const { result, send } = start();
    send(patch);
    expect((await result).status).toBe("execution-error");
  });

test("cancellation discards late messages", async () => {
  const { result, worker, send, controller } = start();
  controller.abort();
  send();
  expect((await result).status).toBe("cancelled");
  expect(worker.terminate).toHaveBeenCalledOnce();
});

test("watchdog terminates an unresponsive worker", async () => {
  vi.useFakeTimers();
  try {
    const { result, worker } = start();
    vi.advanceTimersByTime(3000);
    expect((await result).status).toBe("timeout");
    expect(worker.terminate).toHaveBeenCalledOnce();
  } finally {
    vi.useRealTimers();
  }
});
