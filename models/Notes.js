import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String },
  description: { type: String },
  price: { type: Number, default: 0 },
  fileUrl: { type: String, required: true }, // PDF or document link
  coverImage: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Note", noteSchema);
