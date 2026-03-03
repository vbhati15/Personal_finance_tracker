# 📊 MERN Expense Tracker

A simple and clean **Expense Tracking Web App** built using the **MERN Stack**.  
Track income, expenses, categories, and monthly totals with an easy dashboard.

---

## 🚀 Features
- Add, edit & delete transactions  
- Category-wise tracking  
- Total income vs expense overview  
- Simple and responsive UI  
- REST API backend (Node + Express)  
- MongoDB database using Mongoose  

---

## 🛠 Tech Stack
- **Frontend:** React.js  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Others:** Axios, Mongoose  

---
## ⚙️ Run Locally
Quick start (run both servers):
```
# 1. Install dependencies
cd backend
npm install

cd ../frontend
npm install
```

`# 2. Start both servers (open two terminals)`
```
# Terminal 1: start backend
cd backend
npm run dev

# Terminal 2: start frontend
cd frontend
npm start
```

Or from the project root (optional) you can run both servers concurrently using the provided npm script:
```
cd Expense-Tracker-Mern-main
npm install # to install the root dev dependency 'concurrently'
npm run dev
```

Note: If port 3000 is already taken you will need to close the process or run the frontend on another port.

1) Install dependencies
```
cd backend
npm install

cd ../frontend
npm install
```
2) Configure environment variables
- Backend: copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` (use your Atlas URI or a local MongoDB connection)
- Frontend (optional): copy `frontend/.env.example` to `frontend/.env` and set `REACT_APP_API_URL` to `http://localhost:4000` to use a local backend
```
# Example backend .env
MONGO_URI=<YOUR_MONGO_URI>
PORT_NO=4000

# Example frontend .env (optional)
REACT_APP_API_URL=http://localhost:4000
```
3) Start the backend (you can use auto-reload for development)
```
cd backend
npm run dev   # use `npm start` for production
```
4) Start the frontend (in another terminal)
```
cd frontend
npm start
```
