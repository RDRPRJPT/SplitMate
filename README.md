# SplitMate – Group Expense Tracker

Split expenses. Track balances. Settle up without the awkwardness.

SplitMate is a full-stack group expense management application that helps users manage shared expenses, track who owes whom, and simplify settlements within groups.

Live Demo: https://split-mate-sigma.vercel.app/

GitHub Repository: https://github.com/RDRPRJPT/SplitMate

---

## Features

- User Authentication: Secure registration and login using JWT authentication and password hashing with bcrypt.
- Group Management: Create groups and add members to manage shared expenses.
- Expense Management: Add, view, edit and delete group expenses.
- Automatic Expense Splitting: Divide expenses equally among group members.
- Balance Calculation: Calculate how much each member owes or is owed.
- Suggested Settlements: Generate simplified settlement suggestions to reduce the number of transactions.
- Access Control: Restrict group and expense access to authorized members.
- Responsive Interface: Clean, modern interface designed for desktop and mobile devices.

## Screenshots

### Login
![Login Page](frontend/public/screenshots/login.png)

### Dashboard
![Dashboard](frontend/public/screenshots/dashboard.png)

### Group Details
![Group Details](frontend/public/screenshots/group-details.png)

### Expense Details
![Expense Details](frontend/public/screenshots/expense-details.png)

### Balances and Suggested Settlements
![Balances](frontend/public/screenshots/balances.png)

### Edit Expense
![Edit Expense](frontend/public/screenshots/edit-expense.png)

## Tech Stack

    ### Frontend
    - React 19
    - JavaScript
    - Tailwind CSS 4
    - Vite

    ### Backend
    - Node.js
    - Express.js
    - REST API

    ### Database & Authentication
    - PostgreSQL
    - JWT (JSON Web Tokens)
    - bcrypt

    ### Testing & Deployment
    - Jest
    - Supertest
    - Vercel (Frontend)
    - Render (Backend)
    - Neon PostgreSQL (Database)

    ### Tools
    - Git
    - GitHub

## Project Structure

```text
SplitMate/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── expenseRoutes.js
│   │   ├── groupRoutes.js
│   │   └── userRoutes.js
│   ├── tests/
│   │   ├── app.test.js
│   │   ├── auth.test.js
│   │   ├── expenseRoutes.test.js
│   │   ├── groupRoutes.test.js
│   │   └── userRoutes.test.js
│   ├── .env.example
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── frontend/
│   ├── public/
│   │   └── screenshots/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Getting Started

Follow these instructions to run SplitMate locally.

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/RDRPRJPT/SplitMate.git
cd SplitMate
```

### 2. Database Setup

Create two PostgreSQL databases:

```sql
CREATE DATABASE splitmate;
CREATE DATABASE splitmate_test;
```

Run the database schema against both databases using:

```bash
psql -U your_database_user -d splitmate -f database/schema.sql
psql -U your_database_user -d splitmate_test -f database/schema.sql
```

Alternatively, execute `database/schema.sql` using your preferred PostgreSQL client.

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure your environment variables:

```env
DB_USER=your_database_user
DB_HOST=localhost
DB_NAME=splitmate
DB_PASSWORD=your_database_password
DB_PORT=5432

TEST_DB_NAME=splitmate_test

JWT_SECRET=your_secure_random_secret

DATABASE_URL=
FRONTEND_URL=http://localhost:5173
PORT=5000
```

Keep `DATABASE_URL` empty for local PostgreSQL configuration.

For production, the application can use `DATABASE_URL` to connect to a hosted PostgreSQL database.

Start the backend:

```bash
node server.js
```

The backend runs at:

`http://localhost:5000`

### 4. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## API Overview

The backend exposes REST API endpoints for authentication, group management and expense management.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | Authenticate a user |
| GET | `/api/users/me` | Retrieve authenticated user |
| GET | `/api/users` | Retrieve available users |
| GET | `/api/groups` | Retrieve user's groups |
| POST | `/api/groups` | Create a group |
| GET | `/api/groups/:groupID/members` | Retrieve group members |
| POST | `/api/groups/:groupID/members` | Add members to a group |
| GET | `/api/groups/:groupID/balances` | Retrieve group balances |
| GET | `/api/groups/:groupID/settlements` | Retrieve suggested settlements |
| POST | `/api/expenses` | Create an expense |
| GET | `/api/expenses` | Retrieve expenses |
| PUT | `/api/expenses/:expenseID` | Update an expense |
| DELETE | `/api/expenses/:expenseID` | Delete an expense |

Protected endpoints require a valid JWT access token in the Authorization header.

```text
Authorization: Bearer <your_token>
```

## Testing

SplitMate includes automated backend tests using Jest and Supertest.

To run the test suite:

```bash
cd backend
npm test
```

The test suite currently contains 48 passing tests covering application routes, authentication, user operations, group management and expense operations.

To verify the frontend production build:

```bash
cd frontend
npm run build
```

## Deployment

SplitMate is deployed using:

- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL

The frontend communicates with the deployed backend through the `VITE_API_BASE_URL` environment variable.

The backend uses environment variables for database connectivity, JWT authentication and frontend CORS configuration.

## Future Improvements

Potential future enhancements include:

- Custom and percentage-based expense splits.
- Settlement tracking and payment status.
- Expense history and analytics.
- CSV and PDF expense exports.
- Additional UI and performance improvements.

---

## Author

Rudra Prajapati

GitHub: https://github.com/RDRPRJPT

---

Built as a full-stack portfolio project to strengthen practical skills in backend development, database design, authentication, API development and automated testing.