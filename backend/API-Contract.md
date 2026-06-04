# API Contract

Base URL: `/api/v1`

---

## GET `/students`

Returns a paginated list of students.

**Query parameters** (all optional):

| Param | Type | Description |
|-------|------|-------------|
| `name` | string | Filter by name |
| `enrollmentStatus` | string | Filter by status |
| `sortBy` | string | e.g. `name:asc` |
| `limit` | number | Results per page (default: 10) |
| `page` | number | Page number (default: 1) |

**Response 200:**

```json
{
  "results": [
    {
      "id": "stu_001",
      "name": "Maya Patel",
      "email": "maya.patel@school.edu",
      "grade": 11,
      "gpa": 3.2,
      "enrollmentStatus": "at_risk"
    }
  ],
  "page": 1,
  "limit": 10,
  "totalPages": 1,
  "totalResults": 3
}
```

---

## GET `/students/:id/action-center`

Returns a student's full profile along with their tasks and messages.

**Response 200:**

```json
{
  "student": { "id": "stu_001", "name": "Maya Patel", "..." : "..." },
  "tasks": [
    {
      "id": "tsk_001",
      "studentId": "stu_001",
      "title": "Submit FAFSA application",
      "status": "todo",
      "priority": "urgent",
      "dueDate": "2026-06-05T00:00:00.000Z"
    }
  ],
  "messages": [
    {
      "id": "msg_001",
      "from": "Mrs. Thompson (Math)",
      "subject": "Maya missing assignments",
      "preview": "Maya has not submitted the last three homework sets...",
      "read": false,
      "receivedAt": "2026-05-30T08:30:00.000Z"
    }
  ],
  "unreadMessagesCount": 2
}
```

**Response 404:**

```json
{
  "code": 404,
  "message": "Student not found",
  "requestId": "a82466d5-607d-492e-8f31-a1a2391b6016"
}
```

---

## PATCH `/tasks/:taskId/status`

Updates the status of a task.

**Request body:**

```json
{ "status": "in_progress" }
```

`status` must be one of: `todo`, `in_progress`, `completed`

**Response 200:** Returns the updated task object.

**Response 400** (missing or invalid status):

```json
{
  "code": 400,
  "message": "\"status\" must be one of [todo, in_progress, completed]",
  "requestId": "d5e106ae-cbb8-4105-880c-7a0496e123ba"
}
```

**Response 404** (task not found):

```json
{
  "code": 404,
  "message": "Task not found",
  "requestId": "a82466d5-607d-492e-8f31-a1a2391b6016"
}
```

---

## Error format

All errors return the same shape:

```json
{
  "code": 400,
  "message": "Human-readable description",
  "requestId": "uuid"
}
```

The `requestId` is also echoed in the `x-request-id` response header, so you can correlate frontend logs with backend logs.
