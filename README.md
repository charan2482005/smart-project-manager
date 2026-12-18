# Smart Project Manager

A full-stack MERN application for managing projects and tasks, tracking progress, and organizing work through a centralized dashboard.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes and API endpoints.

### Project Management
- Create, view, edit, and delete projects.
- Set project descriptions, priorities, and statuses.
- Define project start and due dates.
- View projects in an organized interface.

### Task Management
- Create, view, edit, and delete tasks.
- Assign tasks to projects.
- Set task priorities and due dates.
- Update task statuses: To Do, In Progress, and Completed.
- Search and filter tasks.

### Dashboard
- View total projects.
- Track completed and pending tasks.
- Monitor active projects.
- View recent projects and upcoming tasks.
- Automatically updated statistics.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
smart-project-manager/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/charan2482005/smart-project-manager.git
cd smart-project-manager
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 3. Configure the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL displayed in the terminal, usually:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/profile` | Get authenticated user profile |

### Projects

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Retrieve projects |
| POST | `/api/projects` | Create a project |
| GET | `/api/projects/:id` | Retrieve a project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Protected endpoints require a valid JWT Bearer token.

## Testing and Verification

The following functionality was manually verified during development:

- User registration and login.
- Authentication and protected routes.
- Project creation, retrieval, editing, and deletion.
- Task creation, editing, status updates, and persistence after refresh.
- Dashboard statistics updating based on project and task data.
- MongoDB Atlas connectivity.
- Frontend production build using `npm run build`.

The user model was also tested for validation, password hashing, password comparison, and password exclusion from JSON responses.

## Development Approach

The application was developed using a modular frontend and backend architecture.

Code0 AI assistance was used for initial repository and architecture analysis and support with selected user-model and test-script development activities. Generated code was reviewed, integrated, and independently tested during implementation.

## Security Notes

- Environment variables are excluded from version control.
- Passwords are hashed before storage.
- Authentication uses JWT.
- Protected resources are scoped to the authenticated user.
- Never commit database credentials, JWT secrets, or access tokens.

## Author

Sai Charan

GitHub: https://github.com/charan2482005