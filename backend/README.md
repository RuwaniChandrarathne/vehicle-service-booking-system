# Vehicle Booking System - Backend

A Node.js/Express API for managing vehicle service bookings with MongoDB.

## Features

- JWT-based admin authentication
- Booking management (CRUD operations)
- Service category management
- Status tracking for bookings
- Input validation and error handling

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login

### Bookings
- `POST /api/bookings` - Create new booking (public)
- `GET /api/bookings` - Get all bookings (admin only)
- `GET /api/bookings/:id` - Get booking by ID (admin only)
- `PUT /api/bookings/:id/status` - Update booking status (admin only)
- `DELETE /api/bookings/:id` - Delete booking (admin only)

### Service Categories
- `GET /api/services` - Get all service categories (public)
- `POST /api/services` - Create new service category (admin only)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/vehicle_booking
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   ```

3. Start MongoDB service

4. Run the server:
   ```bash
   npm run dev  # Development with nodemon
   npm start    # Production
   ```

## Database Models

### User (Admin)
- username: String (unique)
- password: String (hashed)
- role: String (default: 'admin')

### Booking
- customerName: String
- phone: String
- vehicleNumber: String
- serviceType: String
- date: String
- time: String
- status: Enum ['Pending', 'Approved', 'Completed', 'Rejected']

### ServiceCategory
- name: String (unique)
- description: String
- price: Number