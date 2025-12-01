// src/api/adminAPI.js
import axios from "axios";
import { API_URL } from "../config/api";

export const getAdminSummary = async (token) => {
  const res = await axios.get(`${API_URL}/admin/summary`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const getAllRequests = async (token) => {
  const res = await axios.get(`${API_URL}/admin/requests`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
