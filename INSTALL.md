# 🚀 How to Run Vivek Mens Parlour

## ⚡ Quick Start (Recommended)

### Method 1: Run Backend & Frontend Separately (Best for Development)

**Terminal 1 - Start Backend:**
```bash
cd "C:\Users\Admin\Desktop\Vivek Mens Parlour\backend"
npm install
npm run dev
```

**Terminal 2 - Start Frontend:**
```bash
cd "C:\Users\Admin\Desktop\Vivek Mens Parlour\frontend"
npm install
npm start
```

### Method 2: Run Both Together

```bash
cd "C:\Users\Admin\Desktop\Vivek Mens Parlour"
npm install
npm run install-all
npm run dev
```

---

## 📋 Step-by-Step Installation

### Step 1: Navigate to Project
```bash
cd "C:\Users\Admin\Desktop\Vivek Mens Parlour"
```

### Step 2: Install Root Dependencies
```bash
npm install
```

### Step 3: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 4: Setup Backend Environment
```bash
# Windows Command Prompt or PowerShell
copy .env.example .env
```

Edit `backend/.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/salon-booking
JWT_SECRET=your_super_secret_jwt_key_change_in_production
ADMIN_EMAIL=admin@salon.com
ADMIN_PASSWORD=Admin@123
NODE_ENV=development
```

### Step 5: Start MongoDB
Make sure MongoDB is running:
```bash
mongod
```

Or if MongoDB is installed as a service, it should auto-start.

### Step 6: Start Backend Server
```bash
# From backend directory
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running on port 5000
```

### Step 7: Install Frontend Dependencies (New Terminal)
```bash
cd "C:\Users\Admin\Desktop\Vivek Mens Parlour\frontend"
npm install
```

### Step 8: Start Frontend
```bash
npm start
```

Frontend will open at http://localhost:3000

---

## ✅ Verification Checklist

- [ ] MongoDB is running
- [ ] Backend running on http://localhost:5000
  - Test: http://localhost:5000/api/health
- [ ] Frontend running on http://localhost:3000
- [ ] You can see the home page with salon info

---

## 🔑 Default Admin Login

When you access http://localhost:3000/admin

- **Email:** admin@salon.com
- **Password:** Admin@123

---

## 🐛 Troubleshooting

### Issue: `concurrently not found`
```bash
# Run from project root
npm install concurrently --save-dev
```

### Issue: MongoDB Connection Error
```bash
# Make sure MongoDB is running
# Windows: Open Command Prompt/PowerShell and run:
mongod

# Or check if service is running
Get-Service MongoDB
```

### Issue: Port Already in Use
```bash
# Backend: Edit backend/.env and change PORT
PORT=5001

# Frontend: Edit frontend/.env.local
REACT_APP_API_URL=http://localhost:5001/api
```

### Issue: `node_modules` Issues
```bash
# Delete node_modules and reinstall
rm -r backend/node_modules
rm -r frontend/node_modules
npm run install-all
```

---

## 📱 Test the Application

1. Go to http://localhost:3000
2. Click "Book Appointment"
3. Fill registration (Name, Mobile, Gender, Age)
4. Select services
5. Choose date and time
6. Confirm booking
7. View your appointment

---

## 🔐 Admin Features

Login at http://localhost:3000/admin with demo credentials above

Features:
- Dashboard with statistics
- View all appointments
- Manage services
- Customer analytics
- Revenue tracking
- Booking trends

---

## 🛑 Stop Servers

- Press `Ctrl + C` in terminal running the server

---

**All set! Enjoy your salon booking system! 🎉**
