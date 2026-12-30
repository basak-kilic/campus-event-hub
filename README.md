# Campus Event Hub

Full-stack Single Page Application (SPA) for listing, viewing, creating, updating, and deleting campus events. Developed for the **MIS 457 (Web-Based Application Programming)** course.

## Tech Stack

- **Database:** PostgreSQL 17
- **ORM:** Prisma 6 (Prisma ORM)
- **Backend:** Node.js, Express
- **Frontend:** React, Vite, React Router
- **API Layer:** Shared service module (`events-web/src/services/api.js`)

## Project Structure

```text
campus-event-hub/
├── server/                 # Express + Prisma + PostgreSQL CRUD API
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── server.js
│   └── .env                # Local DB credentials (not tracked by Git)
├── events-web/             # React (Vite + React Router) SPA
│   ├── src/
│   │   ├── pages/
│   │   │   ├── EventList.jsx
│   │   │   ├── EventDetail.jsx
│   │   │   └── EventForm.jsx
│   │   ├── services/
│   │   │   └── api.js      # getEvents, getEvent, createEvent, updateEvent, deleteEvent
│   │   └── App.jsx
│   └── .env                # VITE_API_URL (not tracked by Git)
├── er-diagram.png          # Updated PostgreSQL / Prisma ER diagram
└── README.md
```

## Setup Instructions

### 1. Clone / Pull the Latest Code

```bash
git pull origin main
```

### 2. Backend & Database (`server`)

Ensure `server/.env` contains your local PostgreSQL connection string:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
```

Install dependencies, run migrations, seed sample data, and start the API server:

```bash
cd server
npm install
npx prisma migrate dev
node prisma/seed.js
node --watch server.js
```

Backend API runs on `http://localhost:3000/api`.

### 3. Frontend React SPA (`events-web`)

Open a new terminal, install dependencies, and create `events-web/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the React development server:

```bash
cd events-web
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

> All API requests use the shared functions (`getEvents`, `getEvent`, `createEvent`, `updateEvent`, `deleteEvent`) in `events-web/src/services/api.js`.

## Frontend Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `EventList.jsx` | Lists all events with title search, category filter, instant delete, and new-event link |
| `/events/new` | `EventForm.jsx` | Form for creating a new event |
| `/events/:id` | `EventDetail.jsx` | Shows all event fields (`title`, `category`, `date`, `time`, `location`, `organizer`, `capacity`, `registered`, `description`), edit link, and confirmed delete |
| `/events/:id/edit` | `EventForm.jsx` | Form prefilled for editing an existing event |

## API Endpoints

| Method | Endpoint | Function in `api.js` | Description |
| --- | --- | --- | --- |
| `GET` | `/api/events` | `getEvents()` | Get all events |
| `GET` | `/api/events/:id` | `getEvent(id)` | Get a single event |
| `POST` | `/api/events` | `createEvent(data)` | Create a new event |
| `PUT` | `/api/events/:id` | `updateEvent(id, data)` | Update an existing event |
| `DELETE` | `/api/events/:id` | `deleteEvent(id)` | Delete an event |

## ER Diagram

![Campus Event Hub ER Diagram](./er-diagram.png)

## End-to-End QA Summary

Verified locally on `http://localhost:5173` with PostgreSQL 17 backend running:

- Event listing, title search, and category filtering
- Single event detail display (all 9 fields)
- Creating, editing, and deleting events via React SPA
- Data persistence across browser refresh (`F5`) from PostgreSQL
- Centralized API calls via `events-web/src/services/api.js`

## Team Members & Contributions

| Step | Team Member | Role & Contributions |
| --- | --- | --- |
| 1 | Başak Kılıç | PostgreSQL 17 + Prisma 6 full CRUD backend integration, `events-web` React (Vite + React Router) setup, and `src/services/api.js` |
| 2 | İrgenur Yıldırım | `EventList.jsx` — listing events with loading/error/empty states, title search, category filter, detail links, instant delete, and `/events/new` button |
| 3 | İkranur Gültekin | `EventDetail.jsx` — single event detail page showing all 9 fields, home/edit links, confirmed delete, and navigation to `/` |
| 4 | Tuğçenaz Kanyılmaz | `EventForm.jsx` & `App.jsx` — create/edit form using `useParams`, React Router configuration for all 4 routes, and shared Navbar |
| 5 | Görkem Gökçe | End-to-end React SPA QA testing, updated `er-diagram.png`, `README.md` documentation, `.env`/`node_modules` Git check, and final `.zip` package |
