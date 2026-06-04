# Counselor Action Center — Frontend

React dashboard for school counselors. Shows a searchable student list and lets you drill into a student's action center to see tasks, messages, and priority flags — with inline task status updates.

## Screenshots

### Student Directory
![Student Directory](../screenshots/student-directory.png)

### Action Center
![Action Center](../screenshots/action-center.png)

## Tech Stack

- React 19 + TypeScript
- Vite
- Zustand (state)
- Axios
- Tailwind CSS 4
- Lucide React (icons)
- Vitest + React Testing Library

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # run tests
npm run build      # production build
```

## Environment Variables

Create a `.env` file:

```
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Falls back to `/api/v1` if not set.

## Project Structure

```
src/
├── components/
│   ├── Avatar.tsx             # Initials avatar (sm/md/lg)
│   ├── Badge.tsx              # Generic bordered label
│   ├── ErrorBanner.tsx        # Dismissible error bar
│   ├── KpiCard.tsx            # Metric card with icon and value
│   ├── LoadingSpinner.tsx     # Full-screen spinner
│   ├── MessageCard.tsx        # Message row with read/unread styling
│   ├── StatusBadge.tsx        # Enrollment status pill
│   ├── StudentCard.tsx        # Student list row with risk indicator
│   └── TaskCard.tsx           # Task row with inline status dropdown
├── pages/
│   ├── ActionCenter.tsx       # Student detail: KPIs, tasks, messages
│   └── StudentDirectory.tsx   # Searchable student list
├── utils/
│   └── date.ts                # relativeTime and dueLabel helpers
├── App.tsx                    # Root component, navigation state
├── store.ts                   # Zustand store — API calls and state
├── types.ts                   # Shared TypeScript interfaces
└── main.tsx                   # Entry point
```

## Design Notes

**No router** — The app has two views, so `App.tsx` just tracks a `selectedId` in state. No need for React Router at this scale.

**State management** — Zustand keeps it simple. One store handles students, action center data, loading state, and errors. Redux would be overkill here.

**Component split** — Pages handle data fetching and layout. UI components are purely presentational. This keeps components independently testable without needing to mock the store.

**Error handling** — The store sets an `error` string on any failed request. Both pages render a dismissible `ErrorBanner` when it's set. The action center also has a fallback empty state if data fails to load entirely.

**Date utils** — `relativeTime` and `dueLabel` live in `utils/date.ts` so they can be reused and tested independently of React.

## Tests

```bash
npm test
```

![Frontend test results](../screenshots/frontend-tests.png)
