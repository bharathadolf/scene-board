// Local edition shim.
// The hosted board (claude.ai artifact) gets three services from the page runtime through claude.use():
//   assets   - stores uploaded images
//   artifact - saves the board (the whole page with its state) as a new version
//   sample   - asks Claude (image QC and prompt writing)
// In the local edition serve.py provides the first two, and Claude is replaced by a local model
// through Ollama, or Claude is reached through serve.py and the Anthropic API (key in ANTHROPIC_API_KEY on your PC).
// app.js is the same file in both editions.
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
    if (name === 'sample') {
      let st;
      try { st = await (await fetch('/api/claude/status')).json(); } catch (e) { return null; }
      if (!st.key) return null; // no API key: Claude stays unavailable, local models still work
      const b64 = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(b); });
      const sample = async (input, opts = {}) => {
        const body = {modelTier: opts.modelTier || 'default', model: opts.model};
        if (typeof input === 'string') body.prompt = input; else body.messages = input;
        if (opts.images && opts.images.length) body.images = await Promise.all(opts.images.map(async (b) => ({media_type: b.type || 'image/jpeg', data: await b64(b)})));
        const r = await fetch('/api/claude', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body), signal: opts.signal});
        const j = await r.json();
        if (!r.ok) throw {code: (j.error && j.error.code) || 'api_error', message: (j.error && j.error.message) || 'Claude call failed'};
        if (opts.onText) opts.onText({text: j.text, delta: j.text});
        return {text: j.text, truncated: !!j.truncated, modelApplied: j.model, usage: j.usage};
      };
      sample.limits = async () => ({images: true});
      sample.json = async (input, opts) => { const r = await sample(input, opts); const t = r.text; return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); };
      return sample;
    }
    return null;
  }
};
