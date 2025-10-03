// routes/userRoutes.js
const express = require("express");
const User = require("../../models/User"); // Adjust path as necessary
const router = express.Router();

// Route to get all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // Fetch users from the database
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

module.exports = router;
