import { Schema, model } from 'mongoose';

const userSchema = new Schema({
  name: String,
  email: { type: String, unique: true },
  passwordHash: String, // Or Firebase UID if using Firebase Auth
  university: String,
  batch: String,
  regNumber: String,
  contact: String,
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  subscriptionStatus: {
    isActive: Boolean,
    plan: { type: String, enum: ['monthly', 'yearly', null], default: null },
    startDate: Date,
    endDate: Date,
  },
  createdAt: { type: Date, default: Date.now }
});

export default model('User', userSchema);
