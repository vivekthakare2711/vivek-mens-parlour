import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    // Create initial admin if doesn't exist
    const Admin = (await import('../models/Admin.js')).default;
    const adminExists = await Admin.findOne({ email: process.env.ADMIN_EMAIL });

    if (!adminExists) {
      const admin = new Admin({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        name: 'Admin',
        role: 'admin'
      });
      await admin.save();
      console.log('✅ Default admin created');
    }

    // Create default services if none exist
    const Service = (await import('../models/Service.js')).default;
    const servicesCount = await Service.countDocuments();

    if (servicesCount === 0) {
      const defaultServices = [
        { name: 'Hair Cut', price: 90, duration: 20, category: 'Hair' },
        { name: 'Beard Trim', price: 60, duration: 15, category: 'Grooming' },
        { name: 'Hair Wash', price: 50, duration: 15, category: 'Hair' },
        { name: 'Hair Spa', price: 250, duration: 30, category: 'Spa' },
        { name: 'Facial', price: 350, duration: 45, category: 'Spa' },
        { name: 'Head Massage', price: 100, duration: 20, category: 'Spa' }
      ];

      await Service.insertMany(defaultServices);
      console.log('✅ Default services created');
    }

    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

export default connectDB;
