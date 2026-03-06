# Task Tracker Backend API

A REST API for user management and task tracking with JWT authentication and role-based access control.

## Tech Stack
- Node.js + Express
- Prisma ORM + SQLite
- JWT Authentication
- bcryptjs (password hashing)

## Setup & Installation

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd task-tracker-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
```bash
cp .env.example .env
```
Edit `.env` and set your own `JWT_SECRET`.

### 4. Setup database
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Run the server
```bash
# Development (auto-restarts on changes)
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:5000`

## Run Tests
```bash
npm test
```

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /auth/register | Register new user | No |
| POST | /auth/login | Login and get JWT | No |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /users/me | Get my profile | User |
| GET | /users | Get all users | Admin |
| DELETE | /users/:id | Delete a user | Admin |

### Tasks
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /tasks | Create a task | User |
| GET | /tasks | Get tasks | User/Admin |
| PUT | /tasks/:id | Update a task | User/Admin |
| DELETE | /tasks/:id | Delete a task | User/Admin |

## Sample Requests

### Register
```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"secret123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"secret123"}'
```

### Create Task (with token)
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk and eggs"}'
```