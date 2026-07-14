// ============================================================
// KopiCat — Content Script (MV3)
// Runs in the context of the active tab.
// ============================================================

// ── Message listener ─────────────────────────────────────────
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  switch (msg.action) {
    case 'extractContent':
      sendResponse({ content: extractContent(), stats: getPageStats() });
      break;
    case 'captureFullPage':
      captureFullPage(sendResponse);
      return true; // keep channel open for async response
    case 'savePdf':
      triggerPrint();
      sendResponse({ ok: true });
      break;
  }
});

// ── Extract clean text content ────────────────────────────────
function extractContent() {
  // Remove noise: nav, header, footer, sidebars, scripts, ads
  const noise = ['script', 'style', 'noscript', 'nav', 'header', 'footer',
                  'aside', '[role="banner"]', '[role="navigation"]',
                  '[role="complementary"]', '.ad', '.advertisement'];

  const clone = document.body.cloneNode(true);
  noise.forEach(sel => {
    clone.querySelectorAll(sel).forEach(el => el.remove());
  });

  // Prefer article / main if present
  const main = clone.querySelector('article, main, [role="main"]') || clone;

  return cleanText(main.innerText || main.textContent || '');
}

function cleanText(raw) {
  return raw
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')   // collapse excessive blank lines
    .replace(/[ \t]+/g, ' ')      // collapse inline whitespace
    .trim();
}

// ── Page stats ───────────────────────────────────────────────
function getPageStats() {
  const text = extractContent();
  const words = text.split(/\s+/).filter(Boolean).length;
  const codeBlocks = document.querySelectorAll('pre, code').length;
  const isScrollable = document.documentElement.scrollHeight > window.innerHeight * 1.5;

  return { words, codeBlocks, isScrollable, title: document.title, url: location.href };
}

// ── Full-page auto-scroll capture ────────────────────────────
async function captureFullPage(sendResponse) {
  const totalHeight = document.documentElement.scrollHeight;
  const viewHeight  = window.innerHeight;
  const chunks = Math.ceil(totalHeight / viewHeight);
  const tiles  = [];

  const originalScroll = window.scrollY;

  for (let i = 0; i < chunks; i++) {
    window.scrollTo(0, i * viewHeight);
    await sleep(120); // let layout settle

    // Ask background to capture this viewport tile
    const tile = await chrome.runtime.sendMessage({ action: 'captureTile', offset: i * viewHeight });
    if (tile?.dataUrl) tiles.push(tile.dataUrl);
  }

  // Restore scroll
  window.scrollTo(0, originalScroll);

  sendResponse({ tiles, totalHeight, viewHeight });
}

// ── PDF via window.print() ───────────────────────────────────
function triggerPrint() {
  window.print();
}

// ── Helpers ──────────────────────────────────────────────────
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
