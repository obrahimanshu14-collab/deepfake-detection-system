# Veritas — Deployment Checklist

## Backend (Render Web Service)

Root directory: `backend`

Build command:

```bash
pip install -r requirements.txt
```

Start command:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

Use a backend instance with at least 2 GB RAM for the current MediaPipe + PyTorch workload. Render Free (512 MB RAM) is not a reliable production target for full image/video/audio inference; model requests may exceed memory and be terminated.

Required environment variables:

```text
DATABASE_URL=<PostgreSQL connection string>
SECRET_KEY=<strong random secret>
CORS_ORIGINS=<frontend URL>
GOOGLE_CLIENT_ID=<Google OAuth web client ID — required for Google Login>
ADMIN_EMAILS=<admin email>
RAZORPAY_KEY_ID=<Razorpay key — required to enable payments>
RAZORPAY_KEY_SECRET=<Razorpay secret — required to enable payments>
```

Google Login is a required product feature: configure a valid Google OAuth Web Client ID in both the backend (`GOOGLE_CLIENT_ID`) and frontend (`VITE_GOOGLE_CLIENT_ID`). Razorpay credentials are required to activate paid plans; without them, payment endpoints intentionally return HTTP 503. Never commit credentials to the repository.

The model files are shipped in `backend/models/` and are loaded using paths independent of the server working directory.

`PERSIST_MEDIA=false` keeps prediction metadata in the database but deletes uploaded media after inference, so the History page cannot replay original files. Setting it to `true` enables media viewing while files remain on the instance, but Render Free storage is ephemeral and files can disappear after restart/redeploy. Durable media history requires persistent storage; do not advertise permanent media retention on the Free instance.

## Frontend (Render Static Site)

Root directory: `frontend`

Build command:

```bash
npm ci && npm run build
```

Publish directory:

```text
dist
```

Environment variables are injected at build time:

```text
VITE_API_BASE_URL=<deployed backend URL>
VITE_GOOGLE_CLIENT_ID=<same Google web client ID>
```

The Render Blueprint already includes an SPA rewrite so routes such as `/dashboard` work on refresh.

## Local run

Backend:

```powershell
cd backend
..\venv\Scripts\Activate.ps1
uvicorn main:app --reload
```

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

Do not commit `.env` files or API/payment credentials.
