# Event Registration Platform

A full-stack event registration platform built with React, Django, and Django REST Framework. It includes JWT authentication, event discovery, attendee registration, personal registration tracking, event search, pagination, dark mode, Docker support, and sample seed data for local development.

## Tech Stack

- Frontend: React + Vite + React Router
- Backend: Django + Django REST Framework
- Authentication: JWT via `djangorestframework-simplejwt`
- Database: SQLite for local development
- Containerization: Docker + Docker Compose

## Project Structure

```text
Eventreg/
├── backend/
│   ├── config/
│   ├── events/
│   ├── users/
│   ├── Dockerfile
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── docker-compose.yml
```

## Features

- User registration with hashed passwords using Django's authentication system
- JWT login flow with protected API endpoints
- Browse events with search and pagination
- Event details view with authenticated registration
- Duplicate registration prevention
- My Registrations dashboard for logged-in users
- Responsive UI with validation, loading states, and error handling
- Dark mode toggle with persisted theme preference
- Docker setup for local containerized development

## Backend Setup

### 1. Create and activate a virtual environment

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
```

On Windows PowerShell:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Apply migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. Seed sample events

```bash
python manage.py seed_events
```

### 5. Run the backend server

```bash
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/api`.

## Frontend Setup

### 1. Install dependencies

```powershell
cd frontend
npm.cmd install
```

### 2. Configure environment

Copy `.env.example` to `.env` if you want to override the API base URL.

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

### 3. Run the frontend

```powershell
npm.cmd run dev
```

The app will be available at `http://127.0.0.1:5173`.

## Docker Setup

From the repository root:

```bash
docker compose up --build
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:8000`

After the containers start for the first time, seed events from another terminal:

```bash
docker compose exec backend python manage.py seed_events
```

## API Documentation

### Authentication

#### `POST /api/register`

Register a new user.

Request body:

```json
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

Response:

```json
{
  "message": "User registered successfully.",
  "user": {
    "id": 1,
    "username": "johndoe",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2026-06-15T10:00:00Z"
  }
}
```

#### `POST /api/login`

Authenticate and receive JWT tokens.

Request body:

```json
{
  "username": "johndoe",
  "password": "securepass123"
}
```

Response:

```json
{
  "refresh": "refresh_token",
  "access": "access_token",
  "user": {
    "id": 1,
    "username": "johndoe",
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2026-06-15T10:00:00Z"
  }
}
```

### Events

#### `GET /api/events`

List all events with pagination.

Optional query params:

- `search`: filter by title, description, or location
- `page`: page number

Example:

```http
GET /api/events?search=react&page=1
```

Response:

```json
{
  "count": 7,
  "next": "http://127.0.0.1:8000/api/events?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "React Summit Workshop",
      "description": "A full-day workshop covering modern React patterns and frontend architecture.",
      "date": "2026-06-22T10:00:00Z",
      "location": "Bengaluru Tech Park",
      "created_at": "2026-06-15T09:30:00Z",
      "registrations_count": 0,
      "is_registered": false
    }
  ]
}
```

#### `GET /api/events/:id`

Return one event by ID.

#### `POST /api/events/:id/register`

Protected endpoint. Register the authenticated user for the selected event.

Headers:

```http
Authorization: Bearer <access_token>
```

Success response:

```json
{
  "message": "Event registration successful.",
  "registration": {
    "id": 1,
    "event": {
      "id": 1,
      "title": "React Summit Workshop",
      "description": "A full-day workshop covering modern React patterns and frontend architecture.",
      "date": "2026-06-22T10:00:00Z",
      "location": "Bengaluru Tech Park",
      "created_at": "2026-06-15T09:30:00Z",
      "registrations_count": 1,
      "is_registered": true
    },
    "registered_at": "2026-06-15T10:30:00Z"
  }
}
```

#### `GET /api/my-registrations`

Protected endpoint. Returns paginated registrations for the authenticated user.

## Django Models

### User

- `id`
- `username`
- `name`
- `email`
- `password`
- `created_at`

### Event

- `id`
- `title`
- `description`
- `date`
- `location`
- `created_at`

### Registration

- `id`
- `user_id`
- `event_id`
- `registered_at`
- unique constraint on `user_id + event_id`

## Useful Commands

### Run backend tests

```bash
cd backend
python manage.py test
```

### Create an admin user

```bash
cd backend
python manage.py createsuperuser
```

## Notes

- SQLite is configured by default for development.
- For PostgreSQL or MySQL, update `DATABASES` in `backend/config/settings.py`.
- The frontend stores JWT tokens in `localStorage` for simplicity in local development.
