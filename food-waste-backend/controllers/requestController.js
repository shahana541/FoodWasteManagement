import FoodPost from "../models/FoodPost.js";
import Request from "../models/Request.js";

export const createRequest = async (req, res) => {
  try {
    const { foodId } = req.body;
    const ngoId = req.user.id;

    const request = await Request.create({
      ngo: ngoId,
      food: foodId,
      status: "pending",
    });

    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const approveRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await Request.findByIdAndUpdate(
      id,
      { status: "approved" },
      { new: true }
    );

    if (request) {
      await FoodPost.findByIdAndUpdate(request.food, { status: "reserved" });
    }

    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const markCollected = async (req, res) => {
  try {
    const { id } = req.params;
    const request = await Request.findByIdAndUpdate(
      id,
      { status: "collected" },
      { new: true }
    );

    if (request) {
      await FoodPost.findByIdAndUpdate(request.food, { status: "collected" });
    }

    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getNGORequests = async (req, res) => {
  try {
    const requests = await Request.find({ ngo: req.user.id })
      .populate("food")
      .populate("ngo", "name");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
