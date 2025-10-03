// src/api/api.js
import axios from "axios";

const API_URL = "/api/users"; // Base URL for user-related API calls

// Function to fetch all users
export const fetchUsers = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data; // Return the users data
  } catch (error) {
    throw new Error("Failed to fetch users: " + error.message);
  }
};

// Function to update a user's role
export const updateUserRole = async (userId, role) => {
  try {
    const response = await axios.put(`${API_URL}/${userId}/role`, { role });
    return response.data; // Return the updated user data
  } catch (error) {
    throw new Error("Failed to update user role: " + error.message);
  }
};
