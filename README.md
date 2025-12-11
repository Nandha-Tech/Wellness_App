
# Lernevo Wellness · Full-Stack Demo (MERN)

This project is a small but realistic MERN implementation of the Lernevo Wellness interview task.

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- **Frontend**: React (Vite), Axios, React Router

It covers:

- Role-based auth (USER / TRAINER / ADMIN)
- Programs creation and assignment
- Goals & progress tracking
- REST-based 1:1 messaging
- Simple admin metrics dashboard

## How to Run

### Backend

1. Open a terminal:

   ```bash
   cd backend
   npm install
   ```

2. Create a `.env` file in `backend/` (you can copy from `.env.example`):

   ```env
   MONGO_URI=mongodb://localhost:27017/lernevo
   JWT_SECRET=supersecretkey_change_me
   PORT=5000
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

The API will be on: `http://localhost:5000`.

### Frontend

1. Open another terminal:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. Open the URL printed by Vite (usually `http://localhost:5173`).

Make sure the backend is running first.

## Quick Demo Flow

1. **Register accounts** using the login screen:
   - Create a USER
   - Create a TRAINER
   - Create an ADMIN

2. **Login as TRAINER**:
   - (Optional) Use Postman to create programs via `POST /programs`.
   - Use the Trainer dashboard to view mock clients and assign a program.

3. **Login as USER**:
   - Open the User dashboard.
   - See assigned programs.
   - Create goals and update status/progress.

4. **Login as USER and TRAINER** in two different browsers:
   - Go to the Messages page.
   - Start a conversation (fully REST-based messaging).

5. **Login as ADMIN**:
   - Open the Admin dashboard.
   - See platform stats: total users, trainers, programs, messages, completed goals.

## How to Explain This Project in an Interview

You can describe it like this (in your own words):

> "For the Lernevo assignment, I implemented a mini wellness platform on the MERN stack. I focused on clean backend architecture and a thin, functional frontend that demonstrates all the core flows they requested."

Then briefly walk through:

- Why you chose MERN (familiar, fast to prototype, matches Node + Mongo from spec).
- How you modelled data: users, programs, user_programs, goals, messages.
- How you secured APIs with JWT and role-based middleware.
- How the UI lets each role (USER, TRAINER, ADMIN) see only what they should.
- What you would improve with more time (real trainer-client mapping, validations, richer UI, tests, API docs).

This shows you understand both the requirements and the engineering trade-offs.
