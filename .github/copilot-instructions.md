<!-- Vivek Mens Parlour - Salon Appointment Booking System -->

## Project Setup Checklist

This is a complete full-stack salon appointment booking system with:
- React frontend with Tailwind CSS
- Node.js/Express backend
- MongoDB database
- JWT admin authentication
- Real-time appointment management

## Setup Instructions

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Configure Backend
- Copy `backend/.env.example` to `backend/.env`
- Add MongoDB URI
- Set JWT secret and admin credentials

### 3. Start MongoDB
Ensure MongoDB is running on your system

### 4. Run Development Servers
```bash
npm run dev
```

Frontend: http://localhost:3000
Backend: http://localhost:5000

### 5. Default Admin Login
- Email: admin@salon.com
- Password: Admin@123

## Key Files

- **Backend Server:** `backend/server.js`
- **Frontend App:** `frontend/src/App.js`
- **Database Models:** `backend/models/`
- **API Routes:** `backend/routes/`
- **Frontend Pages:** `frontend/src/pages/`
- **Documentation:** `README.md` and `.github/SETUP.md`

## Features

✅ Customer registration with mobile number
✅ Real-time appointment booking
✅ Available time slots calculation
✅ Service management
✅ Admin dashboard with analytics
✅ Appointment management
✅ Beautiful responsive UI
✅ Smooth animations and notifications

## Production Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the build folder
```

### Backend (Render/Railway/Heroku)
- Set environment variables
- Deploy from GitHub repository
- Update MongoDB connection to production database

---

For detailed setup and troubleshooting, see `.github/SETUP.md`
