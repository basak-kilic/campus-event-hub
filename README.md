# Campus Event Hub

Full-stack Single Page Application (SPA) for listing, viewing, creating, updating, and deleting campus events, with JWT-based authentication, ownership authorization, automated backend tests, KVKK disclosure, and a TypeScript API layer. Developed for the **MIS 457 (Web-Based Application Programming)** course.

**GitHub Repository:** https://github.com/basak-kilic/campus-event-hub.git

## Tech Stack

- **Database:** PostgreSQL 17 (`campus_events` for development, `events_test` for testing)
- **ORM:** Prisma 6 (`6.19.3`)
- **Backend:** Node.js, Express 5, `bcryptjs`, `jsonwebtoken`, custom validation module (`server/validate.js`)
- **Testing:** Vitest 5, Supertest, `dotenv-cli`
- **Frontend:** React, Vite 8, React Router, TypeScript (`events-web/src/services/api.ts`)
- **API Layer:** Shared TypeScript service module (`events-web/src/services/api.ts`)

## Project Structure

```text
campus-event-hub/
├── server/                 # Express + Prisma + PostgreSQL API & Tests
│   ├── prisma/
│   │   ├── migrations/
│   │   │   ├── 20261208131130_init/
│   │   │   ├── 20261216095339_add_event_details/
│   │   │   └── 20261230181757_add_password/
│   │   ├── schema.prisma   # User (with passwordHash) & Event models
│   │   └── seed.js
│   ├── tests/
│   │   ├── events.test.js  # 5 API integration tests
│   │   └── validate.test.js# 3 input validation tests
│   ├── app.js              # Express app, auth middleware, validation & routes
│   ├── server.js           # Server entry point (listens on port 3000)
│   ├── validate.js         # Custom request validation module
│   ├── vitest.config.mjs   # Vitest configuration (non-parallel test DB runs)
│   ├── .env                # Local DB & JWT credentials (excluded from Git & zip)
│   └── .env.test           # Test DB & JWT credentials (excluded from Git & zip)
├── events-web/             # React (Vite + React Router) SPA
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   ├── EventList.jsx
│   │   │   ├── EventDetail.jsx
│   │   │   ├── EventForm.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── KvkkPage.jsx
│   │   ├── services/
│   │   │   └── api.ts      # Typed API service (converted from api.js)
│   │   ├── App.css
│   │   ├── App.jsx         # Routes, protected route redirects & layout
│   │   ├── auth.jsx        # AuthContext / JWT session management
│   │   ├── index.css
│   │   └── main.jsx
│   ├── tsconfig.json
│   └── .env                # VITE_API_URL (excluded from Git & zip)
├── er-diagram.png          # Updated PostgreSQL / Prisma ER diagram
└── README.md
```

## Setup Instructions

### 1. Clone / Pull the Latest Code

```bash
git pull origin main
```

### 2. Backend & Database (`server`)

Create `server/.env` with your local PostgreSQL connection string and JWT secret (do **not** commit `.env`):

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/campus_events?schema=public"
JWT_SECRET="your_dev_jwt_secret"
```

Install dependencies, generate Prisma Client, apply migrations, seed sample data, and start the API server:

```bash
cd server
npm install
npx prisma generate
npx prisma migrate dev
node prisma/seed.js
node server.js
```

*(Use `node --watch server.js` for automatic restarts on file changes.)* Backend API runs on `http://localhost:3000/api`.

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

> All event API requests (`getEvents`, `getEvent`, `createEvent`, `updateEvent`, `deleteEvent`) go through `events-web/src/services/api.ts` (converted from `api.js` for Week 10), which defines TypeScript interfaces/types including `User`, `Event`, `EventInput`, `LoginResponse`, `RegisterResponse`, `ApiError`, and `EventId`.

To verify the production frontend build:

```bash
cd events-web
npm run build
```

> **Submission Hygiene:** `node_modules`, `.env`, and `.env.test` files are excluded from Git tracking and from the final LMS `.zip` package.

## Authentication, Authorization & KVKK (Week 9)

- **Registration & Login:** Users register via `POST /api/auth/register` (`name`, `email`, `password` with at least 8 characters) and sign in via `POST /api/auth/login`. Passwords are stored as `bcryptjs` hashes in `User.passwordHash`.
- **JWT Session Persistence:** After login, the returned JWT and user object are saved in browser `localStorage` under `token` and `user`. Sessions persist across page refreshes (`F5`), and clicking **Çıkış Yap** clears the stored session.
- **Authorized Requests:** Subsequent API requests automatically send the `Authorization: Bearer <token>` header.
- **Ownership & Protected Routes:** The backend `requireAuth` middleware enforces `401` (unauthenticated) and `403` (not the event owner) checks. On the frontend, `App.jsx` redirects unauthenticated users accessing protected event management routes (`/events/new`, `/events/:id/edit`) to `/login` and toggles navigation controls based on login state.
- **KVKK Aydınlatma Metni:** Accessible at `/kvkk` via both the navigation bar (`KVKK`) and the footer (`KVKK Aydınlatma Metni`). Explains processed personal data (name, email, `bcryptjs` password hash, event records) and purposes, JWT-based storage and security, Article 11 rights under Law No. 6698, and the contact address (`kvkk@campuseventhub.local`).

## Automated Testing (`events_test` & Vitest — Week 10)

The Express app definition (`server/app.js`) is separated from server startup (`server/server.js`) so Supertest can test routes directly against an isolated PostgreSQL database.

1. Create an empty PostgreSQL database named **`events_test`**.
2. Create `server/.env.test` (not tracked by Git):

   ```env
   DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/events_test?schema=public"
   JWT_SECRET="your_test_jwt_secret"
   ```

3. Note: `prisma migrate deploy` reads `server/.env.test`, while `server/vitest.config.mjs` currently defines default test values (`DATABASE_URL: "postgresql://postgres:dev@localhost:5432/events_test"` and `JWT_SECRET: "test-secret"`). If your local PostgreSQL password differs from `dev`, update it locally before running tests (do not commit personal passwords).
4. Inside the **`server/`** directory, apply migrations to `events_test` and run the test suite:

   ```bash
   cd server
   npx dotenv -e .env.test -- prisma migrate deploy
   npm test
   ```

   *(Use `npx vitest run` for a single non-watch run.)*

   **Verified Result:** `2 passed (2)` test files (`tests/events.test.js` — 5 tests, `tests/validate.test.js` — 3 tests), **`8 passed (8)`** tests.

## Frontend Routes

| Route | Component | Access | Description |
| --- | --- | --- | --- |
| `/` | `EventList.jsx` | Public / Auth UI | Lists all events with title search, category filter, detail links, and delete action |
| `/login` | `LoginPage.jsx` | Public | Register (`Kayıt Ol`) and Login (`Giriş Yap`) forms |
| `/kvkk` | `KvkkPage.jsx` | Public | KVKK Aydınlatma Metni (Law No. 6698 disclosure & rights) |
| `/events/new` | `EventForm.jsx` | Protected | Form for creating a new event (redirects to `/login` if unauthenticated) |
| `/events/:id` | `EventDetail.jsx` | Public / Auth UI | Shows all event fields (`title`, `category`, `date`, `time`, `location`, `organizer`, `capacity`, `registered`, `description`), edit link, and confirmed delete |
| `/events/:id/edit` | `EventForm.jsx` | Protected | Form prefilled for editing an existing event (redirects to `/login` if unauthenticated) |

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user (`name`, `email`, `password` 8+ chars) |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT token |
| `GET` | `/api/events` | Public | Get all events |
| `GET` | `/api/events/:id` | Public | Get a single event (`400` invalid ID, `404` not found) |
| `POST` | `/api/events` | Bearer JWT | Create a new event (validated via `server/validate.js`) |
| `PUT` | `/api/events/:id` | Bearer JWT + Owner | Update an existing event (`403` if not owner) |
| `DELETE` | `/api/events/:id` | Bearer JWT + Owner | Delete an event (`403` if not owner) |

## ER Diagram

![Campus Event Hub ER Diagram](./er-diagram.png)

## End-to-End QA Summary

Verified locally on `http://localhost:5173` (frontend) and `http://localhost:3000` (backend) with PostgreSQL 17:

- **CRUD Foundation:** Event listing, title search, category filter, 9-field detail view, create/edit/delete flows, and PostgreSQL persistence across `F5`
- **Week 9 Auth & Protected Routes:** Unauthenticated access to protected routes redirects to `/login`; `/kvkk` opens from Navbar and footer; registration/login stores `token` and `user` in `localStorage`; session persists after `F5`; Logout clears stored session
- **Authorized Requests & Ownership:** DevTools Network tab confirms `Authorization: Bearer <token>` headers and CORS configuration (`api.ts`); attempting to delete another user's event returns `403` (`Not your event`)
- **Week 10 Validation, Tests & TypeScript:** `events_test` migrations applied cleanly; `npx vitest run` passed **8/8** tests across 2 files; `events-web` `npm run build` succeeded cleanly via Vite (`api.ts` loaded with `200 OK`)
- **Known UI Note:** When a `403 Not your event` error occurs on delete, the error message currently replaces the event card list until the page is refreshed (`F5`). No events are removed from PostgreSQL.

## Team Members & Contributions

| Step | Team Member | Foundation + Week 9 & Week 10 Contributions |
| --- | --- | --- |
| 1 | Başak Kılıç | PostgreSQL 17 + Prisma 6 CRUD API; Week 9 auth endpoints (`bcryptjs`, `jsonwebtoken`), `passwordHash` schema migration, `requireAuth` and `401`/`403` ownership checks; Week 10 `server/validate.js`, `app.js`/`server.js` split, `events_test` setup, and 8 Vitest + Supertest tests |
| 2 | İrgenur Yıldırım | `EventList.jsx` listing/filtering/delete UI; Week 9 frontend auth (`auth.jsx` / `AuthContext`, `LoginPage.jsx`), `localStorage` JWT persistence, `Authorization: Bearer <token>` header integration, and Logout flow |
| 3 | İkranur Gültekin | `EventDetail.jsx` detail & delete flow; Week 9 protected routes in `App.jsx` (`/login` redirect), auth-aware UI button visibility, and KVKK Aydınlatma Metni (`KvkkPage.jsx`, `/kvkk`, Navbar & footer links) |
| 4 | Tuğçenaz Kanyılmaz | `EventForm.jsx`, routing & Navbar; Week 10 TypeScript migration (`events-web/src/services/api.js` → `api.ts`), `User`/`Event`/`EventInput`/`LoginResponse`/`RegisterResponse`/`ApiError`/`EventId` types, and `npm run build` verification |
| 5 | Görkem Gökçe | End-to-end integration & QA verification (CRUD, auth/JWT headers, `403`, KVKK, `events_test` Vitest run, Vite build), updated `er-diagram.png`, Week 9 & Week 10 `README.md` documentation, Git secret/dependency hygiene check, and final LMS `.zip` package |