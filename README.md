# Simple backend for site

This project contains a minimal Express server to collect demo form submissions and button events.

Run locally (Windows PowerShell):

```powershell
# 1) Install dependencies
npm install

# 2) Start the server
npm start

# 3) Open the site in your browser
start http://localhost:3000/index.html
```

Endpoints:
- `POST /api/collect` — accepts JSON payloads and saves them into `submissions.json`.
- `GET /api/submissions` — returns collected submissions.

Notes:
- This backend is development/demo only. Do not expose it in production without authentication and validation.
