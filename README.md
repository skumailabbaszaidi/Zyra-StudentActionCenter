# Counselor Student Action Center - Full Stack

This is a comprehensive full-stack solution for the Counselor Student Action Center, built with Node.js, Express, TypeScript, MongoDB, and React (Vite).

## API Documentation (3 Core Endpoints)

### Base URL: `/api/v1`

#### 1. Get All Students
-   **Endpoint**: `GET /students`
-   **Description**: Returns a paginated list of all students for the directory selection.
-   **Query Parameters**: `page`, `limit`, `sortBy` (e.g., `name:asc`).

#### 2. Get Student by ID (Aggregate Dashboard)
-   **Endpoint**: `GET /students/:id`
-   **Description**: Retrieves the full dataset for a student's Action Center.
-   **Response Includes**:
    -   `student`: Profile details.
    -   `tasks`: List of all tasks for the student.
    -   `messages`: List of all communications.
    -   `unreadMessagesCount`: Exact count of unread messages.

#### 3. Update Task Status
-   **Endpoint**: `PATCH /tasks/:taskId/status`
-   **Body**: `{ "status": "completed" }`
-   **Valid Statuses**: `todo`, `in_progress`, `completed`.

---

## Technical Stack
-   **Backend**: Node.js, Express, TypeScript, Mongoose.
    -   **Plugins**: `paginate` (for standard pagination), `toJSON` (schema cleanup).
    -   **Validation**: Request validation using Joi.
-   **Frontend**: React, TypeScript, Vite.
    -   **Design**: Vanilla CSS with Glassmorphism and premium gradients.
    -   **Icons**: Lucide-React.

## Setup Instructions

### Backend
1. `cd backend && yarn install`
2. `yarn seed` (to populate mock data)
3. `yarn dev`

### Frontend
1. `cd frontend && yarn install`
2. `yarn dev`
