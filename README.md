# 🚗 Vehicle Booking System

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.x-green.svg)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-lightgrey.svg)](https://expressjs.com/)
[![JWT](https://img.shields.io/badge/JWT-Authentication-orange.svg)](https://jwt.io/)

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) application for managing vehicle service bookings with modern UI and comprehensive admin dashboard.

## ✨ Features

### 👤 Customer Features
- **📝 Online Booking Form**: Submit service requests with customer details, vehicle information, and preferred service time
- **🔧 Service Selection**: Choose from available service categories
- **✅ Booking Confirmation**: View detailed booking confirmation with all submitted information
- **📱 Responsive Design**: Mobile-friendly interface with modern UI

### 👨‍💼 Admin Features
- **🔐 Secure Login**: JWT-based authentication for admin access
- **📊 Dashboard Overview**: View key metrics including total bookings, pending approvals, completed services, and daily bookings
- **📋 Booking Management**: View all customer bookings with advanced filtering by status and date
- **🔄 Status Updates**: Change booking status (Pending → Approved → Completed/Rejected)
- **⚙️ Service Management**: Add and manage service categories
- **📈 Recent Bookings Table**: Quick overview of recent bookings on dashboard

## 🛠️ Tech Stack

### Frontend
- **⚛️ React.js** - UI library with hooks and modern patterns
- **🎨 Tailwind CSS** - Utility-first CSS framework for responsive design
- **🔗 React Router** - Client-side routing
- **📡 Axios** - HTTP client for API calls
- **🔔 React Toastify** - User notification system

### Backend
- **🟢 Node.js** - JavaScript runtime
- **🚀 Express.js** - Web application framework
- **🍃 MongoDB** - NoSQL database
- **📚 Mongoose** - MongoDB object modeling
- **🔑 JWT** - JSON Web Token authentication
- **🔒 Bcrypt** - Password hashing

### Development Tools
- **📦 npm** - Package management
- **🐙 Git** - Version control
- **📝 ESLint** - Code linting

## 📸 Screenshots

### Customer Interface
- **Home Page**: Service overview and booking initiation
- **Booking Form**: Customer details and service selection
- **Confirmation Page**: Booking summary and details

### Admin Interface
- **Login Page**: Secure admin authentication
- **Dashboard**: Metrics overview and recent bookings
- **Booking Management**: Full booking list with status controls
- **Service Management**: Add and manage service categories

## 📁 Project Structure

```
vehicle-booking-system/
├── 📂 backend/
│   ├── 📂 controllers/
│   │   ├── authController.js      # Authentication logic
│   │   ├── bookingController.js   # Booking CRUD operations
│   │   └── serviceController.js   # Service category management
│   ├── 📂 models/
│   │   ├── Booking.js            # Booking schema
│   │   ├── ServiceCategory.js    # Service schema
│   │   └── User.js               # Admin user schema
│   ├── 📂 routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── bookings.js           # Booking routes
│   │   └── services.js           # Service routes
│   ├── 📂 middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── 📂 config/
│   │   └── database.js           # MongoDB connection
│   ├── server.js                 # Express server setup
│   ├── seed.js                   # Database seeding script
│   ├── package.json
│   └── .env                      # Environment variables
├── 📂 frontend/
│   ├── 📂 src/
│   │   ├── 📂 components/
│   │   │   ├── BookingForm.js        # Customer booking form
│   │   │   ├── BookingConfirmation.js # Booking success page
│   │   │   ├── Login.js              # Admin login form
│   │   │   └── AdminDashboard.js     # Admin dashboard
│   │   ├── 📂 pages/
│   │   │   ├── Home.js               # Landing page
│   │   │   ├── Booking.js            # Booking page wrapper
│   │   │   ├── AdminLogin.js         # Admin login page
│   │   │   └── AdminDashboard.js     # Admin dashboard page
│   │   ├── 📂 context/
│   │   │   └── AuthContext.js        # Authentication state
│   │   ├── 📂 api/
│   │   │   ├── api.js                # Axios configuration
│   │   │   └── index.js              # API service layer
│   │   ├── App.js                    # Main app component
│   │   ├── index.js                  # React entry point
│   │   └── index.css                 # Global styles & Tailwind
│   ├── 📂 public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── .gitignore
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - Get all bookings (admin only)
- `GET /api/bookings/:id` - Get specific booking
- `PUT /api/bookings/:id/status` - Update booking status
- `DELETE /api/bookings/:id` - Delete booking

### Services
- `GET /api/services` - Get all service categories
- `POST /api/services` - Add new service category (admin only)

## 🚀 Quick Start

### Prerequisites
- ✅ Node.js (v16 or higher) - [Download here](https://nodejs.org/)
- ✅ MongoDB (local or Atlas) - [Download here](https://www.mongodb.com/try/download/community)
- ✅ Git - [Download here](https://git-scm.com/)

### One-Command Setup (Windows)
```bash
# Clone the repository
git clone https://github.com/yourusername/vehicle-booking-system.git
cd vehicle-booking-system

# Setup backend
cd backend
npm install
# Create .env file with your MongoDB URI and JWT secret

# Setup frontend
cd ../frontend
npm install

# Start both servers (in separate terminals)
# Terminal 1 - Backend:
cd backend && npm start

# Terminal 2 - Frontend:
cd frontend && npm start
```

## 📋 Detailed Installation & Setup

### 🔧 MongoDB Setup

**Option 1: Local MongoDB**
```bash
# Windows (PowerShell as Administrator)
net start MongoDB

# macOS with Homebrew
brew services start mongodb/brew/mongodb-community

# Linux
sudo systemctl start mongod
```

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get connection string and whitelist your IP

### ⚙️ Environment Configuration

Create `.env` file in the `backend` directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/vehicle_booking
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vehicle_booking

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# Server
PORT=5000
NODE_ENV=development
```

### 🔨 Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Seed database with sample data
npm run seed

# Start development server
npm run dev
# OR for production:
npm start
```

### 🎨 Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

## 🌐 Usage

### 👤 For Customers
1. **🏠 Visit Homepage**: Open `http://localhost:3000`
2. **📝 Fill Booking Form**: Enter your details and select service
3. **✅ Submit & Confirm**: Receive booking confirmation

### 👨‍💼 For Admins
1. **🔐 Login**: Navigate to `http://localhost:3000/admin/login`
   - Username: `admin`
   - Password: `admin123`
2. **📊 Dashboard**: View metrics and manage bookings
3. **🔄 Update Status**: Change booking statuses as needed
4. **⚙️ Manage Services**: Add new service categories

## 🔌 API Endpoints

### 🔐 Authentication
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

### 📅 Bookings
```http
# Create booking
POST /api/bookings

# Get all bookings (Admin only)
GET /api/bookings
Authorization: Bearer <jwt_token>

# Update booking status
PUT /api/bookings/:id/status
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "status": "Approved"
}

# Delete booking
DELETE /api/bookings/:id
Authorization: Bearer <jwt_token>
```

### 🔧 Services
```http
# Get all services
GET /api/services

# Add new service (Admin only)
POST /api/services
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "name": "Oil Change"
}
```

## 🗄️ Database Schema

### 📋 Booking Collection
```javascript
{
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  vehicleNumber: { type: String, required: true },
  serviceType: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Completed', 'Rejected'],
    default: 'Pending'
  },
  createdAt: { type: Date, default: Date.now }
}
```

### 👤 User Collection (Admin)
```javascript
{
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Hashed with bcrypt
  role: { type: String, default: 'admin' },
  createdAt: { type: Date, default: Date.now }
}
```

### ⚙️ ServiceCategory Collection
```javascript
{
  name: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
}
```

## 🚀 Deployment

### ☁️ Backend Deployment (Railway/Render)
1. **Railway**: Connect GitHub repo → Auto-deploy
2. **Render**: Connect repo → Set build command: `npm install` → Start: `npm start`
3. **Environment Variables**:
   ```
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_production_jwt_secret
   NODE_ENV=production
   ```

### 🌐 Frontend Deployment (Vercel/Netlify)
1. **Vercel**: Connect GitHub → Auto-deploy React app
2. **Netlify**: Connect repo → Build command: `npm run build` → Publish: `build`
3. **Environment Variables**: Set `REACT_APP_API_URL` for production API

## 🐛 Troubleshooting

### Common Issues

**❌ MongoDB Connection Error**
```bash
# Check if MongoDB is running
net start MongoDB  # Windows
brew services list  # macOS

# Verify connection string in .env
MONGODB_URI=mongodb://localhost:27017/vehicle_booking
```

**❌ Port Already in Use**
```bash
# Kill process on port 3000/5000
npx kill-port 3000 5000

# Or use different ports
PORT=3001 npm start  # Frontend
PORT=5001 npm start  # Backend
```

**❌ JWT Authentication Issues**
- Verify `JWT_SECRET` in `.env` matches between frontend/backend
- Check token expiration (default: 24 hours)
- Clear browser localStorage if needed

## 🤝 Contributing

1. **🍴 Fork** the repository
2. **🌿 Create** feature branch: `git checkout -b feature/amazing-feature`
3. **💾 Commit** changes: `git commit -m 'Add amazing feature'`
4. **📤 Push** to branch: `git push origin feature/amazing-feature`
5. **🔄 Open** Pull Request

## 📄 License

This project is licensed under the **MIT License**.

## 🙏 Acknowledgments

- **React** community for amazing documentation
- **MongoDB** for reliable database solutions
- **Tailwind CSS** for utility-first styling
- **Express.js** for robust backend framework

---

**⭐ Star this repo** if you found it helpful!