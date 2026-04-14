# Vehicle Booking System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) application for managing vehicle service bookings.

## Features

### Customer Features
- **Online Booking Form**: Submit service requests with customer details, vehicle information, and preferred service time
- **Service Selection**: Choose from available service categories
- **Booking Confirmation**: View detailed booking confirmation with all submitted information
- **Responsive Design**: Mobile-friendly interface

### Admin Features
- **Secure Login**: JWT-based authentication for admin access
- **Dashboard Overview**: View key metrics including total bookings, pending approvals, completed services, and daily bookings
- **Booking Management**: View all customer bookings with advanced filtering by status and date
- **Status Updates**: Change booking status (Pending → Approved → Completed/Rejected)
- **Service Management**: Add and manage service categories
- **Recent Bookings Table**: Quick overview of recent bookings on dashboard

## Tech Stack

- **Frontend**: React.js with React Router
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: CSS with responsive design

## Project Structure

```
vehicle-booking-system/
├── backend/
│   ├── models/
│   │   ├── Booking.js
│   │   ├── ServiceCategory.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── bookings.js
│   │   └── services.js
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookingForm.js
│   │   │   ├── Login.js
│   │   │   └── AdminDashboard.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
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

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas cloud database)
- npm or yarn

### MongoDB Setup

**Option 1: Local MongoDB**
1. Install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   ```bash
   # Windows (as Administrator)
   net start MongoDB

   # macOS with Homebrew
   brew services start mongodb/brew/mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get connection string and update `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vehicle_booking
   ```

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```env
   MONGODB_URI=mongodb://localhost:27017/vehicle_booking
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
   ```

4. **Ensure MongoDB is running** (see MongoDB Setup section above)

5. Seed the database with initial data:
   ```bash
   npm run seed
   ```

6. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## Usage

### For Customers
1. Open the application in your browser
2. Fill out the booking form with your details
3. Select your preferred service and time
4. Submit the booking request

### For Admins
1. Navigate to `/admin/login`
2. Log in with admin credentials
3. Access the dashboard to manage bookings and services

## Default Admin Credentials
The admin user is created automatically when you run the seed script:
- **Username**: admin
- **Password**: admin123

*Note: Change these credentials in production!*

## Database Schema

### Booking Collection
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

### User Collection (Admin)
```javascript
{
  username: String,
  password: String (hashed),
  role: String
}
```

### ServiceCategory Collection
```javascript
{
  name: String,
  createdAt: Date
}
```

## Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Building for Production
```bash
# Build frontend
cd frontend
npm run build

# Backend is ready for production with
cd backend
npm start
```

## Deployment

### Backend Deployment (Render)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy the backend service

### Frontend Deployment (Vercel)
1. Connect your GitHub repository
2. Configure build settings
3. Deploy the React application

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.