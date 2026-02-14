# Converter Pro

A premium, client-side file converter web application built with React and Vite.

## Features
- **Universal Conversion**: Images, PDF, Audio, Video, OCR.
- **Client-Side Processing**: Files are processed locally using WebAssembly (ffmpeg.wasm) and other libraries, ensuring privacy.
- **Premium UI**: Modern dark mode design with glassmorphism effects.
- **Responsive**: Works on desktop and mobile.

## Tech Stack
- React + Vite
- Tailwind CSS (via constants, though mainly custom CSS is used here, we used `lucide` and `framer-motion`)
- `ffmpeg.wasm` for Media
- `tesseract.js` for OCR
- `pdf-lib` for PDF

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open `http://localhost:5173` in your browser.

## Note on Media Conversion
Video/Audio conversion uses `ffmpeg.wasm` which requires `SharedArrayBuffer`. The `vite.config.js` is configured to serve the necessary headers (`Cross-Origin-Opener-Policy`, `Cross-Origin-Embedder-Policy`). Ensure you run the app in a confusing environment (like locally or HTTPS).
