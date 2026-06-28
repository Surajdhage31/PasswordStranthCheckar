# Password Strength Checker

A client-side password strength checker web app with real-time feedback.

## Stack

- **Runtime**: Node.js 20
- **Server**: Express (static file server)
- **Frontend**: Vanilla HTML, CSS, JavaScript (no build step)
- **Port**: 5000

## Project Layout

```
/
├── server.js          # Express static file server (port 5000, host 0.0.0.0)
├── package.json
├── public/
│   ├── index.html     # Main UI
│   ├── style.css      # Styles
│   └── app.js         # Password checking logic
└── .gitignore
```

## Features

- Real-time password strength evaluation (6 criteria)
- Visual strength bar with color-coded feedback
- Criteria checklist: length, uppercase, lowercase, numbers, special chars, 12+ chars
- Toggle password visibility
- Generate strong password button (auto-copies to clipboard)

## Running

```bash
node server.js
```

## User Preferences

- (none set yet)
