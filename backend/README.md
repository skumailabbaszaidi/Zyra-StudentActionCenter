# Counselor Action Center — Backend

Express + TypeScript + MongoDB API. Serves student data, tasks, and messages for the counselor dashboard.

## Setup

```bash
npm install
cp .env.example .env
# fill in MONGODB_URI and PORT
npm run seed
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled output |
| `npm run seed` | Populate the database with sample data |
| `npm test` | Run integration tests |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Server port |
| `MONGODB_URI` | `mongodb://localhost:27017/counselor_action_center` | MongoDB connection string |

## API

See [API.md](./API.md) for the full endpoint reference.

## Request Logging

Every request is logged with a timestamp, method, path, status code, duration, and a unique request ID that can be used to trace the request across logs and error responses.

![Backend request logs](../screenshots/backend-logs.png)

## Tests

```bash
npm test
```

Tests run against a real MongoDB instance. Make sure MongoDB is running first — the test suite uses a separate `counselor_action_center_test` database and cleans up after itself.

![Backend test results](../screenshots/backend-tests.png)
