# Ratatouille – Recipe Management REST API

A RESTful API built with **Node.js, Express.js, and PostgreSQL** that allows users to manage recipes, users, and categories.

The API supports retrieving recipe information, viewing individual recipes, registering users, and creating new recipes.

## Tech Stack

- **Node.js** – JavaScript runtime
- **Express.js** – Backend web framework
- **PostgreSQL** – Relational database
- **node-postgres (pg)** – PostgreSQL client for Node.js
- **dotenv** – Environment variable management
- **CORS** – Cross-Origin Resource Sharing

## Features

- Retrieve all registered users.
- Retrieve all recipe categories.
- Retrieve all recipes with chef and category information.
- Retrieve an individual recipe by ID.
- Register new users.
- Create new recipes.
- Input validation and error handling.
- PostgreSQL queries using parameterized values to prevent SQL injection.

## 📡 API Endpoints

Base URL (local development):

```text
http://localhost:3000
```

Railway API:
```text
And also the railway link  
```

## ⚙️ Installation & Setup

### Prerequisites

Make sure you installed all the dependencies:

```bash
npm i
npm install express pg dotenv cors
```

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate into the project directory:

```bash
cd YOUR_REPOSITORY
```

### 2. Configure environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=your_postgresql_connection_string
```

Replace the value with your PostgreSQL database connection string.

### 3. Start the server

```bash
node index.js
```

The server will start at:

```text
http://localhost:3000
```

You can now test the API using Postman or your browser.

## Testing

API endpoints can be tested using [Postman](https://www.postman.com/).

For example:

```text
GET http://localhost:3000/recipes
GET http://localhost:3000/recipes/1
GET http://localhost:3000/users
GET http://localhost:3000/categories
```

For POST requests, select **Body → raw → JSON** in Postman and provide the required request body.

## 🛠️ Error Handling

The API uses standard HTTP status codes:

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource successfully created |
| 400 | Invalid input or missing fields |
| 404 | Requested recipe not found |
| 409 | Username or email already exists |
| 500 | Internal server error |
