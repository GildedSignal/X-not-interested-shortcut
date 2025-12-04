# X Not Interested Shortcut

Chrome MV3 extension that adds a dedicated **Not interested** button beside the Like control on every desktop X.com post. Clicking the button opens X’s native overflow menu and selects the built-in *Not interested* action so the preference is recorded on the server exactly as if you had used the menu manually.

## Features
- Injects a one-click button adjacent to the Like action on each timeline card.
- Reuses X’s own menu logic — no unofficial API calls or background scripts.
- Works on dynamically loaded posts via a `MutationObserver`.
- Gracefully falls back with inline status feedback if the action cannot be triggered.
- Uses only the implicit host permission from the declared content script matches; no extra permissions or background/service worker.

## Privacy & Disclaimer
- No data is collected, stored, or transmitted by this extension.
- Unofficial project; not affiliated with, endorsed, or sponsored by X/Twitter.
- The “Not interested” action only runs after an explicit user click (no unattended automation).

## Installation (Load Unpacked)
1. Clone or download this folder somewhere local.
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select this project folder.
5. Navigate to `https://x.com` and refresh; the new button should appear beside the Like button on each post.

## Development Notes
- No build tooling is required. All source files (`manifest.json`, `content/index.js`, `content/styles.css`) are loaded directly by Chrome.
- The content script is injected on `x.com`, `www.x.com`, and legacy `twitter.com` domains.
- If X changes its DOM structure (e.g., different `data-testid` values or menu labels), you may need to update the selectors inside `content/index.js`.

## Troubleshooting
- If the button does not appear, ensure the page is not in the “latest posts” experiment that hides action rows; try refreshing or toggling to the “For You” tab.
- When the overflow menu cannot be located (e.g., promoted content), the button will briefly show **Retry?**. Clicking again will reattempt the action once the menu is available.
- Use Chrome’s extension developer tools (right-click the extension → “Inspect views” → “content script”) to view console warnings prefixed with `[X Not Interested]`.

