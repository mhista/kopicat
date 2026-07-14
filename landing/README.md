# KopiCat — Landing Page

Marketing site for KopiCat, built with [Jaspr](https://github.com/schultek/jaspr) (Dart web framework). Compiled to a static JS bundle and deployed as a plain HTML/CSS/JS site — no server needed.

All animations, design tokens, and layout are faithful to the original HTML prototype. Theme toggle, scroll-reveal, and registration form state are handled in Dart. The compiled output is a single `main.dart.js` file dropped into `web/`.

---

## Sections

| Section | Description |
|---------|-------------|
| **Nav** | Sticky header — brand mark, nav links, theme toggle, CTA |
| **Hero** | Full animated popup demo with scanbeam, floating browser chrome, browser badges |
| **Trust strip** | Key value props in a marquee-style row |
| **See it work** | Animated junk→clean transformation with beam sweep, typewriter reveal, "✓ Copied" pop |
| **Features** | Five action cards with CSS-drawn icons, scroll-reveal on entry |
| **How it works** | Three-step numbered cards |
| **Browsers** | Supported browser grid with pulse-ring animations |
| **Pricing** | Free vs Pro pricing cards |
| **Register** | Email sign-up form → success state with install links |
| **Footer** | Brand + nav links |

---

## Project structure

```
landing/
├── pubspec.yaml          # Dart package — jaspr ^0.23, mode: client
├── lib/
│   └── main.dart         # Complete landing page as one Jaspr StatefulComponent
└── web/
    ├── index.html        # HTML shell — loads fonts, styles.css, script.js, main.dart.js
    ├── styles.css        # Full design system CSS (copied from original prototype, unchanged)
    └── script.js         # Minimal JS helpers exposed to Dart via @JS() interop
```

---

## Design system

Shares the same visual language as the extension popup:

- **Fonts**: `Space Grotesk` (UI) + `JetBrains Mono` (mono, labels, cat mark)
- **Tokens**: set on `[data-theme="dark"]` / `[data-theme="light"]` — all oklch-based
- **Accent**: `oklch(0.84 0.175 166)` green (dark) / `oklch(0.69 0.16 168)` (light)
- **Theme persistence**: Dart reads/writes `kopicat_theme` in `localStorage` via `@JS()` interop

### Animations (all pure CSS keyframes)

| Keyframe | Used on | Effect |
|----------|---------|--------|
| `ccFloat` | `.hero-float` | Popup demo bobs up and down |
| `ccGlow` | `.hero-halo`, `.seeit-halo`, `.register-halo` | Radial glow pulses |
| `ccScan` | `.scanbeam` | Green beam slides top→bottom over popup demo |
| `ccBlink` | `.cursor` | Terminal cursor blink |
| `ccMark` | `.brand-face`, `.reg-face` | Cat mark bobs on hover |
| `ccBeam` | `.beam` | Scan beam over the "raw" source panel |
| `ccJunk` | `.junk` | Nav/ads/cookie elements fade and grey out |
| `ccKept` | `.kept` | Content rows highlight in accent colour |
| `ccOut1–4` | `.out.l1–l4` | Output lines reveal sequentially |
| `ccCopiedPop` | `.copied` | "✓ Copied" chip pops in at the end |
| `heroCardCycle` | `.action-card` | Action cards glow one at a time in sequence |
| `ccPulseRing` | `.bc-pulse` | Browser card pulse rings expand outward |
| `ccLiveDot` | `.live-dot` | "See it work" live indicator pulses |
| `ccReveal` | `.reveal` (JS-triggered) | Sections fade + slide up on scroll |

---

## JS / Dart interop

`web/script.js` exposes three functions that Dart calls via `@JS()` annotations in `lib/main.dart`:

```javascript
window._getRegEmail()      // read the email input value at submit time
window._initScrollReveal() // set up IntersectionObserver for .reveal elements
window._wireInstallLinks() // set href on [data-install] links to DOWNLOAD_URL
```

Dart handles all state: dark/light toggle, form validation, success/error display.

---

## Building

```bash
cd landing
dart pub get
dart compile js -O2 -o web/main.dart.js lib/main.dart
```

The output file `web/main.dart.js` is the compiled Dart bundle (~200–400 KB minified). The `web/` folder is then the complete deployable site.

For development with hot reload, use Jaspr's dev server:

```bash
dart pub global activate jaspr_cli
jaspr serve
```

This starts a local server at `http://localhost:8080` with live reload on Dart changes.

---

## Deploying

### Vercel (recommended — free)

```bash
npm i -g vercel          # if not installed
cd landing
dart compile js -O2 -o web/main.dart.js lib/main.dart
vercel web/              # deploy the web/ directory
```

Or connect the GitHub repo in the Vercel dashboard and set the **Output directory** to `landing/web` and the **Build command** to:

```bash
cd landing && dart pub get && dart compile js -O2 -o web/main.dart.js lib/main.dart
```

Vercel doesn't have Dart pre-installed by default. Use the **Docker build** approach or pre-commit the compiled `main.dart.js` to the repo (fine for a landing page).

### Netlify (free)

Same as Vercel — either pre-build and commit `main.dart.js`, or use a Netlify build plugin with Dart. The `web/` directory is the publish directory.

### GitHub Pages

1. Build locally: `dart compile js -O2 -o web/main.dart.js lib/main.dart`
2. Copy `landing/web/` contents to a `gh-pages` branch or `/docs` folder
3. Enable Pages in repo settings

### Simplest option

Pre-compile and commit `main.dart.js` to the repo. Then `landing/web/` is a static site you can drop on any host (S3, Cloudflare Pages, Firebase Hosting, etc.) with zero build step required.

---

## Updating the extension download URL

All install links read from `DOWNLOAD_URL` in `web/script.js`:

```javascript
const DOWNLOAD_URL = "#"; // Replace with Chrome Web Store URL once live
```

Change this to your actual store URL once the extension is published. No Dart rebuild needed — it's a plain JS constant.

---

## Connecting the registration form to the backend

The current form is a local demo (no data is sent anywhere). To wire it to the real backend, replace the `_signup()` method body in `lib/main.dart`:

```dart
void _signup() async {
  String email = '';
  try { email = _getRegEmail().toDart.trim(); } catch (_) {}
  if (!RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$').hasMatch(email)) {
    setState(() => _emailErr = 'Please enter a valid email address.');
    return;
  }
  // TODO: replace with actual fetch once /auth/register is live
  // final res = await http.post(
  //   Uri.parse('https://kopicat-api.fly.dev/auth/register'),
  //   headers: {'Content-Type': 'application/json'},
  //   body: jsonEncode({'email': email}),
  // );
  setState(() { _emailErr = ''; _success = true; });
}
```
