# DCode — Frontend Template

## Project Structure

```
dcode/
├── pages/
│   ├── _app.js              ← Root wrapper (Navbar lives here)
│   ├── index.js             ← Home / Landing page        → /
│   ├── login.js             ← Login page                 → /login
│   ├── register.js          ← Registration page          → /register
│   ├── groups.js            ← Groups dashboard           → /groups
│   ├── analytics.js         ← Faculty analytics          → /analytics
│   ├── contests/
│   │   └── [id].js          ← Live contest room          → /contests/5
│   └── tasks/
│       └── [id].js          ← Lab task + submission      → /tasks/7
│
├── components/
│   └── Navbar.js            ← Reusable top navigation bar
│
├── styles/
│   └── globals.css          ← Global styles, CSS variables, utilities
│
└── package.json
```

## Color Palette

| Variable         | Hex       | Used For                    |
|------------------|-----------|-----------------------------|
| `--navy`         | `#355872` | Navbar, primary buttons     |
| `--sky`          | `#7AAACE` | Accents, links, badges      |
| `--pale-sky`     | `#9CD5FF` | Highlights, hover states    |
| `--bg`           | `#F7F8F0` | Page background             |

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## Pages Built

| Page              | URL              | Who Can See      |
|-------------------|------------------|------------------|
| Home/Landing      | `/`              | Everyone (public)|
| Login             | `/login`         | Guest only       |
| Register          | `/register`      | Guest only       |
| Groups Dashboard  | `/groups`        | Logged in        |
| Contest Room      | `/contests/:id`  | Logged in        |
| Lab Task          | `/tasks/:id`     | Logged in        |
| Analytics         | `/analytics`     | Faculty only     |

## Pages Still To Build

- `/groups/create`       — Create new group (faculty)
- `/groups/:id`          — Group detail page
- `/groups/:id/tasks`    — Lab task list
- `/groups/:id/contests` — Contest list
- `/students/:id`        — Student profile (faculty)
- `/submissions`         — My submissions (student)
- `/tasks/new`           — Create lab task (faculty)
- `/contests/new`        — Create contest (faculty)

## Key Concepts Used

- **useState** — remembers values inside a component (form data, loading state)
- **useEffect** — runs code after the page loads (API calls, timers)
- **props** — pass data from parent to child component
- **conditional rendering** — show/hide JSX based on a condition
- **dynamic routes** — `[id].js` matches any `/contests/123`
- **fetch + async/await** — call your Django REST API
- **localStorage** — stores the JWT token in the browser
