// First-party-only Kokoro asset loader, used inside the dedicated DJ worker.
const root = new URL('./', import.meta.url);
const realFetch = self.fetch.bind(self);
const modelPrefix = '/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/';
const supported = new Set(['config.json','tokenizer.json','tokenizer_config.json','README.md','onnx/model_quantized.onnx','voices/af_heart.bin','voices/af_bella.bin','voices/bm_daniel.bin']);
// Verified small model configuration files. Serve exact UTF-8 bytes and
// bypass only their Transformers CacheStorage entries; retain model/voice caches.
const verifiedConfigs = Object.freeze({
  "config.json": "{\n  \"model_type\": \"style_text_to_speech_2\"\n}",
  "tokenizer.json": "{\n  \"version\": \"1.0\",\n  \"truncation\": null,\n  \"padding\": null,\n  \"added_tokens\": [],\n  \"normalizer\": {\n    \"type\": \"Replace\",\n    \"pattern\": {\n      \"Regex\": \"[^$;:,.!?\\u2014\\u2026\\\"()\\u201c\\u201d \\u0303\\u02a3\\u02a5\\u02a6\\u02a8\\u1d5d\\uab67AIOQSTWY\\u1d4aabcdefhijklmnopqrstuvwxyz\\u0251\\u0250\\u0252\\u00e6\\u03b2\\u0254\\u0255\\u00e7\\u0256\\u00f0\\u02a4\\u0259\\u025a\\u025b\\u025c\\u025f\\u0261\\u0265\\u0268\\u026a\\u029d\\u026f\\u0270\\u014b\\u0273\\u0272\\u0274\\u00f8\\u0278\\u03b8\\u0153\\u0279\\u027e\\u027b\\u0281\\u027d\\u0282\\u0283\\u0288\\u02a7\\u028a\\u028b\\u028c\\u0263\\u0264\\u03c7\\u028e\\u0292\\u0294\\u02c8\\u02cc\\u02d0\\u02b0\\u02b2\\u2193\\u2192\\u2197\\u2198\\u1d7b]\"\n    },\n    \"content\": \"\"\n  },\n  \"pre_tokenizer\": {\n    \"type\": \"Split\",\n    \"pattern\": {\n      \"Regex\": \"\"\n    },\n    \"behavior\": \"Isolated\",\n    \"invert\": false\n  },\n  \"post_processor\": {\n    \"type\": \"TemplateProcessing\",\n    \"single\": [\n      {\n        \"SpecialToken\": {\n          \"id\": \"$\",\n          \"type_id\": 0\n        }\n      },\n      {\n        \"Sequence\": {\n          \"id\": \"A\",\n          \"type_id\": 0\n        }\n      },\n      {\n        \"SpecialToken\": {\n          \"id\": \"$\",\n          \"type_id\": 0\n        }\n      }\n    ],\n    \"special_tokens\": {\n      \"$\": {\n        \"id\": \"$\",\n        \"ids\": [\n          0\n        ],\n        \"tokens\": [\n          \"$\"\n        ]\n      }\n    }\n  },\n  \"decoder\": null,\n  \"model\": {\n    \"vocab\": {\n      \"$\": 0,\n      \";\": 1,\n      \":\": 2,\n      \",\": 3,\n      \".\": 4,\n      \"!\": 5,\n      \"?\": 6,\n      \"\\u2014\": 9,\n      \"\\u2026\": 10,\n      \"\\\"\": 11,\n      \"(\": 12,\n      \")\": 13,\n      \"\\u201c\": 14,\n      \"\\u201d\": 15,\n      \" \": 16,\n      \"\\u0303\": 17,\n      \"\\u02a3\": 18,\n      \"\\u02a5\": 19,\n      \"\\u02a6\": 20,\n      \"\\u02a8\": 21,\n      \"\\u1d5d\": 22,\n      \"\\uab67\": 23,\n      \"A\": 24,\n      \"I\": 25,\n      \"O\": 31,\n      \"Q\": 33,\n      \"S\": 35,\n      \"T\": 36,\n      \"W\": 39,\n      \"Y\": 41,\n      \"\\u1d4a\": 42,\n      \"a\": 43,\n      \"b\": 44,\n      \"c\": 45,\n      \"d\": 46,\n      \"e\": 47,\n      \"f\": 48,\n      \"h\": 50,\n      \"i\": 51,\n      \"j\": 52,\n      \"k\": 53,\n      \"l\": 54,\n      \"m\": 55,\n      \"n\": 56,\n      \"o\": 57,\n      \"p\": 58,\n      \"q\": 59,\n      \"r\": 60,\n      \"s\": 61,\n      \"t\": 62,\n      \"u\": 63,\n      \"v\": 64,\n      \"w\": 65,\n      \"x\": 66,\n      \"y\": 67,\n      \"z\": 68,\n      \"\\u0251\": 69,\n      \"\\u0250\": 70,\n      \"\\u0252\": 71,\n      \"\\u00e6\": 72,\n      \"\\u03b2\": 75,\n      \"\\u0254\": 76,\n      \"\\u0255\": 77,\n      \"\\u00e7\": 78,\n      \"\\u0256\": 80,\n      \"\\u00f0\": 81,\n      \"\\u02a4\": 82,\n      \"\\u0259\": 83,\n      \"\\u025a\": 85,\n      \"\\u025b\": 86,\n      \"\\u025c\": 87,\n      \"\\u025f\": 90,\n      \"\\u0261\": 92,\n      \"\\u0265\": 99,\n      \"\\u0268\": 101,\n      \"\\u026a\": 102,\n      \"\\u029d\": 103,\n      \"\\u026f\": 110,\n      \"\\u0270\": 111,\n      \"\\u014b\": 112,\n      \"\\u0273\": 113,\n      \"\\u0272\": 114,\n      \"\\u0274\": 115,\n      \"\\u00f8\": 116,\n      \"\\u0278\": 118,\n      \"\\u03b8\": 119,\n      \"\\u0153\": 120,\n      \"\\u0279\": 123,\n      \"\\u027e\": 125,\n      \"\\u027b\": 126,\n      \"\\u0281\": 128,\n      \"\\u027d\": 129,\n      \"\\u0282\": 130,\n      \"\\u0283\": 131,\n      \"\\u0288\": 132,\n      \"\\u02a7\": 133,\n      \"\\u028a\": 135,\n      \"\\u028b\": 136,\n      \"\\u028c\": 138,\n      \"\\u0263\": 139,\n      \"\\u0264\": 140,\n      \"\\u03c7\": 142,\n      \"\\u028e\": 143,\n      \"\\u0292\": 147,\n      \"\\u0294\": 148,\n      \"\\u02c8\": 156,\n      \"\\u02cc\": 157,\n      \"\\u02d0\": 158,\n      \"\\u02b0\": 162,\n      \"\\u02b2\": 164,\n      \"\\u2193\": 169,\n      \"\\u2192\": 171,\n      \"\\u2197\": 172,\n      \"\\u2198\": 173,\n      \"\\u1d7b\": 177\n    }\n  }\n}",
  "tokenizer_config.json": "{\n  \"model_max_length\": 512,\n  \"pad_token\": \"$\",\n  \"tokenizer_class\": \"PreTrainedTokenizer\",\n  \"unk_token\": \"$\"\n}"
});
const configBytes = Object.fromEntries(Object.entries(verifiedConfigs).map(([name, content]) => {
  JSON.parse(content);
  return [name, new TextEncoder().encode(content)];
}));
function configName(url) {
  let path;
  if (url.hostname === 'huggingface.co' && url.pathname.startsWith(modelPrefix)) {
    const suffix = url.pathname.slice(modelPrefix.length);
    path = suffix.slice(suffix.indexOf('/')+1);
  } else if (url.origin === root.origin && url.pathname.startsWith(root.pathname+'hub'+modelPrefix+'main/')) {
    path = url.pathname.slice((root.pathname+'hub'+modelPrefix+'main/').length);
  } else if (url.origin === root.origin && url.pathname.startsWith('/models/onnx-community/Kokoro-82M-v1.0-ONNX/')) {
    path = url.pathname.slice('/models/onnx-community/Kokoro-82M-v1.0-ONNX/'.length);
  }
  return path && Object.hasOwn(configBytes,path) ? path : null;
}
function configResponse(name, method='GET') {
  const bytes = configBytes[name];
  console.info('[Kokoro] Verified embedded '+name+' · '+bytes.byteLength+' bytes');
  return new Response(method === 'HEAD' ? null : bytes.slice(), {status:200,headers:{
    'Content-Type':'application/json; charset=utf-8',
    'Content-Length':String(bytes.byteLength),
    'Cache-Control':'no-store'
  }});
}
// Transformers may read a cached response without calling fetch. Supply the
// same verified bytes for these exact model configuration keys only.
if (typeof Cache !== 'undefined') {
  const match = Cache.prototype.match;
  const put = Cache.prototype.put;
  const nameFor = input => configName(new URL(typeof input === 'string' ? input : input?.url ?? String(input),root));
  Cache.prototype.match = function(input, options) {
    const name = nameFor(input);
    return name ? Promise.resolve(configResponse(name)) : match.call(this,input,options);
  };
  Cache.prototype.put = function(input,response) {
    return nameFor(input) ? Promise.resolve() : put.call(this,input,response);
  };
}
const manifestResponse = await realFetch(new URL('manifest.json', root),{cache:'no-cache'});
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
  const method = options?.method ?? request?.method ?? 'GET';
  const name = configName(url);
  if (name && (method === 'GET' || method === 'HEAD')) return configResponse(name,method);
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
