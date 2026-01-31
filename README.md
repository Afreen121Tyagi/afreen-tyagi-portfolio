# Portfolio (Afreen Tyagi)

This is a simple static portfolio website with an optional Node/Express contact backend.

## What I added
- Responsive static site: `index.html`, `stylesheet.css`, `main.js`
- `assets/` placeholders (`photo.svg`, `resume.pdf`)
- Simple backend: `server.js` to accept contact form posts at `/api/contact`
- `package.json` to run the backend

## Run locally (static site only)
Open `index.html` in your browser or run a simple HTTP server from the project folder:

```powershell
python -m http.server 8000
# open http://localhost:8000
```

## Run backend (Node.js)
1. Install Node.js (v16+ recommended)
2. Install dependencies:

```powershell
npm install
```

3. Start the server:

```powershell
npm start
```

The server serves the static files and listens on `http://localhost:3000` by default.

### Optional: enable email sending
Set the following environment variables to enable nodemailer SMTP sending:

- `SMTP_HOST` (required to attempt email)
- `SMTP_PORT` (default 587)
- `SMTP_USER` and `SMTP_PASS` (if your SMTP requires auth)
- `FROM_EMAIL` and `TO_EMAIL` (optional override)

On Windows (PowerShell):

```powershell
$env:SMTP_HOST='smtp.example.com'
$env:SMTP_PORT='587'
$env:SMTP_USER='user@example.com'
$env:SMTP_PASS='hunter2'
npm start
```

If SMTP is not set, messages are still appended to `messages.log` in the project root.

## Replace assets
- Replace `assets/photo.svg` with your portrait (recommended: `photo.jpg` or `photo.png`) and keep the filename.
- Replace `assets/resume.pdf` with your CV PDF (keep the filename `resume.pdf`).

## Notes
- The contact form will POST to `/api/contact` when the backend is running; otherwise the client falls back to opening a `mailto:` link.
- I can add a small Git commit, deploy config, or wire a hosted SMTP provider if you want — tell me which next.
