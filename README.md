# 🚗 Vehicle Service Booking System (MERN Stack)

A complete full-stack web application for vehicle service booking built with the MERN stack (MongoDB, Express.js, React.js, Node.js).

## 📋 Project Overview

This system allows customers to book vehicle service appointments online while providing administrators with a comprehensive dashboard to manage bookings, approve/reject requests, and track service status.

### 🎯 Key Features

#### Customer Features:
- **Online Booking Form**: Easy-to-use form for scheduling service appointments
- **Service Selection**: Choose from available service categories with pricing
- **Real-time Validation**: Form validation with helpful error messages
- **Booking Confirmation**: Immediate feedback with booking ID

#### Admin Features:
- **Secure Authentication**: JWT-based login system
- **Dashboard Overview**: Statistics and metrics at a glance
- **Booking Management**: View, approve, reject, and complete bookings
- **Status Tracking**: Real-time status updates (Pending → Approved → Completed)
- **Service Management**: Add and manage service categories

## 🛠️ Tech Stack

### Frontend:
- **React 18** - Modern JavaScript library
- **Vite** - Fast build tool and development server
- **CSS3** - Responsive styling with modern design
- **Fetch API** - HTTP client for API communication

### Backend:
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for APIs
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
vehicle-service-booking-system/
├── backend/
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Booking.js
│   │   └── Service.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── serviceRoutes.js
│   ├── node_modules/
│   ├── .env
│   ├── server.js
│   ├── createAdmin.js
│   └── seedServices.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── BookingForm.jsx
    │   │   ├── AdminLogin.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── node_modules/
```

## 🚀 Getting Started

### Prerequisites:
- Node.js (v16 or higher)
- MongoDB Atlas account
- Git

### Installation:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/RuwaniChandrarathne/vehicle-service-booking-system.git
   cd vehicle-service-booking-system
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration:**
   - Copy `backend/.env.example` to `backend/.env`
   - Update MongoDB connection string in `backend/.env`:
   ```env
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxx.mongodb.net/vehicleDB?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key
   ```

5. **Database Setup:**
   ```bash
   cd backend
   node createAdmin.js  # Creates admin user
   node seedServices.js # Adds sample services
   ```

6. **Start the Application:**

   **Backend:**
   ```bash
   cd backend
   npm start
   ```
   Server runs on: `http://localhost:5000`

   **Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```
   App runs on: `http://localhost:5173`

## 🔐 Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

## 📡 API Endpoints

### Authentication:
- `POST /api/auth/login` - Admin login

### Bookings:
- `POST /api/bookings` - Create booking (public)
- `GET /api/bookings` - Get all bookings (admin only)
- `GET /api/bookings/:id` - Get single booking (admin only)
- `PUT /api/bookings/:id/status` - Update status (admin only)
- `DELETE /api/bookings/:id` - Delete booking (admin only)

### Services:
- `GET /api/services` - Get all services (public)
- `GET /api/services/:id` - Get single service (public)
- `POST /api/services` - Create service (admin only)
- `PUT /api/services/:id` - Update service (admin only)
- `DELETE /api/services/:id` - Delete service (admin only)

## 🧪 Testing with Postman

### Admin Login:
```json
POST http://localhost:5000/api/auth/login
{
  "username": "admin",
  "password": "admin123"
}
```

### Create Booking:
```json
POST http://localhost:5000/api/bookings
{
  "customerName": "John Doe",
  "phone": "0712345678",
  "vehicleNumber": "ABC-1234",
  "serviceType": "Oil Change",
  "date": "2024-01-15",
  "time": "10:00"
}
```

### Update Booking Status:
```json
PUT http://localhost:5000/api/bookings/BOOKING_ID/status
Headers: x-auth-token: YOUR_JWT_TOKEN
{
  "status": "Approved"
}
```

## 🎨 Features in Detail

### Customer Interface:
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Service Selection**: Dynamic dropdown with available services
- **Form Validation**: Real-time validation with error messages
- **Success Feedback**: Clear confirmation after booking submission

### Admin Dashboard:
- **Statistics Cards**: Total bookings, pending, approved, completed
- **Booking Table**: Complete list with all booking details
- **Status Management**: One-click status updates
- **Search/Filter**: Easy navigation through bookings
- **Real-time Updates**: Changes reflect immediately

### Security Features:
- **JWT Authentication**: Secure token-based login
- **Password Hashing**: bcrypt encryption for admin passwords
- **Protected Routes**: Admin-only access to sensitive operations
- **Token Expiration**: Automatic logout after 1 hour

## 🚀 Deployment

### Frontend (Vercel):
```bash
cd frontend
npm run build
# Deploy to Vercel
```

### Backend (Render/Railway):
```bash
cd backend
# Deploy to Render/Railway with environment variables
```

## 📊 Database Schema

### User (Admin):
```javascript
{
  username: String,
  password: String (hashed)
}
```

### Booking:
```javascript
{
  customerName: String,
  phone: String,
  vehicleNumber: String,
  serviceType: String,
  date: String,
  time: String,
  status: "Pending" | "Approved" | "Completed" | "Rejected",
  createdAt: Date
}
```

### Service:
```javascript
{
  name: String,
  description: String,
  price: Number
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Team

- **Developer**: Ruwani Chandrarathne
- **Project**: MERN Stack Vehicle Service Booking System
- **Duration**: Internship Project (Dec 12 - Jan 12)

## 📞 Support

For questions or support, please open an issue on GitHub.

---

**🎉 Your Vehicle Service Booking System is now live and ready for production use!**