
# SpendWise – Smart Expense Tracker

SpendWise is a full-stack expense tracking application built using the MERN stack. It helps users manage their income and expenses, monitor their balance, and visualize their financial activity through interactive charts.

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Add, edit, and delete transactions
- Categorize income and expenses
- Dashboard with balance, income, and expense summaries
- Interactive charts for financial analysis
- MongoDB database integration
- Responsive user interface

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- Recharts
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
SpendWise/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── screenshots/
│   ├── Screenshot 2026-12-19 161357.png
│   ├── Screenshot 2026-12-19 161402.png
│   ├── Screenshot 2026-12-19 161408.png
│   ├── Screenshot 2026-12-19 161414.png
│   ├── Screenshot 2026-12-19 161418.png
│   └── Screenshot 2026-12-19 161633.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/trajesh22/SpendWise.git
cd SpendWise
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/transactions` | Get transactions |
| POST | `/api/transactions` | Add transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |

Transaction endpoints require JWT authentication.

## Screenshots

### Application Screenshot 1

![SpendWise Screenshot 1](screenshots/Screenshot%202026-12-19%20161357.png)

### Application Screenshot 2

![SpendWise Screenshot 2](screenshots/Screenshot%202026-12-19%20161402.png)

### Application Screenshot 3

![SpendWise Screenshot 3](screenshots/Screenshot%202026-12-19%20161408.png)

### Application Screenshot 4

![SpendWise Screenshot 4](screenshots/Screenshot%202026-12-19%20161414.png)

### Application Screenshot 5

![SpendWise Screenshot 5](screenshots/Screenshot%202026-12-19%20161418.png)

### Application Screenshot 6

![SpendWise Screenshot 6](screenshots/Screenshot%202026-12-19%20161633.png)

## Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes verify user identity.
- User transactions are associated with their accounts.
- Environment variables are used for sensitive configuration.
- `.env` files and `node_modules` are excluded from Git.

## Future Improvements

- Monthly spending reports
- Budget planning
- Export transactions to CSV
- Enhanced analytics
- Deployment to cloud hosting

## Author

**Rajesh Telagamsetti**

GitHub: https://github.com/trajesh22

Project: https://github.com/trajesh22/SpendWise
