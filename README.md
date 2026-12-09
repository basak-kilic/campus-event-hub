# Campus Event Hub

MIS 457 - Web Based Application Programming

Campus Event Hub is a web-based application designed to help users view, create, and manage campus events. The application uses a PostgreSQL relational database and Prisma ORM to store and manage event data persistently.

## Team Members & Contributions

- **Başak Kılıç:** Project Setup and Database Integration Coordination
- **İrgenur Yıldırım:** Backend API and Prisma Integration
- **İkranur Gültekin:** Frontend Compatibility and Error Handling
- **Tuğçenaz Kanyılmaz:** Postman Collection and Database Persistence Testing
- **Görkem Gökçe:** ER Diagram, README Documentation and Final Delivery Package

## Features

- Semantic HTML5 structure (`Header`, `Nav`, `Main`, `Footer`)
- Accessible registration form with client-side validation and XSS prevention (`textContent`)
- Responsive design using CSS Grid and Flexbox (mobile `375px` to desktop `1280px`)
- Dynamic event cards rendered via Fetch API and DOM manipulation
- Four UI states (`Loading`, `Success`, `Empty`, `Error`) and live search filtering
- RESTful API backed by PostgreSQL and Prisma ORM
- Persistent event storage with a one-to-many (`1:N`) relationship between `User` and `Event`

## Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database & ORM:** PostgreSQL, Prisma ORM
- **Testing & Tools:** Postman, Git & GitHub

## Database Schema & ER Diagram

The database consists of two Prisma models (`User` and `Event`) connected via a **one-to-many (1:N)** relationship:
- One `User` can organize zero or more `Event` records.
- Each `Event` can optionally belong to one `User` via the `organizerId` foreign key.

### User Model

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | `Int` | `@id @default(autoincrement())` | Primary Key |
| `name` | `String` | Required | User full name |
| `email` | `String` | `@unique` | Unique email address |
| `events` | `Event[]` | Relation | Events organized by the user |

### Event Model

| Field | Type | Constraints | Description |
|---|---|---|---|
| `id` | `Int` | `@id @default(autoincrement())` | Primary Key |
| `title` | `String` | Required | Event title |
| `date` | `DateTime` | Required | Event date and time (ISO-8601) |
| `description` | `String?` | Optional | Event description |
| `organizerId` | `Int?` | Foreign Key (`User.id`) | Optional organizer ID |
| `organizer` | `User?` | Relation | Optional organizer reference |

![Campus Event Hub ER Diagram](./er-diagram.png)

## REST API Endpoints

The backend communicates with PostgreSQL through Prisma Client and exposes the following endpoints:

| HTTP Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `GET` | `/api/events` | Retrieve all stored events from PostgreSQL | `200` |
| `GET` | `/api/events/:id` | Retrieve a single event by ID | `200` / `404` |
| `POST` | `/api/events` | Create and persist a new event | `201` / `400` |
| `PUT` | `/api/events/:id` | Update an existing event | `200` / `404` |
| `DELETE` | `/api/events/:id` | Delete an event | `204` / `404` |

### Sample `POST /api/events` Request Body

```json
{
  "title": "MIS Tech Talk 2026",
  "date": "2026-12-20T14:00:00.000Z",
  "description": "Introduction to Enterprise Systems and Cloud Architecture",
  "organizerId": 1
}
```

## Installation and Setup

### Prerequisites

- Node.js (v18 or newer) and npm
- PostgreSQL (v17 or newer)
- Git

### 1. Clone and Update Repository

```bash
git clone <https://github.com/basak-kilic/campus-event-hub.git>
cd campus-event-hub
git pull origin main
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server/` directory and add your local PostgreSQL connection string:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/campus_events"
```

Replace `YOUR_PASSWORD` with your local `postgres` user password. Do not commit `.env` to GitHub.

### 4. Apply Migrations and Seed Database

Ensure the PostgreSQL service is running, then execute inside `server/`:

```bash
npx prisma migrate dev
```

This command creates the `campus_events` database tables, generates the Prisma Client, and populates the initial seed events.

### 5. Start the Backend Server

```bash
node --watch server.js
```

The API will be available at `http://localhost:3000/api/events`.

## Postman Testing

The project includes `campus-event-hub.postman_collection.json` to test API endpoints and verify database persistence:

1. Send a `POST /api/events` request to create a new event.
2. Send a `GET /api/events` request to verify that the event is returned.
3. Restart the backend server (`Ctrl + C` then `node --watch server.js`).
4. Send `GET /api/events` again to confirm that the created event persists in PostgreSQL.

## Project Structure

```text
campus-event-hub/
├── server/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .gitignore
│   └── .env                 # Local only (ignored by Git)
├── app.js
├── index.html
├── form.html
├── style.css
├── data.json
├── er-diagram.png
├── campus-event-hub.postman_collection.json
├── README.md
└── .gitignore

## Security Notes

- Database credentials are stored locally in `server/.env` and excluded from version control via `.gitignore`.
- `node_modules` is excluded from GitHub and final delivery archives; dependencies can be installed via `npm install`.