const mongoose = require('mongoose');
const Service = require('./models/Service');
const dotenv = require('dotenv');

dotenv.config();

const seedServices = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Check if services already exist
        const existingServices = await Service.find();
        if (existingServices.length > 0) {
            console.log('Services already exist!');
            process.exit();
        }

        // Sample services
        const services = [
            {
                name: 'Oil Change',
                description: 'Complete engine oil change with filter replacement',
                price: 2500
            },
            {
                name: 'Tire Rotation',
                description: 'Rotate tires for even wear and better performance',
                price: 1500
            },
            {
                name: 'Brake Service',
                description: 'Brake pad replacement and brake system check',
                price: 3500
            },
            {
                name: 'Battery Check',
                description: 'Battery testing and replacement if needed',
                price: 1000
            },
            {
                name: 'Full Service',
                description: 'Complete vehicle service including oil, filters, and inspection',
                price: 5000
            }
        ];

        await Service.insertMany(services);
        console.log('Services seeded successfully! ✅');
        console.log('Added services:', services.map(s => s.name).join(', '));
        process.exit();
    } catch (err) {
        console.error('Error seeding services:', err);
        process.exit(1);
    }
};

seedServices();