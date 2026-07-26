# Vivek Mens Parlour - Development Setup Guide

## Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB running locally or connection string ready
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm run install-all
```

2. **Configure Backend**
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB connection string and JWT secret
```

3. **Start MongoDB**
Make sure MongoDB service is running on your system.

4. **Run Development Servers**
```bash
npm run dev
```

This will start both backend (port 5000) and frontend (port 3000).

### Alternative: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Default Admin Credentials
- **Email:** admin@salon.com
- **Password:** Admin@123

## Project Structure

```
Vivek Mens Parlour/
├── backend/               # Node.js + Express API
│   ├── config/           # Database configuration
│   ├── controllers/      # Business logic
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API endpoints
│   ├── middleware/       # Auth, error handling
│   ├── utils/            # Helper functions
│   └── server.js         # Entry point
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API calls
│   │   ├── context/      # State management
│   │   ├── styles/       # Tailwind CSS
│   │   └── App.js        # Main component
│   └── public/           # Static files
└── README.md             # Documentation
```

## Key Features Implemented

### Customer Features
✅ No email/password registration - Mobile number based
✅ Registration form (Name, Mobile, Gender, Age)
✅ Real-time appointment booking
✅ Available 20-minute time slots
✅ Multiple service selection
✅ Auto-calculated total price
✅ Booking confirmation with unique ID
✅ My Appointments page
✅ Beautiful home page with gallery

### Admin Features
✅ JWT-based secure login
✅ Comprehensive dashboard
✅ Real-time statistics and charts
✅ Appointment management
✅ Customer management
✅ Service management (CRUD)
✅ Revenue tracking
✅ Booking analytics

## API Endpoints

### Customer Routes
- `POST /api/customers/register` - Register customer
- `GET /api/customers/:mobileNumber` - Get customer
- `GET /api/appointments/slots/:date/:serviceId` - Available slots
- `POST /api/appointments/create` - Book appointment
- `GET /api/appointments/customer/:mobileNumber` - My appointments
- `GET /api/services` - Get all services

### Admin Routes
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/analytics/bookings` - Booking analytics
- `GET /api/appointments/admin/all` - All appointments
- `PUT /api/appointments/admin/:id` - Update appointment
- `GET /api/admin/services` - Manage services
- `POST /api/admin/services/create` - Create service
- `PUT /api/admin/services/:id` - Update service
- `DELETE /api/admin/services/:id` - Delete service

## Technology Stack

### Frontend
- React 18
- Tailwind CSS
- React Router v6
- Axios
- React Hot Toast
- Recharts
- Lucide React Icons

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs (Password hashing)

## Testing

### Test the booking flow:
1. Go to http://localhost:3000
2. Click "Book Appointment"
3. Fill registration form
4. Select services
5. Choose date and time
6. Confirm booking

### Test admin features:
1. Go to http://localhost:3000/admin
2. Login with credentials above
3. View dashboard statistics
4. Manage appointments

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Verify database name is correct

### Port Already in Use
- Backend: Change PORT in `.env` file
- Frontend: Set port in `.env` with `PORT=3001`

### CORS Error
- Ensure frontend URL matches CORS config in backend
- Update `FRONTEND_URL` in backend `.env`

## Build for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
npm start
```

## Support

For issues or questions, please refer to the backend console logs and browser developer tools for detailed error information.

---

**Built with ❤️ using React, Node.js, and MongoDB**
