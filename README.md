# Med Notes Ad Hub Backend

## Setup

1. Copy `.env.example` to `.env` and fill in your MongoDB URI and JWT secret.
2. Run `npm install` in the `server` folder.
3. Start the server:
   - Development: `npm run dev`
   - Production: `npm start`

## API Endpoints

- `POST /api/auth/signup` — Register a new user
- `POST /api/auth/signin` — Login and get JWT token

## Tech Stack
- Node.js
- Express
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs for password hashing

## Example .env
```
MONGO_URI=mongodb://localhost:27017/mednotes
JWT_SECRET=your_jwt_secret_here
PORT=5000
```
