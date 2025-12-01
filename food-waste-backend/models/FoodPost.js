import mongoose from "mongoose";

const foodPostSchema = new mongoose.Schema({
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  description: String,
  quantity: Number,
  expiry: String,
  status: { type: String, default: "available" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("FoodPost", foodPostSchema);
