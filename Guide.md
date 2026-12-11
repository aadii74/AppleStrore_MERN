# Apple Store MERN - Start & Stop Guide

Quick reference for running the frontend and backend of this project.

- Frontend (React + Vite): `http://localhost:5173`
- Backend (Express API): `http://localhost:5001`
- Health check: `http://localhost:5001/api/health`

> Port `5001` is used because macOS AirPlay Receiver commonly occupies port `5000`. If you change the backend port, update both `PORT` in `server/.env` and the proxy target in `client/vite.config.js`.

---

## 1. Prerequisites

- Node.js 18 or newer (`node -v`)
- npm (`npm -v`)
- MongoDB running locally, or a MongoDB Atlas connection string

### Start MongoDB (macOS with Homebrew)

```bash
brew services start mongodb-community@8.0
```

### Stop MongoDB

```bash
brew services stop mongodb-community@8.0
```

If you use MongoDB Atlas, no local service is needed.

If Homebrew refuses the MongoDB formula as an untrusted tap, run this once:

```bash
brew trust mongodb/brew
```

---

## 2. First-time setup

```bash
cd "mern"
npm install
npm run install-all
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/apple_store
JWT_SECRET=replace-this-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Products are seeded automatically when the backend starts. To seed manually:

```bash
npm run seed
```

---

## 3. Start everything (frontend + backend)

From the `mern` folder:

```bash
npm run dev
```

This starts both servers together:

| Service | URL |
| --- | --- |
| Frontend | `http://localhost:5173` |
| Backend API | `http://localhost:5001` |
| Health check | `http://localhost:5001/api/health` |

### Stop everything

Press `Ctrl + C` in the terminal where `npm run dev` is running.

Both the frontend and backend stop together.

---

## Admin access

Open `http://localhost:5173/login` and sign in with:

| Field | Value |
| --- | --- |
| Email | `admin@gmail.com` |
| Password | `aadi123` |

Admin logins are redirected to `http://localhost:5173/admin`, where users and products can be created, edited and deleted. The same page is linked from the header user menu as **Admin Panel**. In a product form, uncheck **In stock** to mark it out of stock; customers will see an **Out of Stock** badge and cannot add it to the cart.

The admin account is created automatically the first time the backend starts. To use different credentials, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `server/.env` (the default password should be changed before any public deployment).

---

## 4. Start and stop the backend only

```bash
cd "mern/server"
npm run dev
```

- Runs with `nodemon`, so it restarts on file changes.
- Stop with `Ctrl + C`.

For production mode (no auto-restart):

```bash
cd "mern/server"
npm start
```

- Stop with `Ctrl + C`.

---

## 5. Start and stop the frontend only

```bash
cd "mern/client"
npm run dev
```

- Open `http://localhost:5173`.
- Stop with `Ctrl + C`.

To preview a production build locally:

```bash
cd "mern/client"
npm run build
npm run preview
```

- Preview URL is shown in the terminal (usually `http://localhost:4173`).
- Stop with `Ctrl + C`.

---

## 6. Production mode (single server)

Build the frontend, then let Express serve it:

```bash
cd "mern"
npm run build
```

Set `NODE_ENV=production` in `server/.env`, then:

```bash
npm start
```

- Open `http://localhost:5001`.
- The Express server serves both the API and the built React app.
- Stop with `Ctrl + C`.
- To go back to development, set `NODE_ENV=development` and use `npm run dev`.

---

## 7. Stop servers by port (if the terminal was closed)

Check what is using a port:

```bash
lsof -nP -iTCP:5001 -sTCP:LISTEN
lsof -nP -iTCP:5173 -sTCP:LISTEN
```

Stop the process on that port:

```bash
lsof -ti tcp:5001 | xargs kill
lsof -ti tcp:5173 | xargs kill
```

Only use these if `Ctrl + C` is not possible.

---

## 8. Quick troubleshooting

| Problem | Fix |
| --- | --- |
| Port already in use | Stop the old process using the port commands above |
| Port `5000` returns `403` | macOS AirPlay owns `5000`; keep the backend on `5001` (default) |
| Cannot connect to MongoDB | Start MongoDB with `brew services start mongodb-community@8.0` or check `MONGO_URI` |
| Server exits on startup | Confirm `server/.env` exists and contains `MONGO_URI` and `JWT_SECRET` |
| Frontend loads but API fails | Confirm the backend is running on port `5001` |
| Login stops working after restart | `JWT_SECRET` must stay the same across restarts |
| Products missing | Restart the backend (auto-seed) or run `npm run seed` |
| Nothing is running anymore | Start again with `npm run dev` |

---

## 9. Summary

| Action | Command |
| --- | --- |
| Start MongoDB | `brew services start mongodb-community@8.0` |
| Stop MongoDB | `brew services stop mongodb-community@8.0` |
| Start frontend + backend | `npm run dev` (from `mern/`) |
| Stop frontend + backend | `Ctrl + C` |
| Start backend only | `cd server && npm run dev` |
| Start frontend only | `cd client && npm run dev` |
| Build frontend | `npm run build` (from `mern/`) |
| Production server | `npm start` (from `mern/`, `NODE_ENV=production`) |
| Stop any server | `Ctrl + C` |
| Admin login | `admin@gmail.com` / `aadi123` |
| Admin panel | `http://localhost:5173/admin` |
