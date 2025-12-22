# X Quick Actions (Not Interested / Mute / Block)

Chrome MV3 extension that adds **Not interested**, **Mute**, and **Block** shortcut buttons beside the Like control on every desktop X.com post. Each shortcut opens X’s native overflow menu and selects the matching built-in action, so everything is recorded server-side exactly as if you had used the menu manually.

## Features
- One-click **Not interested**, **Mute**, and **Block** buttons injected next to the Like action on every “For you” timeline card (feed view only).
- Uses X’s own overflow menu for all three actions; no unofficial APIs, background scripts, or network calls.
- Handles infinite scroll with a `MutationObserver` and retries if action rows are slow to render.
- Inline feedback states per button: busy (`...`), success (`Done`), or retry prompt (`Retry?`).
- Skips opened post pages (status permalinks) where X hides the timeline action row.
- Matches menu text/test-ids in many languages for all three actions (English, ES, FR, DE, IT, PT, NL, PL, CS, SK, RU, UK, TR, AR, HI, ID, MS, TH, VI, JA, KO, ZH-Hans, ZH-Hant).
- Permissions: only the content script host matches in `manifest.json`; no extra permissions, no background/service worker.

## Privacy & Disclaimer
- No data is collected, stored, or transmitted by this extension.
- Unofficial project; not affiliated with, endorsed, or sponsored by X/Twitter.
- The “Not interested” action only runs after an explicit user click (no unattended automation).

## Installation (Load Unpacked)
1. Clone or download this folder somewhere local.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select this project folder.
5. Navigate to `https://x.com` and refresh; the new button will appear beside the Like button on each timeline post. (Works on `x.com`, `www.x.com`, and legacy `twitter.com` / `mobile.twitter.com`.)

## Development Notes
- No build tooling is required. All source files (`manifest.json`, `content/index.js`, `content/styles.css`) are loaded directly by Chrome.
- Content script runs at `document_idle` on the matched hosts listed in `manifest.json`.
- If X changes its DOM (e.g., `data-testid` values, menu labels, action group structure), update selectors or menu patterns in `content/index.js`.
- The button is omitted on individual post pages where the action row is unavailable.

## Troubleshooting
- Button missing: refresh, switch back to “For You”, or wait a moment; the script retries when action rows render.
- On individual post pages (permalinks), the button is intentionally disabled.
- If the overflow menu or menu item is not found (e.g., promoted posts), the button shows **Retry?**; click again after the menu becomes available.
- Open the content script console (Extensions page → right-click → “Inspect views”) to see logs/warnings prefixed with `[X Not Interested]`.

