# CSE343 Lab 10 — Docker, Railway & GitHub Actions Report

## Deployment URL
- **Backend Public URL:** `https://<your-app>.up.railway.app`
- **Health Endpoint:** `https://<your-app>.up.railway.app/api/health`

## Lab Tasks Completed
1. Dockerized backend and ran with `docker run -p 5000:5000`
2. Added MongoDB with Docker Compose and ran `docker compose up --build`
3. Configured `PORT` and `MONGO_URI` via environment variables
4. Deployed backend + MongoDB on Railway and generated a public domain
5. Added `/api/health` Jest + Supertest test and GitHub Actions CI workflow; enabled **Wait for CI** on Railway
6. Broke the test on purpose, pushed, confirmed Railway skipped the deploy, then fixed the test

## Screenshots
- **Green ✓ GitHub Actions Run:** (attach screenshot here)
- **Red ✗ GitHub Actions Run (and Railway skipped deploy):** (attach screenshot here)
- **Live Railway `/api/health` Response:** (attach screenshot here)
