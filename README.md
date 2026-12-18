# E2EE Chat Demo

An educational, browser-based demonstration of public-key message encryption and decryption between two simulated participants, Alice and Bob.

## What it demonstrates

- Generation of separate public/private key pairs.
- Encryption using the sender's private key, the recipient's public key, and a random nonce.
- Display of encoded ciphertext and nonce.
- Decryption using the recipient's private key and the sender's public key.

The application uses React and `libsodium-wrappers` (`crypto_box_easy` and `crypto_box_open_easy`).

## Run locally

With Node.js and npm installed:

```bash
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). Enter a message, encrypt it for Bob, then decrypt it in the same page.

```bash
npm run build
```

## Source

- `src/App.js` — demonstration interface and message flow.
- `src/crypto.js` — key generation, encryption, and decryption helpers.
- `src/App.css` — presentation styles.

## Scope and limitations

This is an early-stage local demonstration, not a production chat application. Both simulated participants run in one browser context. Network messaging, cloud synchronization, identity verification, secure key persistence, and multi-device support are not implemented. The current development UI includes debug logging; do not use real messages or key material. The demo has not been independently security-audited.
