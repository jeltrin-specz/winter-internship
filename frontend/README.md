# Student Management System

A full-stack student directory with a React/Vite frontend and an Express/MongoDB backend. Students can be added, viewed, edited, and assigned a profile image through Cloudinary.

## Features

- Create, read, and update student records
- Filter the directory to records with the `student` role
- Upload profile images up to 5 MBac
- Preview local images before saving
- Store student records in MongoDB
- Store uploaded images in Cloudinary
- Refresh the student directory
- Delete remains disabled until API authentication is implemented

## Tech stack

- Frontend: React 19, Vite, Axios
- Backend: Node.js, Express 5, Mongoose
- Database: MongoDB
- Image storage: Cloudinary
- Upload handling: Multer

## Project structure

```text
studentmanagement_mongodb/
├── backend/
│   ├── server.js
│   ├── routes/UserRoute.js
│   ├── models/UserModel.js
│   ├── middlewares/
│   └── config/cloudinary.js
└── frontend/
    └── src/
        ├── App.jsx
        └── App.css
```

## Prerequisites

- Node.js and npm
- A MongoDB connection string
- A Cloudinary account

## Backend setup

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/studentmanagement
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API is available at `http://localhost:5000`. A server status response is available at `http://localhost:5000/`.


## Frontend setup

Create `frontend/.env` if the API URL differs from the default:

```env
VITE_API_URL=http://localhost:5000/api/users
```

Install dependencies and start Vite:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, typically `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/users` | Get all users |
| `GET` | `/api/users/:id` | Get a user by ID |
| `POST` | `/api/users` | Create a student or admin record |
| `PUT` | `/api/users/:id` | Update a record |
| `DELETE` | `/api/users/:id` | Protected delete operation |

Both `/api/user` and `/api/users` are mounted by the backend.

For create and update requests, send `multipart/form-data`. Supported fields are:

- `name` (required)
- `email` (required and unique)
- `age` (required)
- `role` (`student` or `admin`)
- `image` (optional, max 5 MB)

## Current delete limitation

The frontend disables deletion because the backend delete middleware currently reads `role` from `req.body`. The browser delete request does not have an authentication mechanism or an established admin login flow, so the role check cannot be satisfied safely. Add a real authentication and authorization flow before enabling delete operations.

## Scripts

### Backend

- `npm run dev` — start with Nodemon
- `npm start` — start with Node

### Frontend

- `npm run dev` — start Vite
- `npm run build` — create a production build
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build
