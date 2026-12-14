import { z } from "zod";
import type { Challenge } from "../challenges/schema";

z.config({ jitless: true });

const envelope = { id: z.string(), revision: z.int().nonnegative() };
const response = z.union([
  z.strictObject({ ...envelope, status: z.literal("complete"),
    values: z.array(z.number().nullable()).max(32) }),
  z.strictObject({ ...envelope, status: z.enum(["timeout", "execution-error"]) }),
]);

type Result = {
  status: "passed" | "failed";
  cases: { id: string; expected: number; actual: number | null; passed: boolean }[];
} | { status: "timeout" | "execution-error" | "cancelled" };

export function runDiscount(code: string, tests: Challenge["tests"], revision: number,
  createWorker: () => Worker | ReturnType<typeof import("./local").localRunner>,
  signal: AbortSignal): Promise<Result> {
  const inputs = tests.map(t => t.args[0]);
  if (signal.aborted) return Promise.resolve({ status: "cancelled" });
  if (code.length > 16384 || !tests.length || tests.length > 32 ||
      !Number.isSafeInteger(revision) || revision < 0 ||
      new Set(tests.map(t => t.id)).size !== tests.length ||
      tests.some(t => t.args.length !== 1 || !Number.isFinite(t.args[0]) ||
        !Number.isFinite(t.expected))) return Promise.resolve({ status: "execution-error" });

  return new Promise(resolve => {
    const id = crypto.randomUUID();
    let worker: ReturnType<typeof createWorker>;
    let done = false;
    const cancel = () => finish({ status: "cancelled" });
    const timer = setTimeout(() => finish({ status: "timeout" }), 3000);
    function finish(result: Result) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      worker?.terminate();
      resolve(result);
    }
    const error = () => finish({ status: "execution-error" });
    try {
      worker = createWorker();
      signal.addEventListener("abort", cancel, { once: true });
      worker.onerror = worker.onmessageerror = error;
      worker.onmessage = (event: MessageEvent) => {
        if (done) return;
        const parsed = response.safeParse(event.data);
        if (!parsed.success) return error();
        const reply = parsed.data;
        if (reply.id !== id || reply.revision !== revision) return;
        if (reply.status !== "complete") return finish({ status: reply.status });
        if (reply.values.length !== tests.length) return error();
        const cases = tests.map(({ id, expected }, i) => ({
          id, expected: Number(expected), actual: reply.values[i],
          passed: reply.values[i] === expected,
        }));
        finish({ status: cases.every(c => c.passed) ? "passed" : "failed", cases });
      };
      worker.postMessage({ id, revision, code, inputs });
    } catch {
      error();
    }
  });
}
