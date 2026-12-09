# Skill Shelf

A course finder for browsing and filtering 250 short courses by search words, category checkboxes, difficulty level, and sort order, one page at a time. The search box debounces typing, cancels superseded requests with `AbortController`, and keeps the current query state synchronized with the browser address bar.

**Built for:** Workora Full Stack Development — Task 7 (Live Query Filter System)

## Features

- Live word search across course title, summary, author, category, and tags (all words must match literally)
- Multi-select category checkboxes with live per-category counts reflecting the current search and level
- Level filter (`Beginner`, `Intermediate`, `Advanced`) and four deterministic sort orders (`relevance`, `rating`, `newest`, `shortest`) with `id` tie-breaking
- Pagination with fixed-width numbered buttons and ellipsis gaps (`pageNumbers`)
- Debounced typing (`debounce`, 300 ms) and request cancellation (`AbortController`) to avoid out-of-order updates
- URL query string synchronization via `history.replaceState` so reloading or sharing a link restores the same view
- Loading (skeleton cards and progress bar), empty, and error states

## Local Setup

1. Ensure Node.js 20 or newer is installed (Node.js 22 recommended).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server on port `3000`:
   ```bash
   npm run dev
   ```
   Or start with simulated network latency (200–1500 ms) to test loading states and request cancellation:
   ```bash
   npm run slow
   ```
4. Open `http://localhost:3000` in your browser.
5. For production startup:
   ```bash
   npm start
   ```

## Scripts and Verification

- `npm test` — Runs unit tests in `test/helpers.test.mjs` (`debounce` and `pageNumbers`) using `node --test`.
- `npm run check` — Runs `node check-api.mjs` against the running server on `http://localhost:3000` (pass a base URL argument to check another host, e.g. `node check-api.mjs https://your-deployed-url`).
- `npm run build` — Runs `node --check` syntax verification on `server.js`, `public/app.js`, and `public/helpers.mjs`.
- `npm run lint` — Runs `node --check` across all server, client, check, and test scripts.

## API Routes

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/courses` | Returns paginated, filtered, and sorted courses: `{ items, page, limit, total, totalPages, counts }`. Supported query params: `search` (max 100 chars), `category` (comma-separated category names), `level` (`Beginner`, `Intermediate`, `Advanced`), `sort` (`relevance`, `rating`, `newest`, `shortest`), `page` (integer >= 1), `limit` (integer 1–48). Returns `400` JSON for invalid parameters. |
| `GET` | `/api/categories` | Returns all categories sorted A–Z with course totals: `[{ name, total }]`. |

All API errors return JSON in the form `{ "error": "<message>" }`, and unknown `/api/*` routes return `404` JSON.

## GitHub Setup

1. Ensure `.env` files and `node_modules/` are excluded (configured in `.gitignore`).
2. Review changes (`git status` / `git diff`), then commit and push to your public GitHub repository:
   ```bash
   git add .
   git commit -m "Complete Skill Shelf live query filter system"
   git push origin main
   ```
3. Confirm the repository is **Public** on GitHub before submitting or connecting Render.

## Deploying on Render

The app reads static seed data from `data/courses.seed.json` (no database or secret keys required) and binds to `0.0.0.0` on `process.env.PORT || 3000` (see `.env.example`).

1. Sign in to [Render](https://render.com) and click **New +** -> **Web Service**.
2. Connect your GitHub account and select your public repository.
3. Configure the service settings:
   - **Runtime**: `Node`
   - **Branch**: `main` (or your default branch)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free (or desired tier)
4. Click **Create Web Service** and wait for the deploy to finish.
5. Verify the live deployment from your terminal using your Render URL:
   ```bash
   node check-api.mjs https://<your-render-service>.onrender.com
   ```
6. Open the live URL in an incognito/private browser window to verify search, filters, sorting, pagination, reload persistence, and shared links.
7. Once verified, add your live URL and a screenshot (`screenshot.png`) to this README.