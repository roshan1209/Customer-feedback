# Customer Feedback App

A full-stack **Customer Feedback System** built with **React (frontend)** and **Node.js + Express + MySQL (backend)**.  
This application allows customers to submit feedback, including personal info, purchase details, ratings, and signature. The feedback is stored in a MySQL database.  

---

## Features

- Multi-step feedback form
- Signature capture using **react-signature-canvas**
- Validation on all fields
- Persistent form state with **Redux + localStorage**
- Backend API with **Node.js + Express**
- MySQL database integration
- Admin view to see all submitted feedback

---

## Project Structure

### Backend
- `server.js` – Entry point for Express server
- `routes/feedback.js` – Feedback API routes
- `models/` – Database models
- `controllers/` – API logic
- `.env` – Environment variables (ignored in Git)

### Frontend
- `src/components/` – React components for each step of the feedback form
- `src/features/feedback/feedbackSlice.js` – Redux slice for feedback state
- `src/service/api.js` – Axios API setup
- `.env` – Frontend environment variables (ignored in Git)

---

## Environment Setup

### Backend

Create a `.env` file in the backend folder with:

```env
PORT=3000
DB_HOST=host
DB_USER=user_name
DB_PASS=your_password
DB_NAME=db_name
```

### Frontend

Create a `.env` file in the frontend folder with:

```env
VITE_API_BASE_URL=api_url
```

---

## Install Dependencies and Run

### Backend

```
cd backend
npm install
npm run dev
```
### Frontend

```
cd frontend
npm install
npm run dev
```
---

## Admin View endpoint

```path
domain/admin
```
---

