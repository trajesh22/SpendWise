# SpendWise – Smart Expense Tracker

SpendWise is a full-stack MERN application that helps users manage their personal finances by tracking income and expenses in one place.

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Add, edit and delete transactions
- Categorize income and expenses
- Calculate total balance, income and expenses
- Visual financial analytics using Pie and Bar charts
- Responsive dashboard design
- MongoDB database integration

## Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- Recharts
- Lucide React
- CSS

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
│   ├── .env
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd SpendWise
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login a user |
| GET | /api/transactions | Get transactions |
| POST | /api/transactions | Add transaction |
| PUT | /api/transactions/:id | Update transaction |
| DELETE | /api/transactions/:id | Delete transaction |

Transaction endpoints require JWT authentication.

## Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected routes require valid authentication.
- User transactions are associated with their account.
- Environment variables are excluded from Git.

## Future Improvements

- Monthly expense reports
- Budget planning and alerts
- Downloadable financial reports
- Advanced filtering and search
- Dark mode

## Author

**Rajesh Telagamsetti**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/trajesh22

LinkedIn: https://www.linkedin.com/in/telagamsetti-rajesh-7a1822293?utm_source=share_via&utm_content=profile&utm_medium=member_android
