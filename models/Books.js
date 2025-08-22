import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String },
  description: { type: String },
  price: { type: Number, default: 0 },
  fileUrl: { type: String, required: true }, // PDF/EPUB file location
  coverImage: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Book", bookSchema);