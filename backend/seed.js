const mongoose = require('mongoose');
const ServiceCategory = require('./models/ServiceCategory');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vehicle_booking');

    console.log('Connected to MongoDB');

    // Clear existing data
    await ServiceCategory.deleteMany({});
    await User.deleteMany({});

    // Seed service categories
    const services = [
      { name: 'Oil Change' },
      { name: 'Brake Service' },
      { name: 'Tire Replacement' },
      { name: 'Engine Tune-up' },
      { name: 'Battery Replacement' },
      { name: 'Air Filter Change' },
      { name: 'Transmission Service' },
      { name: 'Cooling System Service' },
      { name: 'Exhaust System Repair' },
      { name: 'General Maintenance' }
    ];

    await ServiceCategory.insertMany(services);
    console.log('Service categories seeded');

    // Seed admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = new User({
      username: 'admin',
      password: hashedPassword,
      role: 'admin'
    });

    await adminUser.save();
    console.log('Admin user seeded');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();