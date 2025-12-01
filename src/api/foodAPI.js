// src/api/foodAPI.js
import axios from "axios";
import { API_URL } from "../config/api";

export const createFood = async (token, foodData) => {
  const res = await axios.post(`${API_URL}/food`, foodData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getAvailableFood = async () => {
  const res = await axios.get(`${API_URL}/food`);
  return res.data;
};

export const updateFoodStatus = async (token, foodId, status) => {
  const res = await axios.put(
    `${API_URL}/food/${foodId}`,
    { status },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
