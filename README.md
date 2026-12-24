# Campus Facility Complaint Management System
React (Vite), Node.js, Express, MongoDB, Mongoose.

## Run locally
Needs Node 18+ and MongoDB (local or Atlas).

    cd backend
    cp .env.example .env      # set MONGO_URI
    npm install
    npm start

In a second terminal:

    cd frontend
    cp .env.example .env
    npm install
    npm run dev               # http://localhost:5173

## API
- POST, GET /api/complaints (GET accepts ?rollNumber=&category=&status=)
- GET, PUT, DELETE /api/complaints/:id
- GET /api/dashboard

## Push to GitHub (create an empty repo named fsd3-mt2 first)
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/<username>/fsd3-mt2.git
    git push -u origin main

## Deploy on Render (needs a MongoDB Atlas connection string)
In Atlas, allow network access for Render (0.0.0.0/0 for a temporary demo).

Backend (Web Service): root directory `backend`, build `npm install`, start `npm start`,
environment variable `MONGO_URI`.

Frontend (Static Site): root directory `frontend`, build `npm install && npm run build`,
publish directory `dist`, environment variable
`VITE_API_URL=https://<backend-name>.onrender.com/api`.

Then set `CLIENT_URL` on the backend to the frontend URL (no trailing slash) and redeploy.
