import FoodPost from "../models/FoodPost.js";

export const createFood = async (req, res) => {
  try {
    const { title, description, quantity, expiry } = req.body;
    const restaurantId = req.user.id;

    const food = await FoodPost.create({
      restaurant: restaurantId,
      title,
      description,
      quantity,
      expiry,
    });

    res.status(201).json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAvailableFood = async (req, res) => {
  try {
    const foods = await FoodPost.find({ status: "available" }).populate(
      "restaurant",
      "name"
    );
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateFoodStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const food = await FoodPost.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    res.json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
