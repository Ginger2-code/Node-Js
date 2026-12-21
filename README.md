# Node-Js Contacts Backend API

A simple REST API built with **Node.js**, **Express**, and **MongoDB** for managing user accounts and personal contacts. This is a learning project — the goal is to practice core backend concepts like routing, middleware, authentication, and database integration rather than ship a production-ready app.

## Features

- User registration and login with hashed passwords (bcrypt)
- JWT-based authentication for protected routes
- Full CRUD for contacts (create, read, update, delete)
- Contacts are scoped to the logged-in user (a user can only manage their own contacts)
- Centralized error handling with consistent JSON error responses

## Tech Stack

- **Express** – web framework
- **Mongoose** – MongoDB object modeling
- **bcrypt** – password hashing
- **jsonwebtoken** – JWT auth
- **express-async-handler** – simplified async error handling
- **dotenv** – environment variable management
- **nodemon** – auto-restart during development

## Project Structure

```
.
├── config/
│   └── dbConnection.js       # MongoDB connection setup
├── controllers/
│   ├── contactController.js  # Contact CRUD logic
│   └── userController.js     # Register / login / current user logic
├── middleware/
│   ├── errorHandler.js       # Centralized error handler
│   └── validateTokenHandler.js # JWT verification middleware
├── routes/
│   ├── contactRoutes.js      # /api/contacts routes
│   └── userRoutes.js         # /api/users routes
├── constants.js               # HTTP status code constants
├── server.js                  # App entry point
└── package.json
```

## Getting Started

### Prerequisites

- Node.js installed
- A MongoDB database (local or MongoDB Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Ginger2-code/Node-Js.git
   cd Node-Js
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root with the following variables:
   ```env
   PORT=5000
   CONNECTION_STRING=your_mongodb_connection_string
   ACCESS_TOKEN_SECRET=your_jwt_secret
   ```

4. Start the server:
   ```bash
   npm start
   ```
   Or, for development with auto-restart:
   ```bash
   npm run dev
   ```

The server runs on `http://localhost:5000` by default (or whichever `PORT` you set).

## API Endpoints

### User Routes (`/api/users`)

| Method | Endpoint          | Access  | Description                  |
|--------|-------------------|---------|-------------------------------|
| POST   | `/register`       | Public  | Register a new user           |
| POST   | `/login`          | Public  | Log in and receive a JWT      |
| GET    | `/current`        | Private | Get the currently logged-in user's info |

### Contact Routes (`/api/contacts`)

> All contact routes require a valid JWT, sent as `Authorization: Bearer <token>`.

| Method | Endpoint      | Access  | Description                  |
|--------|---------------|---------|-------------------------------|
| GET    | `/`           | Private | Get all contacts for the logged-in user |
| POST   | `/`           | Private | Create a new contact          |
| GET    | `/:id`        | Private | Get a single contact by ID     |
| PUT    | `/:id`        | Private | Update a contact by ID         |
| DELETE | `/:id`        | Private | Delete a contact by ID         |

## Authentication

After logging in, include the returned access token in the `Authorization` header for any private route:

```
Authorization: Bearer <your_access_token>
```

Tokens are signed with `ACCESS_TOKEN_SECRET` and expire after 15 minutes.

## Status

This is an active learning project. Expect rough edges — it's meant to track progress with Node.js and MongoDB fundamentals, not serve as a finished product.

## License

ISC
