// First-party-only Kokoro asset loader, used inside the dedicated DJ worker.
const root = new URL('./', import.meta.url);
const realFetch = self.fetch.bind(self);
const modelPrefix = '/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/';
const supported = new Set(['config.json','tokenizer.json','tokenizer_config.json','README.md','onnx/model_quantized.onnx','voices/af_heart.bin','voices/af_bella.bin','voices/bm_daniel.bin']);
const manifestResponse = await realFetch(new URL('manifest.json', root));
if (!manifestResponse.ok) throw Error('Hosted voice pack is missing');
const manifest = await manifestResponse.json();
const hex = bytes => Array.from(bytes, x => x.toString(16).padStart(2,'0')).join('');
function joined(entry, mime, signal, method) {
  const headers = {'Content-Type':mime,'Content-Length':String(entry.size)};
  if (method === 'HEAD') return new Response(null,{status:200,headers});
  let i = 0;
  const body = new ReadableStream({async pull(controller){
    try {
      if (i >= entry.parts.length) { controller.close(); return; }
      const part = entry.parts[i++];
      const response = await realFetch(new URL(part.file,root),{signal});
      if (!response.ok) throw Error('Missing voice file: '+part.file);
      const bytes = await response.arrayBuffer();
      if (bytes.byteLength !== part.size) throw Error('Voice file size mismatch: '+part.file);
      if (hex(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))) !== part.sha256) throw Error('Voice file checksum mismatch: '+part.file);
      controller.enqueue(new Uint8Array(bytes));
    } catch(e) { controller.error(e); }
  }});
  return new Response(body,{status:200,headers});
}
self.fetch = async (input,options) => {
  const request = input instanceof Request ? input : null;
  let url = new URL(request ? request.url : String(input),root);
  if (url.hostname === 'huggingface.co' && url.pathname.startsWith(modelPrefix)) {
    const suffix = url.pathname.slice(modelPrefix.length);
    const file = suffix.slice(suffix.indexOf('/')+1);
    if (!supported.has(file)) return new Response('Not found',{status:404});
    url = new URL('hub'+modelPrefix+'main/'+file,root);
  }
  // No third-party network requests from the voice worker.
  if (url.origin !== root.origin && !['data:','blob:'].includes(url.protocol)) throw Error('Non-hosted voice dependency: '+url.hostname);
  if (url.origin === root.origin && url.pathname.startsWith(root.pathname)) {
    const relative = url.pathname.slice(root.pathname.length);
    const split = Object.hasOwn(manifest,relative) ? manifest[relative] : null;
    if (split) return joined(split,relative.endsWith('.wasm')?'application/wasm':'application/octet-stream',options?.signal??request?.signal,options?.method??request?.method??'GET');
  }
  return realFetch(request ? new Request(url,request) : url,options);
};
const kokoro = await import('./kokoro.web.mjs');
if (!kokoro.env || !('wasmPaths' in kokoro.env)) throw Error('Unsupported Kokoro runtime');
kokoro.env.wasmPaths = new URL('runtime/',root).href;
export const KokoroTTS = kokoro.KokoroTTS;
