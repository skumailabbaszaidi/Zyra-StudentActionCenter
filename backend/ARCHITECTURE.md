# Architecture Notes

## Project Structure

```
src/
├── app.ts          # Express setup — middleware stack, routes, error handler
├── index.ts        # Entry point: connects DB, then starts the server
├── controllers/    # HTTP layer — parse input, call services, send response
├── services/       # Business logic — DB queries, validation, error throwing
├── models/         # Mongoose schemas and TypeScript interfaces
│   └── plugins/    # Reusable schema plugins (toJSON, paginate)
├── routes/v1/      # Versioned API routes
├── middlewares/    # requestId, requestLogger, validate, error handler
├── validations/    # Joi request schemas
├── utils/          # ApiError, pick, idGenerator
├── db/             # DB connection and seed script
└── __tests__/      # Integration tests
```

## `app.ts` vs `index.ts`

The Express app lives in `app.ts`; the server startup (DB connect + `listen()`) is in `index.ts`. This lets Supertest import the app directly in tests without binding a port, which avoids port conflicts and keeps test startup fast.

## Centralized error handling

Controllers pass errors to `next(error)` and don't format anything themselves. A single `errorHandler` middleware handles formatting and logging. Every error response ends up with the same shape (`code`, `message`, `requestId`) regardless of where it came from, and adding something like Sentry only requires touching one file.

`ApiError` is a simple `Error` subclass with a `statusCode` field. Throw sites read clearly: `throw new ApiError(httpStatus.NOT_FOUND, 'Task not found')`.

## Request IDs

Every request gets a UUID in `x-request-id`. If the client sends one we reuse it, otherwise we generate one with `crypto.randomUUID()`. The ID shows up in every log line and every error response body, making it easy to trace a specific request end-to-end.

## Request logging

The logger fires on the response `finish` event so it captures the real status code and actual duration — not just the moment the handler started. We use `console.log` rather than Pino or Winston. For this scale, structured stdout is enough and works out of the box with Docker or CloudWatch. Swapping to Pino later is a one-file change.

## Validation

Joi schemas run as middleware before controllers. Bad requests never reach business logic, and validation errors flow through the same `errorHandler` as everything else, so they produce the same error shape.

## Integration tests

Tests run against a real MongoDB instance rather than mocking Mongoose. Mocks tend to hide real issues — things like the `toJSON` plugin transforming `_id` to `id`, schema validation edge cases, or plugin behavior. The downside is tests need a running MongoDB, but for this project the confidence is worth it.

## Performance tradeoffs

| Decision | Benefit | Tradeoff |
|---|---|---|
| Joi validation as middleware | Rejects bad input before hitting the DB | ~1–2ms per request for schema compilation |
| `findOneAndUpdate` with `{ new: true }` | Single round-trip for read + write | Last write wins — no optimistic locking |
| `res.on('finish')` logging | Accurate status code and real duration | Small closure overhead per request |
| `crypto.randomUUID()` for request IDs | No dependency, built into Node 18+ | 36-char UUID; longer than nanoid but universally recognized |
| Console logging over Pino/Winston | No extra dependency | No log levels, rotation, or structured log libraries |
| Real MongoDB in tests | Tests exercise the full stack | Requires a running MongoDB instance |
