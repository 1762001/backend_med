import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  plan: { type: String, enum: ['monthly', 'yearly'] },
  paymentId: String,
  amount: Number,
  status: { type: String, enum: ['active', 'cancelled', 'expired'], default: 'active' },
  startDate: Date,
  endDate: Date,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Subscription', subscriptionSchema);
