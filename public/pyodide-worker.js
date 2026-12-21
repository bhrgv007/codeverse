/* eslint-disable no-restricted-globals */
/**
 * Isolated Web Worker for client-side Python (Pyodide WASM) execution.
 * Runs off the main UI thread so the host page can terminate infinite loops
 * cleanly with worker.terminate() after a timeout — zero server code execution.
 */
let pyodideInstance = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js");
  pyodideInstance = await self.loadPyodide();
  return pyodideInstance;
}

self.onmessage = async (event) => {
  const { id, code } = event.data || {};
  try {
    const py = await ensurePyodide();
    let stdout = "";
    py.setStdout({ batched: (msg) => { stdout += `${msg}\n`; } });
    py.setStderr({ batched: (msg) => { stdout += `[err] ${msg}\n`; } });
    const result = await py.runPythonAsync(String(code || ""));
    self.postMessage({
      id,
      ok: true,
      stdout: stdout.trimEnd(),
      result: result !== undefined ? String(result) : "",
    });
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
