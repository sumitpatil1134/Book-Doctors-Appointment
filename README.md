# Doctor Appointment

Doctor appointment frontend and backend prepared for Render deployment with MongoDB Atlas connection support.

## Local Development

Backend:

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Frontend:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

## MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user and password.
3. Add Render's outbound IPs to Atlas Network Access, or use `0.0.0.0/0` while testing.
4. Copy the Atlas connection string and set it as `MONGODB_URI`.
5. Set `MONGODB_DB_NAME=doctor_appointment`.

The current backend still uses demo in-memory data for doctors, users, and appointments. `MONGODB_URI` is connected and checked at startup so the deployment is Atlas-ready, but persistence models can be added next.

## Render Deployment

This repo includes `render.yaml` for a Blueprint deploy.

1. Push this project to GitHub.
2. In Render, choose **New +** then **Blueprint**.
3. Select the GitHub repo.
4. Add these environment values when Render asks:
   - Backend `CLIENT_URL`: your Render frontend URL, for example `https://doctor-appointment-frontend.onrender.com`
   - Backend `MONGODB_URI`: your MongoDB Atlas connection string
   - Frontend `VITE_API_BASE_URL`: your backend API URL with `/api`, for example `https://doctor-appointment-api.onrender.com/api`
5. Deploy.

## Manual Render Settings

Backend Web Service:

- Root directory: `backend`
- Build command: `npm ci`
- Start command: `npm start`
- Health check path: `/api/health`

Frontend Static Site:

- Root directory: `frontend`
- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Rewrite rule: `/*` to `/index.html`

