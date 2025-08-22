import mongoose from "mongoose";

const userLibrarySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  itemType: { type: String, enum: ["Book", "Note"], required: true },
  itemId: { type: mongoose.Schema.Types.ObjectId, required: true }, // Book ID or Note ID
  addedAt: { type: Date, default: Date.now },
  offlineAvailable: { type: Boolean, default: false } // for offline mode
});

// Ensure a user cannot add same item twice
userLibrarySchema.index({ userId: 1, itemId: 1, itemType: 1 }, { unique: true });

export default mongoose.model("UserLibrary", userLibrarySchema);
