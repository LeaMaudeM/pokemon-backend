# Pokémon Backend

*The backend of a small Pokémon full-stack app. Frontend: [pokemon-frontend](https://github.com/LeaMaudeM/pokemon-frontend)*

## Project Description

This is a REST API for a personal Pokémon collection. It lets a frontend (or any client) save Pokémon to a database and get them back, so the collection is kept between visits and can be shared across devices.

Each Pokémon has a **name**, a **type** and an **image URL**.

With this API you can:

- **Add** a Pokémon: `POST /pokemon/add`
- **Get one** Pokémon by name: `GET /pokemon/single/:name`
- **Get all** the Pokémon: `GET /pokemon/all`
- **Update** a Pokémon: `PUT /pokemon`

Bad input (an empty name, a name with numbers or symbols, or a type that isn't a real Pokémon type) is rejected with a clear error message (400) instead of being saved, and database problems return a separate error (500).

## Context

This was a solo project for my web programming course at John Abbott College (April–May 2026). I built it step by step through a series of course exercises, together with its [frontend](https://github.com/LeaMaudeM/pokemon-frontend), to make a complete full-stack app.

## Purpose

The goal was to learn how a real backend is put together:

- An **Express** server, organized with **controllers** (routes) and a **model** (database access)
- Storing data in **MongoDB**
- **Validating** input before it reaches the database
- **Handling errors** with custom error types (`InvalidInputError`, `DatabaseError`)
- **Logging** every request
- **Testing** the model against a real database

## How it's built

- **Node.js + TypeScript**, with **Express 5**
- **MongoDB** (online database) through the official MongoDB driver
- **validator** for checking input (for example, that a name only contains letters)
- **Pino** for logging requests and errors to a log file
- **CORS** enabled so a frontend running on another port can call the API
- **cookie-parser**, with a small cookie example on the home route
- **Jest** tests with **mongodb-memory-server**, so the tests run on a temporary in-memory database and never touch the real data

## Running it locally

You'll need Node.js and a MongoDB database (MongoDB Atlas works).

1. Clone the repository and run `npm install`
2. Create a `.env` file at the root with your database connection, split in three parts:
   ```
   URL_PRE=mongodb+srv://<your-user>:
   MONGODB_PWD=<your-password>
   URL_POST=@<your-cluster>.mongodb.net/
   ```
   The `.env` file is ignored by Git, so your password is never committed.
3. Build with `npx tsc`, then start the server with `node dist/server.js`
4. The API runs on `http://localhost:1339`

To run the tests: `npm test`

## Repository structure

- `src/server.ts`: connects to the database and starts the server
- `src/app.ts`: sets up Express (CORS, JSON, cookies, logging) and loads the routes
- `src/controllers/`: the routes (`pokemonController`, `homeController`, `errorController`)
- `src/models/`: database access, input validation, custom errors, and tests
- `src/logger.ts`: logging setup
