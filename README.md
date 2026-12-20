# BriefReady

Turn unclear client project requests into clear, structured, editable project briefs.

> **Status:** MVP built for a hackathon. Local development, automated tests and the production build were verified. The Vercel deployment itself must be done by you (steps below) — it has **not** been tested on a live Vercel account.

## Problem

Freelancers and small teams receive requests such as *"Build a modern website. Make it simple. Complete it ASAP."* These do not state pages, features, content, deadlines, responsibilities or acceptance criteria, which leads to scope confusion, delays and rework.

## Solution

Paste the client's message. BriefReady returns:

- **Confirmed** requirements, each with the client's exact words as evidence
- **Unclear** wording (e.g. "modern", "ASAP") with the reason clarification is needed
- **Missing** information the client never provided
- **Unresolved decisions** and what the client should provide
- An **editable project brief** (confirmed information only; everything else says *To be confirmed*)
- A **deliverables checklist** (editable, tick-off)
- **Prioritised client questions** (High / Medium / Low) with a Copy button

It never invents requirements: a sentence made only of vague words is not "confirmed", and "ASAP" is never treated as a deadline.

## Tech stack (only what is actually used)

- React 18 + JavaScript (ES modules), HTML5, CSS3 (responsive), built with Vite
- Node.js Vercel Serverless Function (`POST /api/analyze`)
- Hosting: Vercel (one repo, one project)
- No database, no authentication, no paid APIs, **no AI model** (rule-based engine)

## Architecture

```
Browser (React)  --POST /api/analyze {text}-->  Vercel Serverless Function (api/analyze.js)
                 <--JSON {ok, analysis}--------        └─ api/_lib/* (analysis engine)
```

On Vercel, every file inside `/api` becomes an endpoint, so `api/analyze.js` is served at `/api/analyze`. Folders starting with `_` (like `api/_lib`) hold helper code and are not exposed as endpoints. The React app and the function are served from the same domain, so no CORS setup is needed.

The engine is a pipeline of small modules:

| File | Job |
|---|---|
| `api/_lib/text.js` | Splits the request into sentences/bullets (exact substrings) |
| `api/_lib/unclear.js` | Finds vague phrases + reason + question |
| `api/_lib/confirmed.js` | Extracts explicit requirements with evidence |
| `api/_lib/missing.js` | Detects project type and missing topics |
| `api/_lib/decisions.js` | Builds unresolved decisions |
| `api/_lib/brief.js` | Builds the brief from confirmed items only |
| `api/_lib/checklist.js` | Builds the checklist from confirmed deliverables/features |
| `api/_lib/questions.js` | Groups questions by priority |
| `api/_lib/patterns.js` | All regular expressions in one place |
| `api/_lib/analyze.js` | Runs the pipeline |

## Project structure

```
briefready/
├── api/
│   ├── analyze.js            # serverless endpoint (validation + errors)
│   └── _lib/                 # analysis engine modules
├── src/
│   ├── components/           # React UI components
│   ├── services/api.js       # fetch() call to /api/analyze
│   ├── utils/                # clipboard, text formatting, samples
│   ├── styles/app.css
│   ├── App.jsx
│   └── main.jsx
├── tests/                    # engine + API tests (node:test)
├── public/favicon.svg
├── index.html
├── vite.config.js            # also serves /api locally during `npm run dev`
├── package.json
└── README.md
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173. `npm run dev` runs the React app **and** the API (a small plugin in `vite.config.js` mounts `api/analyze.js`), so no Vercel login is needed.

Test the API locally with another terminal:

```bash
curl -X POST http://localhost:5173/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text":"Build a modern website for my bakery. Launch by 15 March 2027."}'
```

Run the automated tests and the production build:

```bash
npm test
npm run build
```

## API

`POST /api/analyze`  — `Content-Type: application/json`

Request: `{ "text": "client request..." }` (max 10,000 characters, at least 3 words)

Success `200`: `{ "ok": true, "analysis": { meta, confirmed, unclear, missing, decisions, brief, checklist, questions } }`

Errors: `{ "ok": false, "error": { "code": "...", "message": "..." } }`

| Status | Code | When |
|---|---|---|
| 400 | `EMPTY_INPUT`, `INVALID_INPUT`, `INVALID_JSON` | empty text, wrong type, bad JSON |
| 405 | `METHOD_NOT_ALLOWED` | anything except POST |
| 413 | `INPUT_TOO_LONG` | more than 10,000 characters |
| 422 | `INPUT_TOO_SHORT` | fewer than 3 words |
| 500 | `INTERNAL_ERROR` | unexpected failure (details are logged server-side only) |

## Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "BriefReady MVP"
   git branch -M main
   git remote add origin https://github.com/<your-username>/briefready.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and sign in with GitHub.
3. **Import** the `briefready` repository.
4. Configuration: Framework Preset **Vite** (auto-detected), Build Command `npm run build`, Output Directory `dist`, no environment variables needed. Click **Deploy**.
5. **Test the frontend:** open the Vercel URL, click an example, click *Analyze Requirements*.
6. **Test the backend:**
   ```bash
   curl -X POST https://<your-app>.vercel.app/api/analyze \
     -H "Content-Type: application/json" \
     -d '{"text":"We need an online store with payments. Budget is $2000."}'
   ```

### Common Vercel problems

| Problem | Fix |
|---|---|
| `/api/analyze` returns 404 | `analyze.js` must be directly inside the `api/` folder at the repo root (not in `src/`). Redeploy. |
| `Cannot find module './_lib/...'` | Imports in ESM need the `.js` extension (already used). Keep `"type": "module"` in `package.json`. |
| Build fails: command not found / missing dependency | Make sure `package.json` and `package-lock.json` are committed; Vercel runs `npm install` itself. |
| Blank page after deploy | Output Directory must be `dist`; Framework Preset must be Vite. |
| Browser shows "unexpected response" | You opened the API with GET or the function crashed — check *Vercel → Deployments → Functions logs*. |
| Works locally but not on Vercel | Check the Node.js version in *Project Settings → General* is 18 or newer. |

## Testing

`npm test` runs automated tests with Node's built-in runner:

- Four different requests (vague website, e-commerce, mobile app, incomplete request) checking classification, project-type detection, evidence, missing information and "To be confirmed" sections
- A check that **every confirmed item's evidence is an exact substring of the input** (no invented requirements)
- API tests for 405, 400 (empty / wrong type / invalid JSON), 422, 413 and success
- Odd inputs (emoji, symbols, very long text) do not crash the engine

Manual UI checks to do before presenting: editing the brief, ticking/removing checklist items, the three Copy buttons, and resizing the browser to phone width.

## Current limitations

- The engine uses keyword/regex rules, **not AI**. It can miss implied requirements, misread unusual phrasing, and only understands English.
- A topic counts as "present" if a related keyword appears, even if the detail is thin (e.g. the word "images" counts as mentioning content).
- Project type detection is keyword-based and can be wrong (a bakery site that mentions a "cart" is treated as e-commerce).
- Confirmed items are sentence-level; complex sentences may not split into perfect individual items.
- No saving: results exist only in the browser until copied.

## Future improvements

- Optional AI-assisted analysis behind the same API shape (clearly labelled)
- Export to PDF / Markdown file, shareable links
- More languages and more project-type rule sets
- Save past briefs (would need storage and login)
