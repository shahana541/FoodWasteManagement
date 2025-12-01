import FoodPost from "../models/FoodPost.js";
import Request from "../models/Request.js";
import User from "../models/User.js";

export const getSummary = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalFoods = await FoodPost.countDocuments();
    const totalRequests = await Request.countDocuments();
    const collected = await Request.countDocuments({ status: "collected" });

    const summary = {
      totalUsers,
      totalFoods,
      totalRequests,
      collected,
    };

    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("ngo", "name")
      .populate("food", "title");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
