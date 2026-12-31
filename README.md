# Campus Event Hub

Full-stack Single Page Application (SPA) for listing, viewing, creating, updating, and deleting campus events, with JWT-based authentication, ownership authorization, automated backend tests, KVKK disclosure, and a TypeScript API layer. Developed for the **MIS 457 (Web-Based Application Programming)** course.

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
JWT_SECRET="
