# EventsHub AI

A full-stack platform for discovering hackathons, tracking event progress, managing teams, and getting personalized event recommendations.

## Project Structure

```
Eventshub/
├── backend/          # Node.js + Express + MongoDB API
├── frontend/         # Next.js React application
└── docker-compose.yml
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) (optional — for persistent MongoDB)
- npm

## Quick Start

### 1. Start MongoDB (optional)

From the project root:

```powershell
docker-compose up -d
```

MongoDB will be available at `mongodb://localhost:27017/eventshub`.

**No Docker?** The backend automatically falls back to an **in-memory MongoDB** (`mongodb-memory-server`) when local MongoDB is unavailable. Run `npm run dev` in `backend/` and events are auto-seeded on first start — no separate seed step required for local dev.

### 2. Backend Setup

```powershell
cd backend
copy .env.example .env
npm install
npm run seed
npm run dev
```

The API runs at **http://localhost:5000**.

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with nodemon |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run production build |
| `npm run seed` | Seed database with hackathon events |

### 3. Frontend Setup

```powershell
cd frontend
copy .env.example .env.local
npm install
npm run dev
```

The frontend runs at **http://localhost:3000**.

Configure Firebase Authentication in `frontend/.env.local` (and in Vercel Project Environment Variables for production):

1. Create a Firebase project & Web App in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Email/Password** and **Google** under **Authentication → Sign-in method**.
3. Add your deployed domain (e.g., `eventshub-pi.vercel.app`) under **Authentication → Settings → Authorized domains**.
4. Copy the Firebase config values into `NEXT_PUBLIC_FIREBASE_*` in `frontend/.env.local` / Vercel.

Optional: set `NEXT_PUBLIC_API_URL` in `frontend/.env.local` if you also host the Express backend (otherwise the frontend falls back to local browser storage + sample catalog).

## Demo Account

Use these credentials to explore the app with pre-seeded tracked events and notifications:

| Email | Password |
|-------|----------|
| `demo@eventshub.ai` | `demo123` |

The demo user has 3 tracked hackathons at different progress stages, plus sample notifications. New registrations also receive 1–2 sample tracked events automatically.

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/eventshub` |
| `JWT_SECRET` | Secret for JWT signing | (required) |
| `PORT` | API server port | `5000` |

## API Overview

Base URL: `http://localhost:5000/api`

### Authentication (`/api/auth`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register new user |
| POST | `/login` | No | Login and get JWT |
| GET | `/me` | Yes | Get current user profile |

### Events (`/api/events`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | No | List events (filter: `platform`, `type`, `domain`, `search`) |
| GET | `/:id` | No | Get event by ID (includes `participantsCount`) |
| GET | `/:id/participants-count` | No | Get participant count for an event |
| POST | `/` | Yes | Create event |
| PUT | `/:id` | Yes | Update event |
| DELETE | `/:id` | Yes | Delete event |

### User Events (`/api/user-events`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Yes | List tracked events with progress |
| POST | `/track` | Yes | Start tracking an event |
| GET | `/:id` | Yes | Get tracked event details |
| PATCH | `/:id/stage` | Yes | Update progress stage |
| DELETE | `/:id` | Yes | Stop tracking event |

### Dashboard (`/api/dashboard`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/summary` | Yes | Stats, deadlines, and unread counts for authenticated user |

### Teams (`/api/teams`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Yes | List teams (filter: `eventId`) |
| POST | `/` | Yes | Create team |
| GET | `/:id` | Yes | Get team details |
| POST | `/:id/members` | Yes | Add team member |
| POST | `/:id/tasks` | Yes | Add task |
| PATCH | `/:id/tasks/:taskId` | Yes | Update task status |

### Notifications (`/api/notifications`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Yes | List notifications |
| POST | `/` | Yes | Create notification |
| PATCH | `/read-all` | Yes | Mark all as read |
| PATCH | `/:id/read` | Yes | Mark one as read |
| DELETE | `/:id` | Yes | Delete notification |

### Recommendations (`/api/recommendations`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Yes | Get personalized event recommendations |
| PUT | `/profile` | Yes | Update skills/interests for matching |

### Integrations (`/api/integrations`) — Stubs

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/status` | Yes | Integration connection status |
| POST | `/gmail/connect` | Yes | Gmail OAuth stub |
| POST | `/gmail/sync` | Yes | Gmail sync stub |
| POST | `/calendar/connect` | Yes | Calendar OAuth stub |
| POST | `/calendar/sync` | Yes | Calendar sync stub |
| POST | `/discord/connect` | Yes | Discord OAuth stub |
| POST | `/discord/webhook` | Yes | Discord webhook stub |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health status |

## Authentication

Protected routes require a Bearer token in the `Authorization` header:

```
Authorization: Bearer <your-jwt-token>
```

Obtain a token via `POST /api/auth/login` or `POST /api/auth/register`.

## License

MIT
