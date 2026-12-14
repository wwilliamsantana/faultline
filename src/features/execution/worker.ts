import variant from "@jitl/quickjs-singlefile-browser-release-sync";
import { newQuickJSWASMModuleFromVariant } from "quickjs-emscripten-core";
import { z } from "zod";

z.config({ jitless: true });

const request = z.strictObject({
  id: z.string().min(1).max(100),
  revision: z.int().nonnegative(),
  code: z.string().max(16384),
  inputs: z.array(z.array(z.json())).min(1).max(32),
  target: z.string().regex(/^[a-zA-Z]\w{0,63}$/),
});

self.onmessage = async event => {
  const parsed = request.safeParse(event.data);
  if (!parsed.success) return self.postMessage(null);
  const { id, revision, code, inputs, target } = parsed.data;
  if (JSON.stringify(inputs).length > 32768) return self.postMessage(null);
  try {
    const engine = await newQuickJSWASMModuleFromVariant(variant);
    const values: (number | null)[] = [];
    const deadline = performance.now() + 200;
    let expired = false;
    for (const input of inputs) {
      const vm = engine.newContext();
      try {
        vm.runtime.setMemoryLimit(8 * 1024 * 1024);
        vm.runtime.setMaxStackSize(256 * 1024);
        vm.runtime.setInterruptHandler(() => {
          expired ||= performance.now() >= deadline;
          return expired;
        });
        const result = vm.evalCode(code + "\n;" + target + "(..." + JSON.stringify(input) + ")",
          "incident.js", { type: "global" });
        if (result.error) {
          result.error.dispose();
          values.push(null);
        } else {
          const value = result.value;
          const jobs = vm.runtime.executePendingJobs(256);
          jobs.error?.dispose();
          const state = vm.getPromiseState(value);
          let n = NaN;
          if (state.type === "fulfilled") {
            if (vm.typeof(state.value) === "number") n = vm.getNumber(state.value);
            if (!state.notAPromise) state.value.dispose();
          } else if (state.type === "rejected") {
            state.error.dispose();
          }
          value.dispose();
          values.push(Number.isFinite(n) ? n : null);
        }
      } finally {
        vm.dispose();
      }
      if (expired || performance.now() >= deadline) {
        return self.postMessage({ id, revision, status: "timeout" });
      }
    }
    self.postMessage({ id, revision, status: "complete", values });
  } catch {
    self.postMessage({ id, revision, status: "execution-error" });
  }
};
