import variant from "@jitl/quickjs-singlefile-browser-release-sync";
import { newQuickJSWASMModuleFromVariant } from "quickjs-emscripten-core";

const engine = await newQuickJSWASMModuleFromVariant(variant);
self.onmessage = ({ data }) => {
  const vm = engine.newContext();
  vm.runtime.setMemoryLimit(8 * 1024 * 1024);
  vm.runtime.setMaxStackSize(256 * 1024);
  const deadline = performance.now() + 200;
  let expired = false;
  vm.runtime.setInterruptHandler(() => {
    expired ||= performance.now() >= deadline;
    return expired;
  });
  try {
    const result = vm.evalCode(data, "challenge.js", { type: "global" });
    if (result.error) {
      result.error.dispose();
      self.postMessage(expired ? "timeout" : "error");
    } else {
      const value = result.value;
      const output = vm.typeof(value) === "string" ? vm.getString(value) : "";
      value.dispose();
      self.postMessage(output.length > 4096 ? "overflow" : output);
    }
  } finally {
    vm.dispose();
  }
};
self.postMessage("ready");
