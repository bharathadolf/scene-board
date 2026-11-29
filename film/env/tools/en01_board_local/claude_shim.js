// Local edition shim.
// The hosted board (claude.ai artifact) gets three services from the page runtime through claude.use():
//   assets   - stores uploaded images
//   artifact - saves the board (the whole page with its state) as a new version
//   sample   - asks Claude (image QC and prompt writing)
// In the local edition serve.py provides the first two, and Claude is replaced by a local model
// through Ollama (see app.js: llm(), ollama(), and the Models pop-up). app.js is the same file in both.
window.__LOCAL_EDITION__ = true;
window.claude = {
  use: async (name) => {
    if (name === 'assets') return {
      upload: async (blob) => {
        const r = await fetch('/api/upload', {method: 'POST', headers: {'Content-Type': blob.type || 'application/octet-stream'}, body: blob});
        if (!r.ok) throw {code: 'upload_failed', message: await r.text()};
        return r.json(); // {id, url, sizeBytes, contentType}
      },
      list: async () => (await fetch('/api/assets')).json(),
      delete: async (id) => { await fetch('/api/blob/' + encodeURIComponent(id), {method: 'DELETE'}); }
    };
    if (name === 'artifact') return {
      publish: async (html) => {
        const r = await fetch('/api/save', {method: 'POST', headers: {'Content-Type': 'text/html; charset=utf-8'}, body: html});
        if (!r.ok) throw {code: 'save_failed', message: await r.text()};
      }
    };
    return null; // 'sample' (Claude) is not available locally
  }
};
