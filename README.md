# RAZY Password Generator

A strong password generator that runs entirely on your device. Built by **Rishi Singh** as part of a daily open-source build series.

## Features

- Cryptographically secure randomness via the Web Crypto API (`crypto.getRandomValues`), with rejection sampling to avoid modulo bias
- Length slider (4–64 in the UI, up to 128 in the core module)
- Toggle lowercase, uppercase, numbers and symbols
- Option to avoid look-alike characters (`Il1O0`)
- Guarantees at least one character from each selected type
- Entropy estimate in bits with a plain-language strength label
- One-click copy; nothing is uploaded or stored

## Run locally

```bash
npm start
```

Then open the local address shown in your terminal. No build step and no dependencies are required — plain HTML, CSS and JavaScript.

## Tests

```bash
npm test
```

Core logic (pool building, length clamping, character-type guarantees, ambiguous-character exclusion, entropy) is covered by Node's built-in test runner.

## Tech

- HTML5, CSS3, vanilla JavaScript (ES modules)
- Web Crypto API, Node.js built-in test runner

## License

MIT
