# Campus Event Hub

MIS 457 - Web Based Application Programming

### Team Members & Contributions (Week 5)
* Başak Kılıç: Express & CORS Setup
* İrgenur Yıldırım: CRUD Endpoints
* İkranur Gültekin: Frontend API Connection
* Tuğçenaz Kanyılmaz: REST API Design Table
* Görkem Gökçe: Postman Tests & Collection Export

## Features
- Semantic HTML5 structure (Header, Nav, Main, Footer)
- Accessible Registration Form with validation
- Responsive design: 1 column on mobile (375px), 3 columns on desktop (1280px)
- Flexbox navigation and CSS Grid layout
- Lighthouse Accessibility score: 90+
- Dynamic event cards rendered from JavaScript array (DOM manipulation)
- Client-side form validation with descriptive alerts and XSS prevention (textContent)
- Asynchronous data loading from data.json via Fetch API
- Four UI states (Loading, Success, Empty, Error)
- Live search filtering
## Week 5 - REST API Design

| HTTP Method | Endpoint | Description | Status Code |
|-------------|----------|-------------|-------------|
| GET | `/api/events` | List all events | 200 |
| GET | `/api/events/:id` | Get single event by ID | 200 / 404 |
| POST | `/api/events` | Create a new event | 201 / 400 |
| PUT | `/api/events/:id` | Update an existing event | 200 / 404 |
| DELETE | `/api/events/:id` | Delete an event | 204 / 404 |

# Campus Event Hub

MIS 457 - Web Based Application Programming

Campus Event Hub is a web-based application designed to help users view, create, and manage campus events. The application uses a PostgreSQL database and Prisma ORM to store and manage event data.

## Team Members & Contributions (Week 8)

- Başak Kılıç: Project Setup and Database Integration Coordination
- İrgenur Yıldırım: Backend API and Prisma Integration
- İkranur Gültekin: Frontend Compatibility and Error Handling
- Tuğçenaz Kanyılmaz: Postman Collection and Database Persistence Testing
- Görkem Gökçe: ER Diagram, README Documentation and Final Delivery Package

## Features

- Semantic HTML5 structure (Header, Nav, Main, Footer)
- Accessible Registration Form with validation
- Responsive design using CSS Grid and Flexbox
- Dynamic event cards rendered using JavaScript and DOM manipulation
- Client-side form validation
- XSS prevention using textContent
- Asynchronous data loading through Fetch API
- Loading, Success, Empty and Error UI states
- Live search filtering
- RESTful API for event management
- PostgreSQL database integration
- Prisma ORM for database operations
- Persistent event storage
- One-to-many relationship between User and Event models

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- Postman
- Git & GitHub

## Week 8 - Database Integration

In Week 8, the application was integrated with a PostgreSQL relational database using Prisma ORM.

Previously, event data was managed using temporary JavaScript arrays. With the database integration, event information is stored persistently in PostgreSQL.

### Database Models

The project contains two Prisma models:

**User**

| Field | Type | Description |
|---|---|---|
| id | Int | Primary Key |
| name | String | User name |
| email | String | Unique email address |
| events | Event[] | Events organized by the user |

**Event**

| Field | Type | Description |
|---|---|---|
| id | Int | Primary Key |
| title | String | Event title |
| date | DateTime | Event date |
| description | String? | Optional event description |
| organizerId | Int? | Optional Foreign Key referencing User.id |
| organizer | User? | Optional event organizer |

### Database Relationship

The User and Event models have a one-to-many (1:N) relationship.

- A User can organize zero or more Events.
- An Event can have zero or one User as its organizer.
- The `organizerId` field connects the Event model to the User model.

### Entity Relationship Diagram

The following ER diagram illustrates the database structure, primary keys, fields and relationship between the User and Event tables.

![Campus Event Hub ER Diagram](er-diagram.png)

## REST API Endpoints

The backend provides RESTful endpoints for managing campus events.

| HTTP Method | Endpoint | Description | Status Code |
|---|---|---|---|
| GET | `/api/events` | List all events | 200 |
| GET | `/api/events/:id` | Get a single event by ID | 200 / 404 |
| POST | `/api/events` | Create a new event | 201 / 400 |
| PUT | `/api/events/:id` | Update an existing event | 200 / 404 |
| DELETE | `/api/events/:id` | Delete an event | 204 / 404 |

The backend uses Prisma Client to communicate with the PostgreSQL database.

## Installation and Setup

### Requirements

Make sure the following tools are installed:

- Node.js and npm
- PostgreSQL (version 17 or newer)
- Git

### 1. Clone the Repository

Clone the project from GitHub:

```bash
git clone https://github.com/basak-kilic/campus-event-hub.git
```

Navigate to the project directory:

```bash
cd campus-event-hub
```

Get the latest changes:

```bash
git pull origin main
```

### 2. Install Dependencies

Navigate to the server directory:

```bash
cd server
```

Install the required packages:

```bash
npm install
```

### 3. Configure Environment Variables

Create a file named `.env` inside the `server` directory.

Add the following database connection string:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/campus_events"
```

Replace `YOUR_PASSWORD` with your own PostgreSQL password.

**Important:** Each team member must create their own `.env` file using their local PostgreSQL password. The `.env` file is excluded from GitHub for security reasons.

### 4. Create and Migrate the Database

Make sure PostgreSQL is running.

Inside the `server` directory, execute:

```bash
npx prisma migrate dev
```

This command applies the Prisma migrations and creates the required database tables.

If the project has seed configuration, sample event data can also be inserted into the database.

### 5. Generate Prisma Client

Run:

```bash
npx prisma generate
```

This command generates Prisma Client based on the Prisma schema.

### 6. Start the Backend Server

Run the following command inside the `server` directory:

```bash
node --watch server.js
```

The backend server starts in watch mode and automatically restarts when relevant source files change.

### 7. Access the Application

Open the frontend using the project's configured method.

The backend API can be accessed at:

```text
http://localhost:3000/api/events
```

The endpoint returns event data from the PostgreSQL database.

## Database Migrations

Whenever the Prisma schema changes, create and apply a migration using:

```bash
npx prisma migrate dev
```

To regenerate Prisma Client:

```bash
npx prisma generate
```

## Postman Testing

The project includes a Postman collection named:

`campus-event-hub.postman_collection.json`

The collection is used to test the REST API endpoints.

Database persistence can be verified by:

1. Creating a new event using a POST request.
2. Retrieving events using a GET request.
3. Restarting the backend server.
4. Sending another GET request to verify that the created event still exists.

This confirms that event data is stored in PostgreSQL rather than only in temporary server memory.

## Project Structure

```text
campus-event-hub/
│
├── server/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── app.js
├── index.html
├── form.html
├── style.css
├── data.json
├── er-diagram.png
├── campus-event-hub.postman_collection.json
├── README.md
└── .gitignore

```

## Security Notes

- Database credentials are stored in the local `.env` file.
- The `.env` file is excluded from GitHub using `.gitignore`.
- The `node_modules` directory is not uploaded to GitHub.
- Each team member must configure their own local database connection.
- Dependencies can be installed using `npm install`.