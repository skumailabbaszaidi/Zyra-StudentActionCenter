# Counselor Action Center

Full-stack counselor dashboard. Lets a counselor view students, see each student's tasks and messages at a glance, track urgency, and update task statuses inline.

Built with React + TypeScript (frontend) and Node.js + Express + MongoDB (backend).

---

## Prerequisites

- Node.js >= 18
- MongoDB running locally (or a remote URI)

---

## Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/counselor_action_center
```

Seed the database with sample students, tasks, and messages:

```bash
npm run seed
```

Start the dev server:

```bash
npm run dev
# running on http://localhost:5000
```

---

## Frontend

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:

```
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Start the dev server:

```bash
npm run dev
# running on http://localhost:5173
```

---

## Running Tests

**Backend** (requires MongoDB to be running):

```bash
cd backend
npm test
```

**Frontend:**

```bash
cd frontend
npm test
```

---

## API

See [backend/API.md](./backend/API.md) for the full endpoint reference.

## Architecture

See [backend/ARCHITECTURE.md](./backend/ARCHITECTURE.md) for backend design decisions and tradeoffs.

For frontend architecture and component breakdown, see [frontend/README.md](./frontend/README.md).
