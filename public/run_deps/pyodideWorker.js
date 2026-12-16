import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs";

async function loadAndRunPython() {
  self.pyodide = await loadPyodide();
  await self.pyodide.loadPackage("micropip");
  const micropip = self.pyodide.pyimport("micropip");
  try {
    await micropip.install("/run_deps/colormath-3.0.0-py3-none-any.whl");
    console.log("colormath installed successfully");
    await micropip.install("/run_deps/spectra-0.0.11-py3-none-any.whl");
    console.log("spectra installed successfully");
    // kaleido has no pure-Python wheel; it and Pillow are only for flat image export.
    // Markers stay on so micropip picks the emscripten polars build.
    const response = await fetch(`https://pypi.org/pypi/multiqc/json`);
    const packageData = await response.json();
    const dependencies = packageData.info["requires_dist"].filter(
      (dep) => !dep.includes("extra ==") && !/^(kaleido|Pillow)\b/.test(dep),
    );
    // MultiQC imports pygments without declaring it
    dependencies.push("pygments");
    await micropip.install(dependencies);
    // Finally, installing 'multiqc' without dependencies
    await self.pyodide.runPythonAsync(`
import asyncio
import micropip
await micropip.install('multiqc', deps=False)
print('multiqc installed successfully')
    `)
    postMessage({ type: "status", status: "ready" });

  } catch (error) {
    console.error(error);
    postMessage({ type: "status", status: "error", error: error.message });
  }
  self.pyodide.setStdout({
    batched: (str) => {
      // console.log("stdout", str);
      postMessage({ pythonStdout: str });
    },
  });
  self.pyodide.setStderr({
    batched: (str) => {
      // console.log("stderr", str);
      postMessage({ pythonStderr: str });
    },
  });
  console.log(" ----> Pyodide initialized, packages installed. <---- ");
}

let pyodide_ready_promise = loadAndRunPython();

self.onmessage = async (event) => {
  await pyodide_ready_promise;
  const { code, dir, report } = event.data;
  if (code) {
    self.pyodide.runPythonAsync(code).then(() => {
      self.postMessage({ type: "status", status: "success" });
    });
  } else if (dir) {
    await self.pyodide.mountNativeFS("/data", dir);
    self.postMessage({ type: "status", status: "mounted" });
  } else if (report) {
    let report = self.pyodide.FS.readFile("multiqc_report.html", { encoding: "utf8" });
    self.postMessage({ status: "finished", type: "report", report: report });
  }
};
