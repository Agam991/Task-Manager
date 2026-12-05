# Task Manager

A small task manager built with Express and MongoDB. It includes a simple browser interface and an API for creating, viewing, updating, and deleting tasks.

## Run locally

Install the dependencies with `npm install`, then add a `.env` file in the project folder:

```env
MONGO_URL=your_mongodb_connection_string
PORT=5000
```

Start the app with `npm start` and open [http://localhost:5000](http://localhost:5000). If `PORT` is omitted, the app uses port 5000.

## API

The task endpoints are under `/api/v1/tasks`:

- `GET /api/v1/tasks` — list tasks
- `POST /api/v1/tasks` — create a task with a `name`
- `GET /api/v1/tasks/:id` — get one task
- `PATCH /api/v1/tasks/:id` — update a task
- `DELETE /api/v1/tasks/:id` — delete a task
