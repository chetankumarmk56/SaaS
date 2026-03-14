# SaaS Starter Application

A production-ready SaaS starter kit built with modern technologies.

## Tech Stack

### Frontend
- **React**: Modern UI library
- **TypeScript**: Static typing for safer code
- **Vite**: Lightning-fast build tool
- **Tailwind CSS v4**: Utility-first CSS framework
- **React Router v7**: Declarative routing
- **Axios**: HTTP client
- **Lucide React**: Beautiful icons

### Backend
- **FastAPI**: High-performance async Python web framework
- **SQLAlchemy 2.0**: Modern async database ORM
- **PostgreSQL**: Robust relational database
- **Pydantic**: Data validation
- **JWT**: Secure authentication

## Features out-of-the-box
- Full JWT authentication (Signup, Login, Protected Routes)
- Pre-built pages (Landing, Login, Signup, Dashboard, Profile, 404)
- Dashboard layout with navigation and sidebar
- Global API client configured with auth interceptors
- Seamless Docker integration
- Clean and scalable architecture
- CORS configuration
- Healthcheck endpoint

## Project Structure

```text
.
├── backend/            # FastAPI Backend
│   ├── app/            # Application code
│   │   ├── api/        # Routers and dependencies
│   │   ├── core/       # Security, settings, config
│   │   ├── db/         # Models, session maker
│   │   └── schemas/    # Pydantic schemas
│   ├── main.py         # Entry point
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/           # React Frontend
│   ├── src/            # Source files
│   │   ├── components/ # Reusable UI components
│   │   ├── layouts/    # Page layouts (e.g., Dashboard Layout)
│   │   ├── pages/      # Route pages
│   │   └── services/   # API queries/mutations
│   ├── vite.config.ts
│   └── Dockerfile
└── docker-compose.yml  # Full stack composition
```

## Running the Project

### Using Docker Compose (Recommended)

1. Ensure Docker and Docker Compose are installed on your machine.
2. At the root of the project, run:

```bash
docker-compose up -d --build
```

- **Frontend**: Available at `http://localhost:80`
- **Backend API**: Available at `http://localhost:8000/api/v1`
- **Backend OpenAPI Docs**: Available at `http://localhost:8000/api/v1/openapi.json` (or you can add swagger endpoint in `main.py`)

### Running Locally without Docker

#### Backend
1. Ensure PostgreSQL is running and you have created a database matching your `.env` or config.
2. Navigate to `/backend`.
3. Create a virtual environment and activate it:
```bash
python -m venv venv
source venv/bin/activate
```
4. Install requirements:
```bash
pip install -r requirements.txt
```
5. Run the server:
```bash
python -m uvicorn main:app --reload --port 8000
```

#### Frontend
1. Navigate to `/frontend`.
2. Install dependencies:
```bash
npm install
```
3. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`.

## Next Steps
- Implement email verification and password reset flows.
- Add database migrations using Alembic.
- Connect a real payment processor (like Stripe).
- Add robust logging and testing (Pytest for backend, Vitest/React Testing Library for frontend).
