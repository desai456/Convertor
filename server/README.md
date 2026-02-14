# Converter Pro Backend

This is the Node.js/Express backend for Converter Pro. It handles file conversions that are too complex for the client-side or require specific server-side libraries.

## Setup

1.  Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the server:
    ```bash
    npm run dev
    ```
    The server will run on `http://localhost:5000`.

## API Endpoints

### `POST /api/convert`
- **Description**: Convert files based on the tool ID.
- **Body**: `FormData` with:
    - `files`: The file(s) to convert.
    - `toolId`: The ID of the tool (e.g., `merge-pdf`).
- **Response**: The converted file as a download stream.

## Supported Conversions (Server-Side)
- **Merge PDF** (`merge-pdf`)
- *More to be added...*
