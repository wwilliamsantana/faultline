import variant from "@jitl/quickjs-singlefile-browser-release-sync";
import { newQuickJSWASMModuleFromVariant } from "quickjs-emscripten-core";
import { z } from "zod";

z.config({ jitless: true });

const request = z.strictObject({
  id: z.string().min(1).max(100),
  revision: z.int().nonnegative(),
  code: z.string().max(16384),
  inputs: z.array(z.number()).min(1).max(32),
});

self.onmessage = async event => {
  const parsed = request.safeParse(event.data);
  if (!parsed.success) return self.postMessage(null);
  const { id, revision, code, inputs } = parsed.data;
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
        const result = vm.evalCode(code + "\n;applyDiscount(" + input + ")",
          "checkout.js", { type: "global" });
        if (result.error) {
          result.error.dispose();
          values.push(null);
        } else {
          const value = result.value;
          const n = vm.typeof(value) === "number" ? vm.getNumber(value) : NaN;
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
