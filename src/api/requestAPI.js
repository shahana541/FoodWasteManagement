// src/api/requestAPI.js
import axios from "axios";
import { API_URL } from "../config/api";

export const createRequest = async (token, foodId) => {
  const res = await axios.post(
    `${API_URL}/requests`,
    { foodId },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const getMyRequests = async (token) => {
  const res = await axios.get(`${API_URL}/requests`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const approveRequest = async (token, requestId) => {
  const res = await axios.put(
    `${API_URL}/requests/${requestId}/approve`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};

export const markCollected = async (token, requestId) => {
  const res = await axios.put(
    `${API_URL}/requests/${requestId}/collect`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
};
