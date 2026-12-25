# Insight — Personal Wealth & Portfolio Analytics

Standalone Progressive Web App (PWA) wrapper and Google Apps Script source repository.

> [!CAUTION]
> **Privacy notice:** Keep this repository **private** if `gas/Code.js` contains personal `HISTORICAL_DATA` balances or notes. The PIN lock now uses server-side salted SHA-256 verification with `CacheService` session tokens and brute-force lockout (zero plaintext PIN in source).

## Structure

- `/` (GitHub Pages root) — `index.html`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png`
- `gas/` — Google Apps Script source (`Code.js`, `Index.html`, `Styles.html`, `Scripts.html`, `appsscript.json`), separated so `gas/Index.html` never collides with root `index.html` on Windows/macOS.
- `deploy.ps1` — Copies `gas/` to `../synced_project/`, runs syntax checks, pushes via `clasp`, creates a new version, and updates the live deployment.

## Rotating Your Vault PIN

Open the Google Apps Script editor for the project and run:

```js
setVaultPin("123456"); // any 6-digit numeric PIN
```

This generates a new random salt, updates the SHA-256 hash in `ScriptProperties`, and increments `VAULT_SESSION_EPOCH` to invalidate all prior sessions immediately.

## Live PWA URL

`https://vaibhavrc1.github.io/insight/`

### Installing on Android Chrome
1. Open `https://vaibhavrc1.github.io/insight/` in Chrome.
2. Tap **Install app** from the browser menu to create a standalone WebAPK.
