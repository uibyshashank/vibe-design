# Troubleshooting

## `command not found: node` or `npm`
- **Cause:** Node.js is not installed or your Terminal needs to be restarted after installation.
- **Fix:** Install Node.js LTS from [nodejs.org](https://nodejs.org/), close and reopen your Terminal, and run `node -v`.

## `npm install` fails with permission errors (`EACCES`)
- **Cause:** Global npm directory permissions or an old Node installation.
- **Fix:** Never run `sudo npm install` inside a project. Ensure you are inside `starter-kits/react-typescript` or `starter-kits/nextjs` and that you own the project folder. On macOS, using `nvm` (Node Version Manager) prevents permission issues.

## Port `5173` or `3000` is already in use
- **Cause:** Another development server is already running on that port.
- **Fix:** Stop the other server (`Ctrl + C` in its Terminal tab) or let Vite/Next.js pick the next available port.

## `html.to.design` extension cannot capture my `localhost` page
- **Cause:** You may be trying to paste a `localhost` URL into the web URL field inside Figma (Figma's cloud servers cannot reach your private computer's `localhost`).
- **Fix:** Use the **html.to.design Chrome browser extension** directly on the open `localhost` tab in Chrome, then paste (`Cmd/Ctrl + V`) into Figma. See [Chrome-to-Figma](../methodology/chrome-to-figma.md) for details.

## The AI agent changed files I did not ask it to touch
- **Cause:** The prompt was too broad (e.g., "make the whole app look better").
- **Fix:** Be specific about which component or file to update, and use [Global Agent Rules](../agents/global-rules.md) to keep agents scoped to the task.
