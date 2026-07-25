# LeadDesk Mini

A full-stack Lead Management System built for the Digital Heroes internship training task. Visitors submit inquiries through a public landing page; an authenticated admin dashboard lets the team track, filter, and act on every lead from first contact to close.

**Built for Digital Heroes Training Task** — [digitalheroesco.com](https://digitalheroesco.com)

---

## Overview

LeadDesk Mini solves a simple but common problem: lead forms that dump submissions into an inbox and nowhere else. Every submission here is validated on both client and server, stored as a structured record in MongoDB, and surfaced in a searchable, filterable admin dashboard — with a full status pipeline (`New → Contacted → Closed`) so nothing gets lost.

## Features

**Public site**
- Modern dark-themed landing page (hero, services, why-choose-us, testimonials, FAQ, footer)
- Lead capture form with client-side (React Hook Form) and server-side (express-validator) validation
- Toast feedback, duplicate-submission prevention, and rate limiting on the submission endpoint

**Admin dashboard**
- JWT-protected `/admin` route, no hardcoded credentials
- Live stats: total / new / contacted / closed leads
- Search by name or email, filter by status, paginated table
- One-click status toggle and delete (with confirmation modal)
- Loading and empty states, responsive layout

**Security**
- JWT authentication with bcrypt-hashed passwords
- Centralized error handling and input validation
- `helmet`, `cors`, rate limiting, and NoSQL-injection sanitization

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Axios, TailwindCSS, Framer Motion, React Hook Form, React Hot Toast, Lucide React |
| Backend | Node.js, Express.js, MongoDB Atlas, Mongoose |
| Security | JWT, bcryptjs, helmet, cors, express-validator, express-rate-limit, express-mongo-sanitize |
| Deployment | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

## Folder Structure

```
leaddesk-mini/
├── backend/
│   ├── config/         # env validation, DB connection
│   ├── controllers/     # request handlers
│   ├── middleware/      # auth, error handling, rate limiting
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express routers
│   ├── validators/       # express-validator chains
│   ├── utils/             # ApiError, ApiResponse, asyncHandler
│   ├── seed/              # one-time admin-creation script
│   └── server.js
└── frontend/
    └── src/
        ├── components/     # landing/, forms/, admin/, ui/
        ├── layout/           # PublicLayout, AdminLayout
        ├── pages/             # LandingPage, admin/LoginPage, admin/DashboardPage
        ├── hooks/              # useAuth, useLeads
        ├── context/            # AuthContext
        ├── services/           # api.js, auth.service.js, lead.service.js
        ├── utils/               # shared validation rules
        └── routes/              # ProtectedRoute
```

## Installation

### Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (or local MongoDB instance)

### Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm run seed:admin     # creates the first admin account from ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev            # starts on http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env   # set VITE_API_URL
npm run dev            # starts on http://localhost:5173
```

## Environment Variables

**backend/.env**
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/leaddesk
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@digitalheroesco.com
ADMIN_PASSWORD=change_this_before_running_seed
```

**frontend/.env**
```env
VITE_API_URL=http://localhost:5000/api
```

## Deployment Guide

1. **MongoDB Atlas** — create an M0 cluster, add a DB user, allow network access, copy the connection string.
2. **Backend → Render** — new Web Service, root directory `backend`, build `npm install`, start `npm start`. Add all backend env vars above (with `NODE_ENV=production`).
3. **Frontend → Vercel** — new project, root directory `frontend`, framework preset Vite. Set `VITE_API_URL` to the deployed Render URL + `/api`.
4. Go back to Render and set `CLIENT_URL` to the deployed Vercel URL, then redeploy — required for CORS to allow the frontend through.
5. Run `npm run seed:admin` locally once, pointed at the production `MONGO_URI`, to create the live admin account.

## API Documentation

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Authenticate admin, returns JWT |
| GET | `/api/auth/me` | Private | Get current authenticated admin |
| POST | `/api/auth/logout` | Private | Logout (client discards token) |
| POST | `/api/leads` | Public | Submit a new lead |
| GET | `/api/leads` | Private | List leads (search, status filter, pagination) |
| GET | `/api/leads/:id` | Private | Get a single lead |
| PUT | `/api/leads/:id` | Private | Update a lead's status |
| DELETE | `/api/leads/:id` | Private | Delete a lead |
| GET | `/api/dashboard` | Private | Dashboard stats + recent leads |
| GET | `/api/health` | Public | Health check |

All responses follow a consistent shape: `{ success, data, message }` on success, `{ success, message, errors }` on failure.

## Authentication Flow

1. Admin logs in with email/password → server compares the password against a bcrypt hash.
2. On success, server signs a JWT (`{ id: adminId }`) and returns it.
3. Client stores the token and attaches it as `Authorization: Bearer <token>` on every subsequent request via an Axios interceptor.
4. Protected routes run a `protect` middleware that verifies the token **and** re-confirms the admin still exists in the database before allowing the request through.
5. A 401 response anywhere triggers an automatic client-side logout and redirect to `/admin/login`.

## Database Schema

**Lead**
```
{
  name: String (required),
  email: String (required, validated),
  budget: String (enum: <$1k, $1k-$5k, $5k-$10k, $10k+),
  message: String (required, 10-1000 chars),
  status: String (enum: New, Contacted, Closed; default New),
  createdAt: Date,
  updatedAt: Date
}
```

**Admin**
```
{
  email: String (required, unique),
  password: String (required, bcrypt-hashed, select: false),
  createdAt: Date,
  updatedAt: Date
}
```

## Future Improvements

- Token blocklist for true server-side logout / multi-device session revocation
- Email notifications to the team on new lead submission (Nodemailer)
- CSV export of filtered leads from the dashboard
- Lead detail drawer/modal with internal notes and activity log
- Role-based access if the team grows beyond a single admin
- Automated tests (Jest + Supertest for the API, React Testing Library for the frontend)

## AI Disclosure

AI assistance (Claude) was used to help scaffold the project's architecture, generate boilerplate for repetitive patterns (CRUD controllers, validators, reusable UI components), and review security decisions such as JWT handling and input sanitization. All code was reviewed, and the specific design tradeoffs are documented inline and in this README.
