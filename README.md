# Coming Soon Web Page

A minimalist, responsive "Coming Soon" landing page featuring multi-theme switching (White, Black, Gray, Midnight) with high-contrast adaptive typography and smooth transitions.

## Features
- **Theme Switcher**: Located on the top-right corner with direct selection and smooth color transitions.
- **Minimalist Design**: Centered, high-contrast, responsive typography.
- **Lightweight Web Server**: Built with Node.js built-in HTTP module (zero dependencies).

## Getting Started
To run locally:
```bash
node server.js
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

The server reads the `PORT` environment variable and defaults to port `3000` when it is not set:

```bash
PORT=8080 node server.js
```

Requests for paths that do not match a file fall back to `index.html`, and requests that try to escape the project directory are rejected with `403 Forbidden`.
