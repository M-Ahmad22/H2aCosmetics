import axios from "axios";

// Use environment variable for base API URL
const BASE_URL = import.meta.env.VITE_API_URL;

// User-related API routes
const API_URL = `${BASE_URL}/api/users`;

// Function to fetch all users
export const fetchUsers = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch users: " + error.message);
  }
};

// Function to update a user's role
export const updateUserRole = async (userId, role) => {
  try {
    const response = await axios.put(`${API_URL}/${userId}/role`, { role });
    return response.data;
  } catch (error) {
    throw new Error("Failed to update user role: " + error.message);
  }
};
