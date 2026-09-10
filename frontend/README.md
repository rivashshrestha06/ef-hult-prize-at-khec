# EF Hult Prize at KhEC

A centralized web-based management system for the **EF Hult Prize at Khwopa Engineering College (KhEC)**.

The system is designed to simplify the management of the Hult Prize campus program by bringing organizing committee management, applicant information, and other campus operations into a single platform.

The project uses a **React + Vite** frontend, **Django REST Framework** backend, and **PostgreSQL** database, with Google Forms and Google Sheets integration for automatically syncing Organizing Committee applications.

> **Project:** EF Hult Prize at KhEC  
> **Program Year:** 2026/27  
> **Institution:** Khwopa Engineering College, Bhaktapur, Nepal

## Features

### Organizing Committee Management
- View the finalized Organizing Committee.
- View available committee positions.
- Assign applicants to specific positions.
- Assign the same applicant to multiple positions when required.
- Remove members from assigned positions.
- Campus Director is represented separately as the fixed program lead.

### Applicant Management
- View Organizing Committee applications in a centralized dashboard.
- View applicant details and application responses.
- Track application status.
- Store position preferences submitted by applicants.

### Authentication
- Secure login using email and password.
- JWT-based authentication for API access.
- Automatic access-token refresh.
- Logout functionality.

### Google Forms Integration
- Automatically synchronize new Google Form submissions.
- Google Sheets acts as the submission source.
- Google Apps Script sends application data to the Django API.
- Existing applicants can be updated when their submission data changes.

### API
- RESTful API built with Django REST Framework.
- Separate endpoints for applicants, positions, and Organizing Committee members.
- Protected API endpoints requiring authentication.

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT

### Database
- PostgreSQL
- Neon PostgreSQL for production

### Integrations
- Google Forms
- Google Sheets
- Google Apps Script

### Deployment
- **Frontend:** Vercel
- **Backend:** Render
- **Database:** Neon

## System Architecture

The system follows a web-based client-server architecture with external form synchronization.

```text
                         ┌──────────────────────┐
                         │    Google Form       │
                         │   OC Applications    │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │    Google Sheets     │
                         │   Response Storage   │
                         └──────────┬───────────┘
                                    │
                              Apps Script
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │   Django REST API    │
                         │      Backend         │
                         └──────────┬───────────┘
                                    │
                                    ▼
                         ┌──────────────────────┐
                         │  PostgreSQL / Neon   │
                         │       Database       │
                         └──────────┬───────────┘
                                    ▲
                                    │
                         ┌──────────┴───────────┐
                         │   React + Vite       │
                         │      Frontend        │
                         └──────────────────────┘

```

### Data Flow

1. Applicants submit their information through the Google Form.
2. Responses are stored automatically in Google Sheets.
3. Google Apps Script processes each submission.
4. The application data is sent securely to the Django REST API.
5. Django validates and stores the data in PostgreSQL.
6. The React frontend retrieves the data through authenticated API requests.
7. Authorized users can manage applicants and Organizing Committee assignments through the web interface.

## Project Structure

```text
EF Hult Prize at KhEC/
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   ├── applicants/
│   │   ├── migrations/
│   │   ├── management/
│   │   │   └── commands/
│   │   │       └── import_applicants.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── authentication.py
│   │
│   ├── manage.py
│   ├── build.sh
│   ├── requirements.txt
│
├── frontend/
│   ├── public/
│   │   └── Hult Prize Logo 2026-27.png
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── ApplicantFilters.jsx
│   │   │   ├── ApplicantTable.jsx
│   │   │   ├── ApplicantPanel.jsx
│   │   │   └── OrganizingCommittee.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── theme.js
│   │
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## Local Development Setup

### Prerequisites

Make sure the following are installed:

- Python 3.12+
- Node.js 20+
- PostgreSQL
- Git
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/rivashshrestha06/ef-hult-prize-at-khec.git
cd ef-hult-prize-at-khec
```
### 2. Backend Setup

Create and activate a Python virtual environment.

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### macOS / Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

Install the backend dependencies:

```bash
cd backend
pip install -r requirements.txt
```

Create a .env file inside the backend/ directory and configure the required environment variables.

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django development server:
```bash
python manage.py runserver
```

The backend will be available at:

```text
http://127.0.0.1:8000/
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

Create a `.env` file inside the `frontend/` directory:

```env
VITE_API_URL=http://127.0.0.1:8000/api/
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173/`

### 4. Running the Application

Run both the backend and frontend development servers simultaneously.

- **Frontend:** `http://localhost:5173/`
- **Backend API:** `http://127.0.0.1:8000/`

The frontend communicates with the Django REST API, while Django handles authentication, application data, Organizing Committee management, and database operations.

> **Note:** Never commit `.env` files or expose database credentials, API tokens, secret keys, or other sensitive configuration values.

### 5. Google Forms Integration

Organizing Committee applications are collected through Google Forms and synchronized with the system automatically.

### Application Data Flow

```text
Google Form
     │
     ▼
Google Sheets
     │
     ▼
Google Apps Script
     │
     ▼
Django REST API
     │
     ▼
PostgreSQL Database
     │
     ▼
EF Hult Prize at KhEC Portal
```

### How It Works

1. An applicant submits the Organizing Committee application through Google Forms.
2. The response is automatically recorded in Google Sheets.
3. A Google Apps Script trigger runs when a new response is submitted.
4. The script maps the form fields to the application's API format.
5. The data is securely sent to the Django synchronization endpoint.
6. Django validates and stores the application in PostgreSQL.
7. The application becomes available in the management portal.

The synchronization endpoint uses a private sync token to ensure that only authorized requests from the Google Apps Script can submit application data.

### 6. Deployment

The project is deployed using separate services for the frontend, backend, and database.

| Component | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | Hosts the React + Vite application |
| Backend | Render | Hosts the Django REST API |
| Database | Neon | Hosts the production PostgreSQL database |

### Production Architecture

```text
                     ┌─────────────────────┐
                     │      Vercel         │
                     │  React + Vite App   │
                     └──────────┬──────────┘
                                │
                              HTTPS
                                │
                                ▼
                     ┌─────────────────────┐
                     │      Render         │
                     │   Django REST API   │
                     └──────────┬──────────┘
                                │
                                ▼
                     ┌─────────────────────┐
                     │       Neon          │
                     │ PostgreSQL Database │
                     └─────────────────────┘
```

### Deployment URLs

- **Frontend:** `https://ef-hult-prize-at-khec.vercel.app/`
- **Backend API:** `https://ef-hult-prize-at-khec-api.onrender.com/`

The frontend communicates with the production backend through the configured API URL, while the backend connects to the Neon PostgreSQL database using environment variables.

> **Note:** Production environment variables and credentials are managed through the respective deployment platforms and are not stored in the repository.

### 7. Current Status

The current version of the system includes:

- Organizing Committee application management.
- Applicant information and application response management.
- Position preference storage.
- Organizing Committee member assignment.
- JWT-based API authentication.
- Google Forms and Google Sheets synchronization.
- PostgreSQL database integration.
- Production deployment of the frontend and backend.

### 8. Future Scope

The system is planned to evolve from the current Organizing Committee management platform into a broader campus management system for the EF Hult Prize at KhEC.

Planned improvements include:

- Role-based access for different Organizing Committee positions.
- Dedicated workspaces for different committee roles.
- Event and activity management.
- Task and responsibility management.
- Internal announcements and communication.
- Centralized program information and resources.
- Additional administrative tools for the Campus Director.
- Improved reporting and management dashboards.
- Further automation of campus operations.

The Organizing Committee application module will serve as one of the initial modules of the larger campus management system.

### 9. Security

The project follows basic security practices for handling application and authentication data.

- Sensitive configuration is stored in environment variables.
- `.env` files are excluded from version control.
- Applicant data is not stored in the public repository.
- API endpoints are protected using JWT authentication where required.
- Google Form synchronization uses a private authentication token.
- Production credentials are managed through deployment platform environment variables.

### 10. Usage & Ownership

This project is developed for the **EF Hult Prize at Khwopa Engineering College** and is intended for internal use by the organizing team.

Unless otherwise stated, the source code and project materials are not intended for redistribution or commercial use.

### 11. Acknowledgements

This project is developed for the **EF Hult Prize at Khwopa Engineering College** as part of the 2026/27 campus program.

The system is currently designed and developed by **Rivash Shrestha**, Campus Director of EF Hult Prize at KhEC, to support the planning, coordination, and management of the Hult Prize program.

---

**EF Hult Prize at KhEC · 2026/27**