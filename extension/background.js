// ============================================================
// KopiCat — Background Service Worker (MV3)
// Orchestrates captures and communicates with the Relic backend.
// ============================================================

// Switch to 'https://api.kopicat.com' before production deployment
const API_BASE = 'http://localhost:8090';

// ── Message router ───────────────────────────────────────────
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  switch (msg.action) {
    case 'captureTile':
      // sender.tab is set when the message comes from a content script;
      // when called from the popup (visible-area capture) it is undefined.
      captureVisibleTab(sender.tab?.id ?? null, sendResponse);
      return true;

    case 'summarize':
      callApi('/summarize', { content: msg.content }, sendResponse);
      return true;

    case 'rewrite':
      callApi('/rewrite', { content: msg.content, format: msg.format }, sendResponse);
      return true;

    case 'getEntitlement':
      getEntitlement(sendResponse);
      return true;

    case 'saveSession':
      chrome.storage.local.set({ sessionToken: msg.token }, () => sendResponse({ ok: true }));
      return true;

    case 'clearSession':
      chrome.storage.local.remove('sessionToken', () => sendResponse({ ok: true }));
      return true;
  }
});

// ── Tab capture ──────────────────────────────────────────────
// windowId = null captures the current focused window's active tab.
async function captureVisibleTab(tabId, sendResponse) {
  try {
    const dataUrl = await chrome.tabs.captureVisibleTab(null, { format: 'png', quality: 95 });
    sendResponse({ dataUrl });
  } catch (e) {
    sendResponse({ error: e.message });
  }
}

// ── Relic API calls (AI proxy) ────────────────────────────────
async function callApi(path, body, sendResponse) {
  try {
    const { sessionToken } = await chrome.storage.local.get('sessionToken');
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(sessionToken ? { Authorization: `Bearer ${sessionToken}` } : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      sendResponse({ error: err.error || err.message || res.statusText || 'Request failed' });
      return;
    }

    const data = await res.json();
    sendResponse({ result: data.result });
  } catch (e) {
    sendResponse({ error: e.message });
  }
}

// ── Entitlement check ─────────────────────────────────────────
async function getEntitlement(sendResponse) {
  try {
    const { sessionToken } = await chrome.storage.local.get('sessionToken');
    if (!sessionToken) {
      sendResponse({ plan: 'free' });
      return;
    }

    const res = await fetch(`${API_BASE}/entitlement`, {
      headers: { Authorization: `Bearer ${sessionToken}` },
    });

    if (!res.ok) {
      sendResponse({ plan: 'free' });
      return;
    }

    const data = await res.json();
    sendResponse({ plan: data.plan }); // 'free' | 'trial' | 'pro'
  } catch (_) {
    sendResponse({ plan: 'free' });
  }
}
