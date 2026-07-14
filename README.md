# =^.^= kopicat

> **Clone any page in one click.** Copy clean text, summarize or rewrite it with AI, capture a full-page screenshot, or save a print-perfect PDF — no matter how long the page.

---

## What it is

KopiCat is a **Manifest V3 browser extension** built with a pure-Dart stack. Moving a long conversation or article between tabs normally means fiddling with highlight-and-drag while the page scrolls. KopiCat does it in one click on any page, any length.

### Five actions

| Action | Description | Requires |
|--------|-------------|----------|
| **Copy entire page** | Extracts clean text + structure → clipboard | Free |
| **Summarize** | AI digest of any length page | Free (server key) |
| **Rewrite as…** | Reformat via AI: Markdown, Clean article, Bullets, Q&A, Action items, Thread, Plain text | Free (server key) |
| **Full-page snapshot** | Auto-scrolls, tiles `captureVisibleTab`, stitches into one PNG | Free |
| **Save as PDF** | Opens a print-ready HTML page, auto-triggers browser print dialog | Free |

---

## Architecture

```
copycat/
├── lib/                  # Extension popup UI (Jaspr, compiled → extension/main.dart.js)
│   ├── main.dart         # Entry point — runApp(App())
│   ├── app.dart          # Root StatefulComponent, AppState
│   ├── models/
│   │   └── app_state.dart
│   ├── interop/
│   │   └── chrome.dart   # @JS() bindings to window.kopicat.* bridge
│   ├── components/
│   │   ├── header.dart   # Top bar — brand mark, theme toggle, plan badge
│   │   └── popup_shell.dart  # Screen router + all action handlers
│   └── screens/
│       ├── home_screen.dart
│       ├── rewrite_screen.dart
│       ├── snapshot_options_screen.dart
│       ├── processing_screen.dart
│       ├── result_text_screen.dart   # Markdown render, copy, PDF/md download
│       ├── result_media_screen.dart  # PNG preview + download
│       ├── pro_screen.dart
│       ├── register_screen.dart
│       └── payment_screen.dart
│
├── web/
│   ├── index.html        # Popup shell — loads fonts + styles + main.dart.js
│   └── styles.css        # Design system (source of truth, synced to extension/)
│
├── extension/            # Packaged Chrome extension (load this folder in Chrome)
│   ├── manifest.json     # MV3 manifest
│   ├── background.js     # Service worker — orchestrates captures + API calls
│   ├── content_script.js # Injected into pages — DOM read, auto-scroll, PDF render
│   ├── bridge.js         # window.kopicat.* — async JS bridge Dart calls into
│   ├── styles.css        # Copy of web/styles.css (kept in sync)
│   ├── index.html        # Popup HTML (popup.html alias)
│   └── main.dart.js      # Compiled Dart bundle (dart compile js output)
│
├── server/               # Relic (Dart) HTTP backend — see server/README.md
│
└── landing/              # Marketing site (Jaspr) — see landing/README.md
```

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| **Popup UI** | [Jaspr](https://github.com/schultek/jaspr) `^0.23` — Dart web framework, compiled to JS |
| **Extension shell** | Manifest V3, hand-written `background.js` + `content_script.js` |
| **Backend** | [Relic](https://github.com/serverpod/relic) `^1.2` — pure Dart HTTP server |
| **AI** | Groq (`llama-3.3-70b-versatile`) → Gemini → OpenRouter (cascading fallback) |
| **Markdown** | `markdown ^7.2.2` Dart package, rendered via `raw(htmlString)` in Jaspr |
| **Landing page** | Separate Jaspr project in `landing/` |

### Design tokens

Typography: `Space Grotesk` (UI) + `JetBrains Mono` (labels, code, the cat mark).  
Brand mark: `=^.^=` in JetBrains Mono, animated with `ccMark` keyframe.  
Accent: `oklch(0.83 0.18 150)` green (configurable — violet / blue / amber alts).

Dark and light themes are set via `[data-theme]` on the root `.popup` element. All colour values are CSS custom properties so the theme switch is instant.

---

## Prerequisites

- **Dart SDK** ≥ 3.6 — [install](https://dart.dev/get-dart)
- **Chrome** (or Edge / Brave / Firefox)
- A free **Groq API key** — [console.groq.com](https://console.groq.com) (optional: Gemini, OpenRouter)

---

## Development

### 1 — Install dependencies

```bash
dart pub get
cd server && dart pub get && cd ..
cd landing && dart pub get && cd ..
```

### 2 — Build the popup UI

```bash
dart compile js -O2 -o extension/main.dart.js lib/main.dart
```

Re-run this command any time you change Dart source in `lib/`.

### 3 — Load the extension in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** → select the `extension/` folder
4. Pin KopiCat from the puzzle-piece menu

### 4 — Start the backend server

```powershell
# PowerShell — set env vars with $env: prefix
$env:GROQ_API_KEY = "gsk_..."
dart run bin/server.dart
```

```bash
# bash / zsh
GROQ_API_KEY=gsk_... dart run bin/server.dart
```

The server listens on port `8090` by default (override with `PORT=xxxx`).

The extension's `background.js` is hardcoded to `http://localhost:8090` for development. Change `API_BASE` at the top of `background.js` before deploying.

### 5 — Rebuild after changes

```bash
# Popup UI changes:
dart compile js -O2 -o extension/main.dart.js lib/main.dart

# CSS changes (keep both files in sync):
cp web/styles.css extension/styles.css

# Then reload the extension in chrome://extensions (click ↺ button)
```

---

## Environment variables (server)

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | Recommended | Primary AI provider. Free at console.groq.com. |
| `GEMINI_API_KEY` | Optional | Fallback if Groq is unavailable. |
| `OPENROUTER_API_KEY` | Optional | Last-resort fallback (free Mistral tier). |
| `PORT` | Optional | HTTP port. Defaults to `8090`. |

At least one AI key must be set, or AI actions (Summarize / Rewrite) will return an error. Copy and Snapshot work without any key.

---

## Extension permissions

| Permission | Why |
|------------|-----|
| `activeTab` | Read the current tab's URL and inject scripts on demand |
| `scripting` | Inject `content_script.js` to extract DOM content |
| `clipboardWrite` | Write to clipboard for the Copy action |
| `storage` | Persist session token and user preferences |
| `<all_urls>` host | Needed so `captureVisibleTab` works on any site |

---

## Project-specific conventions

- **`window.kopicat.*`** is the JS bridge. All Chrome APIs the Dart popup needs go through async functions in `extension/bridge.js`, exposed as `@JS()` externs in `lib/interop/chrome.dart`.
- **`AppState`** is immutable. All mutations go through `state.copyWith(...)` calls in `popup_shell.dart`.
- **`_pendingAction`** is a module-level variable used as a side-channel to pass the current async action to `ProcessingScreen` (since `PopupShell` is a `StatelessComponent` and can't hold state itself).
- **CSS sync**: `web/styles.css` is the source of truth. After every CSS edit, run `cp web/styles.css extension/styles.css`.
- **Transparent popup corners**: `html`, `body`, and `#app` all have `background: transparent`. The `.popup` div carries the visual background, `border-radius`, and `box-shadow`. This is what gives the extension its true curved corners.

---

## Deployment

### Extension → Chrome Web Store

1. Zip the `extension/` folder (excluding `packages/` and `.map` files)
2. Go to [chrome.google.com/webstore/devconsole](https://chrome.google.com/webstore/devconsole)
3. Pay the one-time $5 developer fee, create a new item, upload the zip

The same extension package works on **Edge** (Microsoft Edge Add-ons) and **Brave** (Chrome Web Store) without modification. For **Firefox**, it needs a minor `browser_specific_settings` addition to `manifest.json`.

### Server → Fly.io (recommended)

```dockerfile
# Dockerfile (place in server/)
FROM dart:stable AS build
WORKDIR /app
COPY . .
RUN dart pub get
RUN dart compile exe bin/server.dart -o bin/server

FROM debian:bookworm-slim
COPY --from=build /app/bin/server /app/server
EXPOSE 8080
CMD ["/app/server"]
```

```bash
cd server
fly launch          # creates fly.toml
fly secrets set GROQ_API_KEY=gsk_...
fly deploy
```

Set `API_BASE` in `extension/background.js` to your Fly.io URL before building the final extension bundle.

---

## Roadmap

- [ ] Auth — email + Google/Apple OAuth via Relic backend
- [ ] Stripe checkout — card + Google Pay + Apple Pay (Stripe Payment Element)
- [ ] Trial management — 14-day Pro trial, server-side config, per-account override
- [ ] Mobile — Firefox for Android (works now), Kiwi Browser; mobile web companion app
- [ ] Safari Web Extension — separate Xcode build
- [ ] Clip history — synced via `chrome.storage.sync`

---

## Related docs

- [`server/README.md`](server/README.md) — backend routes, AI cascade, deployment
- [`landing/README.md`](landing/README.md) — marketing site, build + deploy
