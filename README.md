# To-Do-III

To-Do-III is a lightweight task-management frontend with a dashboard, editable task list, theme preference, a persistent brain dump, and a Pomodoro timer. Tasks and personal settings are stored in the browser.

## Features

- Add, edit, complete, and delete tasks
- Persist tasks across page reloads with LocalStorage
- Restore legacy string tasks and ignore invalid saved records
- Track total, completed, and remaining tasks
- Expand the task list when it grows
- Toggle and persist dark mode
- Persist the dashboard brain dump
- 25-minute Pomodoro timer using an end timestamp to reduce drift
- Prevent duplicate timer intervals

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript ES modules
- Browser LocalStorage
- Node.js built-in test runner

## Getting Started

Requirements: Node.js 22 or later.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` for the landing page or `http://localhost:8000/dashboard/index.html` for the dashboard.

## Tests

Run the pure task utility tests:

```bash
node --test
```

The tests cover legacy task migration, invalid LocalStorage records, task creation, and completion summaries. They do not require browser storage or a running server.

## Project Structure

```text
to-Do-list-website/
├── dashboard/
│   ├── addTodoBtn.js
│   ├── index.html
│   ├── pomodoro.js
│   ├── script.js
│   ├── style.css
│   └── task-utils.mjs
├── tests/
│   └── task-utils.test.mjs
├── src/
│   └── icons and profile image
├── index.html
├── package.json
└── style.css
```

## Data and Privacy

Tasks, the brain dump, and the selected theme are saved in LocalStorage on the current browser and device. Invalid saved task records are ignored during restore, and the dashboard reports when the browser refuses a save. Data is not synchronized to a server and will not automatically appear on another device.

Authentication and user accounts are not implemented; this project should not be used to protect private task data. The old unused script with hard-coded demo credentials has been removed. The dashboard and its assets use relative paths so they can be served from a repository subpath.

## Continuous Integration

GitHub Actions runs JavaScript module syntax checks and the task utility test suite on pull requests and pushes to `main`. Browser persistence, timer interactions, and visual behavior still need browser testing.
