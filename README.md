<<<<<<< HEAD
# Vivek Mens Parlour - Salon Appointment Booking System

A modern, premium salon appointment booking system built with React, Tailwind CSS, Node.js, Express, and MongoDB.

## 🚀 Features

### Customer Features
- ✅ Quick registration (Name, Mobile, Gender, Age)
- ✅ Browse services with dynamic pricing
- ✅ Real-time appointment booking with available time slots
- ✅ Multiple service selection with total price calculation
- ✅ Booking confirmation with appointment details
- ✅ View all appointments by mobile number
- ✅ Beautiful home page with hero section, reviews, and gallery

### Admin Features
- ✅ Secure JWT-based login
- ✅ Comprehensive dashboard with analytics
- ✅ Appointment management (confirm, complete, cancel)
- ✅ Customer management
- ✅ Service management (CRUD operations)
- ✅ Real-time slot availability checking
- ✅ Revenue tracking and statistics

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

## 🛠️ Installation

### 1. Clone or setup the project
```bash
cd "Vivek Mens Parlour"
```

### 2. Install all dependencies
```bash
npm run install-all
```

### 3. Configure environment variables

#### Backend Configuration
```bash
cd backend
cp .env.example .env
```

Edit `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/salon-booking
JWT_SECRET=your_secure_jwt_secret_key
ADMIN_EMAIL=admin@salon.com
ADMIN_PASSWORD=Admin@123
NODE_ENV=development
```

### 4. Start MongoDB
```bash
mongod
```

### 5. Run development servers

#### Option A: Run both frontend and backend concurrently
```bash
npm run dev
```

#### Option B: Run separately

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend (in a new terminal):**
```bash
cd frontend
npm start
```

## 📁 Project Structure

```
Vivek Mens Parlour/
├── backend/
│   ├── models/                 # MongoDB schemas
│   ├── routes/                 # API endpoints
│   ├── controllers/            # Business logic
│   ├── middleware/             # Auth, validation
│   ├── config/                 # Database config
│   ├── server.js              # Entry point
│   └── .env.example           # Environment template
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── context/           # Context providers
│   │   ├── hooks/             # Custom hooks
│   │   ├── styles/            # Tailwind styles
│   │   └── App.js             # Main App component
│   ├── public/                # Static assets
│   └── package.json
└── README.md
```

## 🔐 API Endpoints

### Customer Routes
- `POST /api/customers/register` - Register new customer
- `GET /api/appointments/:mobile` - Get customer appointments
- `GET /api/slots/:date/:serviceId` - Get available time slots
- `POST /api/appointments` - Create new appointment
- `GET /api/services` - Get all services

### Admin Routes
- `POST /api/admin/login` - Admin login
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/appointments` - All appointments
- `PUT /api/admin/appointments/:id` - Update appointment status
- `GET /api/admin/customers` - All customers
- `GET /api/admin/services` - Manage services
- `POST /api/admin/services` - Create service
- `PUT /api/admin/services/:id` - Update service
- `DELETE /api/admin/services/:id` - Delete service

## 🎨 Tech Stack

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Recharts** - Charts and analytics
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 🚀 Deployment

### Backend Deployment (Vercel/Render/Heroku)
1. Push code to GitHub
2. Connect to deployment platform
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `build` folder
3. Configure API endpoint in production

## 📱 Features in Detail

### Appointment Booking Flow
1. Customer registers with mobile number
2. Selects booking date
3. Sees available 20-minute slots in real-time
4. Selects services from dynamic list
5. System calculates total price
6. Confirms booking
7. Receives booking confirmation with ID

### Admin Dashboard
- Today's appointments count
- Revenue statistics
- Customer analytics
- Service performance
- Booking trends (charts)

### Service Management
- Add/Edit/Delete services
- Enable/Disable services
- Dynamic pricing
- Service duration configuration

## 🤝 Contributing

This is a single-developer project. For modifications or improvements, please ensure code follows the existing style and patterns.

## 📄 License

ISC

## 📧 Support

For issues or questions, please contact the development team.

---

**Built with ❤️ for Vivek Mens Parlour**
=======
# vivek-mens-parlour
>>>>>>> c59dd487d2ff7e3dc5cbcd3426d474b81e4976c7
