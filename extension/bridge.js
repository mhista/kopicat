// ============================================================
// KopiCat — JS Bridge
// Wraps Chrome extension APIs into simple async functions
// callable from Dart via JS interop.
// ============================================================

window.kopicat = window.kopicat || {};

// ── Get active tab ────────────────────────────────────────────
async function _getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

// ── Send message with auto-reinject on orphaned script ────────
async function _sendToTab(tabId, message) {
  try {
    return await chrome.tabs.sendMessage(tabId, message);
  } catch (_) {
    await chrome.scripting.executeScript({
      target: { tabId },
      files: ['content_script.js'],
    });
    await new Promise(r => setTimeout(r, 80));
    return await chrome.tabs.sendMessage(tabId, message);
  }
}

// ── Copy entire page to clipboard ─────────────────────────────
window.kopicat.copyPage = async function () {
  const tab  = await _getActiveTab();
  if (!tab) throw new Error('No active tab found. Try on a regular web page.');

  const resp = await _sendToTab(tab.id, { action: 'extractContent' });
  const text = resp?.content ?? '';

  if (!text) throw new Error('No content extracted from this page.');

  let copied = false;

  // Method 1: modern async Clipboard API (works with clipboardWrite permission).
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch (_) { /* fall through */ }

  // Method 2: legacy execCommand (synchronous, works even after activation expires).
  if (!copied) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;width:1px;height:1px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { copied = document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
  }

  if (!copied) {
    throw new Error('Clipboard write failed. Check that the extension has clipboard permission.');
  }

  return JSON.stringify({ ...(resp?.stats ?? {}), charCount: text.length });
};

// ── Get page stats ────────────────────────────────────────────
window.kopicat.getStats = async function () {
  const tab = await _getActiveTab();
  const response = await _sendToTab(tab.id, { action: 'extractContent' });
  return JSON.stringify(response.stats);
};

// ── Visible-area snapshot: just the current viewport ─────────
window.kopicat.captureVisibleSnapshot = async function () {
  const tab = await _getActiveTab();
  const response = await chrome.runtime.sendMessage({ action: 'captureTile' });
  if (!response?.dataUrl) throw new Error('Capture failed');
  const img = await _loadImage(response.dataUrl);
  return JSON.stringify({ dataUrl: response.dataUrl, width: img.width, height: img.height });
};

// ── Full-page snapshot: capture tiles and stitch into one PNG ─
window.kopicat.captureSnapshot = async function () {
  const tab = await _getActiveTab();
  const response = await _sendToTab(tab.id, { action: 'captureFullPage' });

  if (!response?.tiles?.length) {
    throw new Error('No tiles captured');
  }

  // Stitch tiles on an offscreen canvas
  const tiles = response.tiles;
  const firstImg = await _loadImage(tiles[0]);
  const tileH = firstImg.height;
  const width  = firstImg.width;
  // Cap height to avoid memory issues (max ~16k px)
  const totalH = Math.min(tiles.length * tileH, 16384);

  const canvas = new OffscreenCanvas(width, totalH);
  const ctx    = canvas.getContext('2d');

  for (let i = 0; i < tiles.length; i++) {
    const y = i * tileH;
    if (y >= totalH) break;
    const img = i === 0 ? firstImg : await _loadImage(tiles[i]);
    ctx.drawImage(img, 0, y);
  }

  const blob    = await canvas.convertToBlob({ type: 'image/png' });
  const dataUrl = await _blobToDataUrl(blob);
  return JSON.stringify({ dataUrl, width, height: totalH });
};

// ── Save as PDF via print dialog ──────────────────────────────
window.kopicat.savePdf = async function () {
  const tab = await _getActiveTab();
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => window.print(),
  });
  return 'ok';
};

// ── Summarize page via Relic AI proxy ─────────────────────────
window.kopicat.summarize = async function () {
  const tab = await _getActiveTab();
  const { content } = await _sendToTab(tab.id, { action: 'extractContent' });
  const response = await chrome.runtime.sendMessage({ action: 'summarize', content });
  if (response?.error) throw new Error(response.error);
  return response?.result ?? '';
};

// ── Rewrite page in chosen format via Relic AI proxy ─────────
window.kopicat.rewrite = async function (format) {
  const tab = await _getActiveTab();
  const { content } = await _sendToTab(tab.id, { action: 'extractContent' });
  const response = await chrome.runtime.sendMessage({ action: 'rewrite', content, format });
  if (response?.error) throw new Error(response.error);
  return response?.result ?? '';
};

// ── Utility: copy arbitrary text to clipboard ─────────────────
window.kopicat.copyText = async function (text) {
  await navigator.clipboard.writeText(text);
  return 'ok';
};

// ── Utility: download text as a file ─────────────────────────
// Must be async so Dart JSPromise<JSString>.toDart works.
window.kopicat.downloadText = async function (text, filename) {
  const blob = new Blob([text], { type: 'text/plain' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'ok';
};

// ── Utility: download a dataUrl as PNG ───────────────────────
// Must be async so Dart JSPromise<JSString>.toDart works.
window.kopicat.downloadDataUrl = async function (dataUrl, filename) {
  const a    = document.createElement('a');
  a.href     = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  return 'ok';
};

// ── Utility: open HTML content in a new tab and auto-print ───
// The print dialog lets the user "Save as PDF". The HTML is
// self-contained and includes print-ready styles.
window.kopicat.downloadAsPdf = async function (htmlContent, title) {
  const page = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>${title}</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, 'Segoe UI', Georgia, serif;
    max-width: 740px;
    margin: 48px auto;
    padding: 0 28px 64px;
    line-height: 1.75;
    color: #111;
    font-size: 15px;
  }
  h1 { font-size: 1.75em; margin: 0 0 0.5em; }
  h2 { font-size: 1.3em;  margin: 1.4em 0 0.4em; }
  h3 { font-size: 1.05em; margin: 1.2em 0 0.35em; color: #333; }
  h4, h5, h6 { font-size: 0.95em; margin: 1em 0 0.3em; color: #444; }
  p  { margin: 0.65em 0; }
  ul, ol { padding-left: 1.4em; margin: 0.5em 0; }
  li { margin: 0.3em 0; }
  blockquote {
    border-left: 3px solid #aaa;
    padding-left: 1em;
    color: #555;
    margin: 0.8em 0;
    font-style: italic;
  }
  code {
    font-family: 'Courier New', monospace;
    font-size: 0.86em;
    background: #f4f4f4;
    padding: 2px 5px;
    border-radius: 4px;
  }
  pre {
    background: #f4f4f4;
    padding: 14px 16px;
    border-radius: 8px;
    overflow-x: auto;
    margin: 0.7em 0;
  }
  pre code { background: none; padding: 0; font-size: 0.84em; }
  table { border-collapse: collapse; width: 100%; margin: 0.7em 0; }
  th, td { border: 1px solid #ddd; padding: 6px 10px; text-align: left; }
  th { background: #f5f5f5; font-weight: 700; }
  tr:nth-child(even) td { background: #fafafa; }
  hr { border: none; border-top: 1px solid #ddd; margin: 1.5em 0; }
  a  { color: #1a6bbf; }
  strong { font-weight: 700; }
  @media print {
    body { margin: 0; max-width: 100%; }
    pre  { white-space: pre-wrap; }
  }
</style>
</head>
<body>
${htmlContent}
<script>
  // Auto-trigger print dialog once the page loads
  window.addEventListener('load', function () {
    setTimeout(function () { window.print(); }, 350);
  });
<\/script>
</body>
</html>`;

  const blob = new Blob([page], { type: 'text/html' });
  const url  = URL.createObjectURL(blob);
  window.open(url, '_blank');
  // Revoke after 60 s — long enough for print dialog
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return 'ok';
};

// ── Internal helpers ─────────────────────────────────────────
function _loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload  = () => resolve(img);
    img.onerror = reject;
    img.src     = src;
  });
}

function _blobToDataUrl(blob) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}
