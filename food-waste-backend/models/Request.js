import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  ngo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  food: { type: mongoose.Schema.Types.ObjectId, ref: "FoodPost" },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected", "collected"],
    default: "pending",
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Request", requestSchema);
