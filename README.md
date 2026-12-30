# MERN Bug Tracker

A simple full-stack Bug Tracker application built with the MERN stack (MongoDB, Express, React, Node.js) for an internship assessment. Users can create, view, filter, update, and delete bugs with priority and status tracking.

## Features

- Create new bugs with a title (required, max 100 characters), description, priority (`Low`, `Medium`, `High`), and status (`Open`, `In Progress`, `Closed`)
- View all reported bugs sorted by newest first
- Edit existing bugs directly from the form
- Delete bugs with a confirmation prompt
- Filter bugs by status and priority (and clear active filters)
- Client-side form validation and API error message display
- Loading states while fetching or saving data
- Color-coded badges for priority and status
- Responsive layout for desktop and mobile screens
- Automated API integration tests using Jest and Supertest

## Technologies

- **Frontend:** React 18, Vite, Axios, plain CSS
- **Backend:** Node.js, Express 5, Mongoose 9, CORS, dotenv
- **Database:** MongoDB Atlas
- **Testing:** Jest, Supertest
- **Dev Tools:** Nodemon

## Architecture (Folder Structure)

```text
bug-tracker/
├── client/                         # React (Vite) frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── bugApi.js           # All Axios API requests
│   │   ├── components/
│   │   │   ├── BugForm.jsx         # Add and edit bug form with validation
│   │   │   ├── BugItem.jsx         # Single bug card with badges and actions
│   │   │   ├── BugList.jsx         # List of bug items / empty state
│   │   │   └── FilterBar.jsx       # Status and priority filter dropdowns
│   │   ├── pages/
│   │   │   └── Home.jsx            # Main page managing state and API calls
│   │   ├── App.jsx                 # Root React component
│   │   ├── main.jsx                # React entry point
│   │   └── index.css               # Clean, responsive styles and badges
│   ├── .env                        # Local frontend environment variables
│   ├── .env.example                # Example frontend environment variables
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                         # Express + Mongoose backend
│   ├── controllers/
│   │   └── bugController.js        # CRUD request handlers
│   ├── middleware/
│   │   └── errorHandler.js         # 404 and centralized error handling
│   ├── models/
│   │   └── Bug.js                  # Mongoose Bug schema and validation
│   ├── routes/
│   │   └── bugRoutes.js            # /api/bugs route definitions
│   ├── tests/
│   │   └── bugs.test.js            # Jest + Supertest API tests
│   ├── .env                        # Backend environment variables (not committed)
│   ├── .gitignore
│   ├── app.js                      # Express app setup (exported for tests)
│   ├── package.json
│   └── server.js                   # Connects to MongoDB and starts the server
└── README.md
```

## Setup and Installation

### Prerequisites

- Node.js (v18 or higher recommended) and npm
- A MongoDB Atlas cluster connection string (or local MongoDB instance)

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

Make sure `server/.env` exists with your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

*(Optional)* You can also set `TEST_MONGO_URI` in `server/.env` if you want automated tests to connect to a separate MongoDB cluster or local instance. By default, tests use `MONGO_URI` with a separate `bug_tracker_test` database so your main app data is not affected.

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

Verify `client/.env` contains the backend API URL (already configured for local development, or copy from `client/.env.example`):

```env
VITE_API_URL=http://localhost:5000/api/bugs
```

## How to Run

Open two terminal windows from the project root.

### Start the Backend Server

```bash
cd server
npm run dev
```

For production/standard run without nodemon:

```bash
cd server
npm start
```

The API will run at `http://localhost:5000`.

### Start the Frontend Client

```bash
cd client
npm run dev
```

The React app will run at `http://localhost:5173`.

### Build the Frontend for Production

```bash
cd client
npm run build
```

## API Endpoints

Base URL: `http://localhost:5000/api/bugs`

| Method | Endpoint | Description | Query / Body | Success Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/bugs` | Get all bugs (newest first) | Optional `?status=Open&priority=High` | `200 OK` |
| `GET` | `/api/bugs/:id` | Get a single bug by ID | Path param `id` | `200 OK` |
| `POST` | `/api/bugs` | Create a new bug | JSON: `{ title, description, priority, status }` | `201 Created` |
| `PUT` | `/api/bugs/:id` | Update an existing bug | Path param `id`, JSON body | `200 OK` |
| `DELETE` | `/api/bugs/:id` | Delete a bug by ID | Path param `id` | `200 OK` |

### Bug Fields

- `title` (`String`, required, max 100 characters)
- `description` (`String`, optional, defaults to `""`)
- `priority` (`String`, enum: `"Low"`, `"Medium"`, `"High"`, defaults to `"Medium"`)
- `status` (`String`, enum: `"Open"`, `"In Progress"`, `"Closed"`, defaults to `"Open"`)
- `createdAt` / `updatedAt` (automatically added by Mongoose timestamps)

### Error Responses

Errors return JSON in the format:

```json
{
  "message": "Error description"
}
```

## Testing

Backend API tests are written with **Jest** and **Supertest** in `server/tests/bugs.test.js`. They run against a dedicated `bug_tracker_test` database and drop that test database after finishing, keeping your real data safe.

Run the tests:

```bash
cd server
npm test
```

Test cases covered:
- Creating a bug (`201`)
- Rejecting a bug with a missing title (`400`)
- Rejecting a bug with an invalid priority (`400`)
- Fetching all bugs (`200`)
- Filtering bugs by status (`200`)
- Getting a bug with an invalid MongoDB ID (`400`)
- Getting a bug with an unknown valid ID (`404`)
- Updating an existing bug (`200`)
- Deleting an existing bug (`200`, followed by `404` on fetch)

## Known Limitations

- No user authentication or role-based access control (anyone can view, edit, or delete bugs).
- No pagination or full-text search for large numbers of bugs.
- Delete confirmation uses the browser's built-in `window.confirm` dialog rather than a custom modal.
- Automated tests currently cover the backend API only; no frontend unit/E2E tests yet.
- CORS is currently open to all origins (`cors()`), which should be restricted to the deployed frontend URL in production.
- Tests require a reachable MongoDB database (`MONGO_URI` or `TEST_MONGO_URI`).

## Screenshots

- **Home Page (Bug List & Form):** `<!-- TODO: Add screenshot here, e.g. ![Home Page](./docs/home.png) -->`
- **Add / Edit Bug Form:** `<!-- TODO: Add screenshot here -->`
- **Filtered Bugs View:** `<!-- TODO: Add screenshot here -->`
- **Mobile Responsive View:** `<!-- TODO: Add screenshot here -->`
- **API Test Results (`npm test`):** `<!-- TODO: Add screenshot here -->`

## AI Development Experience / Code0

<!-- TODO: Write your own reflection about your AI development experience and Code0 usage here. -->

## Screenshots

### Home page
![Home page](screenshots/home.png)

### Bug list
![Bug list](screenshots/bug-list.png)

### Validation error
![Validation error](screenshots/validation-error.png)

### Filters
![Filters](screenshots/filter.png)
