# To-Do-III

To-Do-III is a lightweight task-management frontend with a dashboard, editable task list, theme preference, and a Pomodoro timer. Tasks and theme settings are stored in the browser using LocalStorage.

## Features

- Add, edit, complete, and delete tasks
- Persist tasks and the dashboard brain dump across page reloads with LocalStorage
- Track completed tasks
- Expand the task list when it grows
- Toggle and persist dark mode
- 25-minute Pomodoro timer with start and reset controls
- Dashboard landing page

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Browser LocalStorage

## Getting Started

No dependencies or build tools are required.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` for the landing page or `http://localhost:8000/dashboard/index.html` for the dashboard.

## Project Structure

```text
to-Do-list-website/
├── dashboard/
│   ├── addTodoBtn.js
│   ├── index.html
│   ├── pomodoro.js
│   ├── script.js
│   ├── style.css
│   └── update.js
├── src/
│   └── icons and profile image
├── index.html
├── script.js
├── login.js
└── style.css
```

## Data and Privacy

Tasks and the selected theme are saved in LocalStorage on the current browser and device. Invalid saved task records are ignored during restore, and the dashboard reports when the browser refuses a save. Data is not synchronized to a server and will not automatically appear on another device.

The landing page links directly to the dashboard demo. Authentication and user accounts are not implemented; this project should not be used to protect private task data. The old unused script with hard-coded demo credentials has been removed. The dashboard and its assets use relative paths so they can be served from a repository subpath.

## Pomodoro Timer

The timer starts at 25 minutes and uses an end timestamp rather than counting interval callbacks, so background-tab throttling does not make the countdown drift. Repeated clicks on Start do not create additional intervals. Reset stops the current session and restores the full 25 minutes.

## Continuous Integration

GitHub Actions runs `node --check` against every JavaScript file on pull requests and pushes to `main`. This verifies syntax only; browser interactions still need manual testing.
