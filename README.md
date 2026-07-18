# Interview Scheduler

A full-stack Interview Scheduler application built using Django REST Framework, React,   PostgreSQL, Docker, Redis and Celery. The application allows recruiters to manage candidates, schedule interviews, prevent scheduling conflicts and send automated email notifications.

---

## Features

### Candidate Management

- Add new candidates
- Edit candidate information
- Delete candidates
- View all candidates

### Interview Scheduling

- Schedule interviews
- Update interview  details
- Prevent interview scheduling conflicts
- Update interview status

### Dashboard

- View total candidates
- View total interviews
- View upcoming interviews
- Track interview statistics

### Notifications

- Automatic email notifications
- Notification history
- Delivery status tracking

### Audit Logs

- Record interview creation
- Track interview updates
- Record interview status changes

### Docker Support

- Dockerized backend
- Dockerized frontend
- PostgreSQL container
- Redis container
- Docker Compose Support

---

# Technology Stack

### Backend

- Python
- Django
- Django REST Framework
- PostgreSQL
- Celery
- Redis

### Frontend

- React
- Vite
- Axios

### DevOps and Tools

- Docker
- Docker Compose
- Git
- GitHub

---

## Project Structure

```text

interview-scheduler/
│
├── backend/
│   ├── candidates/
│   ├── config/
│   ├── dashboard/
│   ├── interviews/
│   ├── Dockerfile
│   ├── entrypoint.sh
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
│
├── .gitignore
├── docker-compose.yml
└── README.md
```
---

# Setup Instructions

## Prerequisites

Before running the project, ensure the following software is installed:

| Software | Purpose |
|----------|---------|
| Python 3.10 or later | Backend Development |
| Node.js(v18 or later) and npm | Frontend Development|
| PostgreSQL | Database |
| Redis | Celery message broker |
| Git | Version Control |
| Docker Desktop*(Optional)* |  Run the complete  application using Docker |

---

## Clone the Repository

Clone the repository from GitHub:

```bash
git clone https://github.com/Abhi-n-a-v/interview-scheduler.git
```

Navigate to the project directory:

```bash
cd interview-scheduler
```
---

## Local Development

## Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment.

**Windows**

```bash
venv\Scripts\activate
```

**Linux/macOS**

```bash
source venv/bin/activate
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the backend directory and configure the required environment variables.

Example:

```env
SECRET_KEY=your_secret_key
DEBUG=True

POSTGRES_DB=interview_scheduler
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_HOST=localhost
POSTGRES_PORT=5432

EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_app_password
```

Apply the database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

---

## Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the required Node.js dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

Ensure the Django backend is running before using the application.

--- 

### Running the Application

1. Ensure PostgreSQL and Redis are running

2. Start the Django backend:

```bash
cd backend
python manage.py runserver
```

3. In a new terminal,start the React frontend:

```bash
cd frontend
npm run dev
```

4. Open your browser and navigate to:

```text
Frontend: http://localhost:5173
Backend API: http://localhost:8000
```

---

# Docker Setup

Build and start all services using Docker Compose:

```bash
docker compose up --build
```

The following services will be started automatically:

- Backend
- Frontend
- PostgreSQL
- Redis


## Automatic Database Migration

When the backend container starts, database migrations are applied automatically through the `entrypoint.sh` script. No manual migration commands are required when using Docker.

## Stop the Application

Stop and remove all running containers:

```bash
docker compose down
```

---



# Environment Variables

The backend requires a `.env` file inside the `backend` directory. The following environment variables are used by the application:

| Variable | Description | Example |
|----------|-------------|---------|
| `SECRET_KEY` | Django secret key | `your_secret_key` |
| `DEBUG` | Enable or disable debug mode | `True` |
| `POSTGRES_DB` | PostgreSQL database name | `interview_scheduler` |
| `POSTGRES_USER` | PostgreSQL username | `postgres` |
| `POSTGRES_PASSWORD` | PostgreSQL database password | `your_password` |
| `POSTGRES_HOST` | PostgreSQL host (`localhost` for local setup, `db` for Docker) | `localhost` |
| `POSTGRES_PORT` | PostgreSQL port | `5432` |
| `EMAIL_HOST_USER` | Gmail account used to send notification emails | `your_email@gmail.com` |
| `EMAIL_HOST_PASSWORD` | Gmail App Password | `your_app_password` |

> **Note:**  
> For **local development**, set `POSTGRES_HOST=localhost`.  
> When running the application with **Docker Compose**, set `POSTGRES_HOST=db`, as `db` is the PostgreSQL service name defined in `docker-compose.yml`.

---



# REST API Endpoints

The backend exposes the following REST API endpoints.

## Candidates

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/candidates/` | Retrieve all candidates |
| POST | `/api/candidates/` | Create a new candidate |
| GET | `/api/candidates/{id}/` | Retrieve a candidate by ID |
| PUT | `/api/candidates/{id}/` | Update a candidate |
| PATCH | `/api/candidates/{id}/` | Partially update a candidate |
| DELETE | `/api/candidates/{id}/` | Delete a candidate |

## Interviews

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/interviews/` | Retrieve all interviews |
| POST | `/api/interviews/` | Schedule a new interview |
| GET | `/api/interviews/{id}/` | Retrieve interview details |
| PUT | `/api/interviews/{id}/` | Update an interview |
| PATCH | `/api/interviews/{id}/` | Partially update an interview |
| DELETE | `/api/interviews/{id}/` | Delete an interview |

## Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/` | Retrieve dashboard statistics |

## Notifications

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications/` | Retrieve notification history |
| GET | `/api/notifications/{id}/` | Retrieve a notification log |
| DELETE | `/api/notifications/{id}/` | Delete a notification log (if enabled) |

>**Note:** All endpoints are exposed as RESTful  APIs using Django  REST framework and return JSON responses.

# Architecture Decisions

### Django REST Framework

Django REST Framework was chosen for the backend because it provides a robust framework for building RESTful APIs. It offers built-in features such as serialization, request validation, and generic views, allowing rapid and maintainable API development.

### React

React was selected for the frontend because its component-based architecture enables reusable UI components and efficient state management. It provides a responsive user experience and integrates well with REST APIs.

### PostgreSQL

PostgreSQL was used as the primary database due to its reliability, strong support for relational data, and ability to efficiently manage relationships between candidates, interviews, notifications, and audit logs.

### Celery and Redis

Interview notification emails are processed asynchronously using Celery with Redis as the message broker. This prevents long-running email operations from blocking API requests and improves application responsiveness.

### Docker

Docker and Docker compose were used to containerize the application and its services. This ensures a consistent development enivironment and simplifies deployment by running the backend, frontend, PostgreSQL, and Redis in isolated  containers.

### Audit Logging

Audit logging was implemented to maintain a history of interview-related activities such as creation, updates , and status changes. This improves traceability and makes it easier to monitor modifications within the system.

### Conflict Validation

The scheduling module validates interview time slots before creating or updating an interview. This prevents overlapping interviews for the same candidate and helps maintain scheduling consistency.

---

# Assumptions

The following assumptions were made during the development of this project:

- Each interview is associated with a single candidate.
- Interview scheduling conflicts are validated based on overlapping interview times.
- Notification emails are sent asynchronously using Celery and Redis.
- Gmail SMTP with an App Password is used for email delivery.
- PostgreSQL is used as the primary database for both local development and Docker deployment.
- Docker compose is used to orchestrate all application services in the containerized environment.

---

# AI Usage Disclosure

This project was developed with the assistance of AI tools to improve productivity and learning.

- **Claude** was used to create a structured day-to-day development plan and implementation roadmap.
- **ChatGPT** was used to assist with code generation, dependency setup, debugging, understanding technical concepts, project architecture, and documentation.
- **GitHub Copilot**  provided code suggestions and auto-completion while coding

I was responsible for the overall system design, feature implementation, integration of all components, testing, debugging, and final validation of the application.