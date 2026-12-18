# Smart Project Manager

A full-stack project and task management application built with the
**MERN stack**. Smart Project Manager helps users organize projects,
manage related tasks, track priorities and deadlines, and monitor
workspace progress from a single dashboard.

**Repository:** <https://github.com/charan2482005/smart-project-manager>

------------------------------------------------------------------------

## 1. Features and Functionality

### Authentication

-   User registration and login.
-   Password hashing using `bcryptjs`.
-   JWT-based authentication for protected API routes and application
    pages.
-   User session restoration and logout.

### Project Management

-   Create, view, update, and delete projects.
-   Store project descriptions, status, priority, start dates, and due
    dates.
-   Search projects.
-   Display projects in an organized card layout.
-   Validate project date ranges.

### Task Management

-   Create tasks and associate them with projects.
-   View, update, and delete tasks.
-   Track task status: To Do, In Progress, and Completed.
-   Set task priority and due dates.
-   Search tasks and filter them by status.
-   Update task status from the task list.

### Dashboard

-   Display total projects, completed tasks, pending tasks, and active
    projects.
-   Show recent projects.
-   Show upcoming tasks with due dates and priority.
-   Refresh dashboard information.

### Access Control and Validation

-   Protect project and task routes using authentication middleware.
-   Scope project and task operations to the authenticated user.
-   Verify that a project belongs to the authenticated user when
    creating a task.
-   Apply validation in the frontend, controllers, and Mongoose schemas.

------------------------------------------------------------------------

## 2. Technologies Used

  Area                Technologies
  ------------------- ----------------------------------
  Frontend            React 19, Vite, React Router DOM
  UI and icons        CSS, Lucide React
  API communication   Axios
  Backend             Node.js, Express.js
  Database            MongoDB Atlas, Mongoose
  Authentication      JSON Web Token (JWT), bcryptjs
  Development tools   Git, GitHub, Postman, VS Code

------------------------------------------------------------------------

## 3. Application Architecture

The application follows a client-server architecture.

``` text
smart-project-manager/
│
├── client/                     # React frontend
│   └── src/
│       ├── components/          # Reusable UI components
│       ├── context/             # Authentication context
│       ├── pages/               # Login, Register, Dashboard, Projects, Tasks
│       ├── services/            # Axios API service
│       ├── App.jsx              # Application routes
│       └── App.css              # Application styling
│
├── server/                     # Express backend
│   ├── config/                  # Database connection
│   ├── controllers/             # Request handling and business logic
│   ├── middleware/              # Authentication middleware
│   ├── models/                  # User, Project, and Task schemas
│   ├── routes/                  # API route definitions
│   ├── server.js                # Backend entry point
│   └── .env.example             # Environment variable template
│
├── .gitignore
└── README.md
```

### Request flow

1.  The user interacts with the React application.
2.  The frontend sends HTTP requests through Axios to the Express API.
3.  Protected routes verify the user's JWT.
4.  Controllers validate the request and apply user-ownership checks.
5.  Mongoose communicates with MongoDB.
6.  The backend returns a JSON response to the frontend.

### Main database models

-   **User:** Stores account information and the hashed password.
-   **Project:** Stores project details and references the user who owns
    the project.
-   **Task:** Stores task details and references its associated project
    and creating user.

------------------------------------------------------------------------

## 4. Setup and Installation

### Prerequisites

Install the following before running the application:

-   [Node.js](https://nodejs.org/) (LTS recommended)
-   npm (included with Node.js)
-   A MongoDB database, such as [MongoDB
    Atlas](https://www.mongodb.com/atlas)
-   Git

### Clone the repository

``` bash
git clone https://github.com/charan2482005/smart-project-manager.git
cd smart-project-manager
```

### Install backend dependencies

``` bash
cd server
npm install
```

### Configure backend environment variables

Create a file named `.env` inside the `server` directory:

``` env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Replace the example values with your own MongoDB connection string and a
strong, private JWT secret.

**Important:** Never commit `.env` files, database credentials, or JWT
secrets to GitHub. The repository should contain only an example
environment file such as `.env.example`.

### Install frontend dependencies

Open another terminal at the project root and run:

``` bash
cd client
npm install
```

If the frontend API service uses the default local backend address, no
additional frontend environment variable is required for local
development. If you configure it to use an environment variable, create
`client/.env` with:

``` env
VITE_API_URL=http://localhost:5000/api
```

------------------------------------------------------------------------

## 5. Running the Application

Run the backend and frontend in separate terminals.

### Start the backend

``` bash
cd server
npm run dev
```

The backend runs at:

``` text
http://localhost:5000
```

### Start the frontend

``` bash
cd client
npm run dev
```

Vite will display the local frontend address in the terminal, normally:

``` text
http://localhost:5173
```

Open that address in your browser, register an account, and log in to
use the application.

### Production build

To create a frontend production build:

``` bash
cd client
npm run build
```

------------------------------------------------------------------------

## 6. Screenshots and Demonstration

The following screenshots show the main application pages.

> Add the screenshots to the repository under `docs/screenshots/` using
> the filenames shown below. The image links will display once those
> files have been committed.

### Dashboard

![ProjectFlow Dashboard](docs/screenshots/dashboard.png)

The dashboard summarizes project and task activity, including recent
projects and upcoming tasks.

### Projects

![ProjectFlow Projects](docs/screenshots/projects.png)

The Projects page displays project cards with descriptions, status,
priority, due dates, and project management actions.

### Tasks

![ProjectFlow Tasks](docs/screenshots/tasks.png)

The Tasks page displays task details, linked projects, priority, status
controls, due dates, and search/filter controls.

### Demonstration

A separate hosted demonstration link is not currently provided. The
application can be run locally by following the setup instructions
above.

------------------------------------------------------------------------

## 7. AI Development Experience --- Code0

Code0 was used as an AI development assistant at selected stages of the
project. It supported repository understanding, a specific
model-development task, test-script preparation, and a final read-only
technical review.

The AI suggestions were treated as development assistance. The
application was integrated, run, and checked by the developer.

### Specific Code0 tasks

#### 1. Initial repository and architecture analysis

-   **Task given to Code0:** Inspect the initial repository structure
    and identify the existing frontend/backend setup and the main
    components required for the project.
-   **How Code0 helped:** It summarized the starting structure and
    suggested how the application could be organized into frontend pages
    and backend routes, controllers, models, and middleware.
-   **Developer's contribution:** Used the analysis as a reference while
    implementing and organizing the application.
-   **Outcome:** Established an implementation plan for the MERN
    application.

#### 2. User model assistance

-   **Task given to Code0:** Assist with creating the User model for the
    authentication system.
-   **How Code0 helped:** Generated a starting implementation for user
    fields and password-handling functionality.
-   **Developer's contribution:** Integrated the model into the backend
    and used it as part of the registration and login workflow.
-   **Outcome:** Added the user data model required for account
    registration and authentication.

#### 3. User model test-script assistance

-   **Task given to Code0:** Prepare a test script for checking the User
    model.
-   **How Code0 helped:** Assisted with a script to check model
    validation, password hashing, password comparison, and exclusion of
    the password from JSON output.
-   **Developer's contribution:** Used the script as a model-level
    verification aid and checked the authentication flow during
    development.
-   **Outcome:** Supported validation of important User model
    behaviours.

#### 4. Final read-only technical review

-   **Task given to Code0:** Review the completed repository across
    frontend architecture, backend structure, database models,
    authentication, CRUD operations, validation, security, and
    maintainability. The review was requested to be read-only.
-   **How Code0 helped:** Produced a technical review identifying
    implementation strengths and possible improvements. It reported that
    no files were modified during this review.
-   **Developer's contribution:** Considered the findings against the
    implemented application and documented the recommendations as future
    improvements.
-   **Outcome:** Obtained an additional review of the codebase and a
    prioritized list of potential improvements.

### What was independently implemented and checked

The developer integrated the application features, ran the frontend and
backend locally, exercised authentication and API workflows, and checked
the project, task, and dashboard pages. Project and task operations were
tested through the application and API tools during development.

Code0 was used as an assistant; it did not independently complete or
verify the entire application.

------------------------------------------------------------------------

## 8. Testing and Validation

The following functional checks were carried out during development:

  -----------------------------------------------------------------------
  Area                                Checks performed
  ----------------------------------- -----------------------------------
  Registration                        Register a user and handle
                                      duplicate email registration

  Login                               Verify successful login and
                                      invalid-password handling

  Protected routes                    Check access with and without
                                      authentication

  User profile                        Test the protected profile endpoint

  Projects                            Create, retrieve, update, search,
                                      and delete projects

  Tasks                               Create tasks, associate them with
                                      projects, edit tasks, change
                                      status, and delete tasks

  Dashboard                           Check project/task summary cards,
                                      recent projects, and upcoming tasks

  Frontend build                      Run the Vite production build
  -----------------------------------------------------------------------

These are development-time functional checks and do not represent a
claim of comprehensive automated end-to-end test coverage.

------------------------------------------------------------------------

## 9. Known Limitations and Future Improvements

The final Code0 review identified several areas that could be improved
before a production deployment:

-   Move authentication tokens from localStorage to secure httpOnly
    cookies and add appropriate CSRF protection.
-   Restrict CORS to the deployed frontend origin.
-   Add Helmet security headers and rate limiting for authentication
    endpoints.
-   Add centralized Express error handling and a dedicated API 404
    handler.
-   Add pagination to project and task list endpoints.
-   Add database indexes for frequently queried fields.
-   Define safe handling of tasks when their parent project is deleted.
-   Configure the frontend API base URL through environment variables
    for deployment.
-   Expand automated integration and end-to-end test coverage.

These are improvement opportunities; they should not be interpreted as
features already implemented.

------------------------------------------------------------------------

## 10. Repository

**GitHub:** [Smart Project
Manager](https://github.com/charan2482005/smart-project-manager)

To run the project locally, follow the installation and running
instructions in this README.

------------------------------------------------------------------------
## Demo Login Credentials

- **Email:** saicharan.test@example.com
- **Password:** TestPass123

These credentials are provided for assessment purposes.

## Author

**Sai Charan**
