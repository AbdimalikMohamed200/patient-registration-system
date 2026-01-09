# Patient Registration API (Express + MySQL + JWT)

A simple, understandable CRUD API for patient registration with authentication.

## 1) Requirements
- Node.js 18+
- MySQL 8+ (or MariaDB)
- Postman (optional)

## 2) Setup
1. Create DB + tables:
   - Open `sql/schema.sql` and run it in MySQL.

2. Configure environment:
   - Copy `.env.example` to `.env` and set values.

3. Install & run:
```bash
npm install
npm run dev
```

Server runs on: `http://localhost:4000`

## 3) Auth flow
- Register a user: `POST /api/auth/register`
- Login: `POST /api/auth/login`
- Copy the token and use it as:
  `Authorization: Bearer <TOKEN>`

## 4) Endpoints

### Auth
- `POST /api/auth/register` (public)
- `POST /api/auth/login` (public)
- `GET /api/auth/me` (protected)

### Patients (protected)
- `POST /api/patients`
- `GET /api/patients`
- `GET /api/patients/:id`
- `PUT /api/patients/:id`
- `DELETE /api/patients/:id`

## 5) Sample requests

### Register
POST `/api/auth/register`
```json
{ "name": "Admin", "email": "admin@test.com", "password": "123456", "role": "admin" }
```

### Login
POST `/api/auth/login`
```json
{ "email": "admin@test.com", "password": "123456" }
```

### Create patient (with Bearer token)
POST `/api/patients`
```json
{
  "full_name": "Ali Ahmed",
  "gender": "male",
  "age": 28,
  "phone": "0612345678",
  "address": "Mogadishu",
  "diagnosis": "Flu"
}
```
