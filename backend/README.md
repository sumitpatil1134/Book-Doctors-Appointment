# Doctor Appointment Backend

Simple Express backend scaffold for the Doctor Appointment project.

## Setup

1. Run `npm install`
2. Copy `.env.example` to `.env`
3. Run `npm run dev`

## Render / MongoDB Atlas

Environment variables for Render:

- `NODE_ENV=production`
- `CLIENT_URL=https://your-frontend.onrender.com`
- `MONGODB_URI=your MongoDB Atlas connection string`
- `MONGODB_DB_NAME=doctor_appointment`

Render backend settings:

- Root directory: `backend`
- Build command: `npm ci`
- Start command: `npm start`
- Health check path: `/api/health`

## Available endpoints

- `GET /api/health`
- `GET /api/doctors`
- `GET /api/doctors/:doctorId`
- `GET /api/doctors/specialties`
- `GET /api/appointments`
- `POST /api/appointments`
- `POST /api/auth/login`
- `POST /api/auth/register`

## Sample login

- Email: `emily.carter@example.com`
- Password: `password123`
