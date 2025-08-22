import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from './models/User.js'; // adjust path

const createAdmin = async () => {
  await mongoose.connect("mongodb+srv://projectx2897:ProjectX12345@cluster0.p1uyeia.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");

  const hashedPassword = await bcrypt.hash("Admin@12345", 10); // choose strong password

  await User.create({
    name: "Super Admin",
    email: "admin@library.com",
    passwordHash: hashedPassword,
    role: "admin"
  });

  console.log("✅ Admin created");
  mongoose.disconnect();
};

createAdmin();
