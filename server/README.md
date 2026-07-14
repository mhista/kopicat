# KopiCat — Server

Pure-Dart HTTP backend built with [Relic](https://github.com/serverpod/relic). Handles the AI proxy, entitlement checks, and (soon) auth and billing. API keys live here — never in the extension.

---

## Routes

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/summarize` | Extract page content, summarize via AI |
| `POST` | `/rewrite` | Reformat page content in a chosen style via AI |
| `GET` | `/entitlement` | Return the current user's plan (`free` / `trial` / `pro`) |

### POST /summarize

**Request body** (JSON):
```json
{ "content": "<page text extracted by content_script.js>" }
```

**Response** (plain text):
```
The five key points from the page are...
```

Returns a plain-text digest. The popup renders it as markdown if the AI returns markdown-formatted output.

### POST /rewrite

**Request body** (JSON):
```json
{
  "content": "<page text>",
  "format": "markdown"
}
```

**Supported formats** (value of `format` field):

| Value | Description |
|-------|-------------|
| `markdown` | Clean Markdown with headings and lists |
| `Clean article` | Reader-view prose, stripped of formatting |
| `Bullet outline` | Nested bullet hierarchy |
| `Q&A pairs` | Question + answer pairs extracted from content |
| `Action items` | Checklist of actionable items |
| `Post thread` | Twitter/X-style threaded breakdown |
| `Plain text` | Flat plain text, no formatting |

**Response**: plain text / markdown in the requested format.

### GET /entitlement

**Response** (JSON):
```json
{ "plan": "free" }
```

Returns `"free"`, `"trial"`, or `"pro"`. Currently returns `"free"` for all users (auth not yet implemented). When auth lands, this will verify the session token and check the Stripe subscription status.

---

## AI cascade

All AI calls go through `lib/ai.dart`. The cascade tries providers in order and falls back automatically if a key is missing or a request fails:

```
1. Groq (GROQ_API_KEY)
   ├── llama-3.3-70b-versatile   ← best quality, ~280 tokens/s, 131K context
   └── llama-3.1-8b-instant      ← fastest fallback within Groq

2. Gemini (GEMINI_API_KEY)
   ├── gemini-2.0-flash-lite     ← highest free RPM
   └── gemini-2.0-flash          ← fallback within Gemini

3. OpenRouter (OPENROUTER_API_KEY)
   └── mistralai/mistral-7b-instruct:free
```

Only keys that are set are attempted. If all configured providers fail, the endpoint returns a `503` with a human-readable error message that the extension displays to the user.

### Getting free API keys

| Provider | URL | Notes |
|----------|-----|-------|
| Groq | [console.groq.com](https://console.groq.com) | Free tier, very generous rate limits |
| Gemini | [aistudio.google.com](https://aistudio.google.com) | Free tier via API key |
| OpenRouter | [openrouter.ai](https://openrouter.ai) | Free models available, needs account |

---

## Project structure

```
server/
├── bin/
│   └── server.dart       # Entry point — RelicApp, route registration, port binding
└── lib/
    ├── ai.dart           # AI cascade — Groq → Gemini → OpenRouter
    └── routes/
        ├── summarize.dart    # POST /summarize handler
        ├── rewrite.dart      # POST /rewrite handler
        └── entitlement.dart  # GET /entitlement handler
```

---

## Running locally

```powershell
# PowerShell
$env:GROQ_API_KEY = "gsk_..."
dart run bin/server.dart
```

```bash
# bash / zsh
GROQ_API_KEY=gsk_... dart run bin/server.dart
```

The server starts on port `8090` by default. Override with `PORT`:

```bash
PORT=3000 dart run bin/server.dart
```

Test it is running:

```bash
curl http://localhost:8090/entitlement
# → {"plan":"free"}

curl -X POST http://localhost:8090/summarize \
  -H "Content-Type: application/json" \
  -d '{"content":"This is a very long article about..."}'
```

---

## Environment variables

| Variable | Required | Notes |
|----------|----------|-------|
| `GROQ_API_KEY` | Recommended | Primary provider. Get free key at console.groq.com. |
| `GEMINI_API_KEY` | Optional | Fallback. Get at aistudio.google.com. |
| `OPENROUTER_API_KEY` | Optional | Last-resort free fallback. |
| `PORT` | Optional | Default: `8090` |

At least one AI key must be present for Summarize / Rewrite to work.

---

## Dependencies

```yaml
dependencies:
  relic: ^1.2.0              # HTTP server (by Serverpod team)
  http: ^1.2.0               # Outbound HTTP calls to AI providers
  dart_jsonwebtoken: ^2.12.0 # JWT — ready for auth endpoints
  crypto: ^3.0.0             # Hashing — ready for auth endpoints
```

---

## Deployment

### Fly.io (recommended)

Create a `Dockerfile` in `server/`:

```dockerfile
FROM dart:stable AS build
WORKDIR /app
COPY pubspec.* .
RUN dart pub get
COPY . .
RUN dart compile exe bin/server.dart -o bin/kopicat_server

FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=build /app/bin/kopicat_server /app/kopicat_server
EXPOSE 8080
ENV PORT=8080
CMD ["/app/kopicat_server"]
```

Deploy:

```bash
cd server
fly launch --name kopicat-api --region lhr   # choose closest region
fly secrets set GROQ_API_KEY=gsk_...
fly deploy
```

Your server will be live at `https://kopicat-api.fly.dev`. Set `API_BASE` in `extension/background.js` to this URL.

### Railway

1. Create a new project → **Deploy from GitHub repo** → set root to `server/`
2. Add environment variables in the Railway dashboard
3. Railway auto-detects Dart via the `pubspec.yaml` and runs `dart pub get && dart run bin/server.dart`

### Render

Same as Railway — connect the repo, set root to `server/`, add env vars. The free tier spins down after 15 minutes of inactivity (first request after idle takes ~30s to cold-start). Upgrade to a paid plan for production.

---

## Planned endpoints

These routes are scaffolded in the architecture but not yet implemented:

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/auth/register` | Email + password sign-up, returns JWT |
| `POST` | `/auth/login` | Email + password login, returns JWT |
| `POST` | `/auth/oauth` | Google / Apple OAuth callback, returns JWT |
| `POST` | `/billing/checkout` | Create Stripe checkout session |
| `POST` | `/billing/webhook` | Stripe webhook receiver (subscription events) |
| `GET` | `/billing/trial-config` | Read trial length + toggle (server-side config) |
| `PATCH` | `/billing/trial-config` | Update trial config without client release |
