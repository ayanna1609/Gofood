const express = require('express');
const router = express.Router();

// POST /api/displaydata/foodData
router.post('/foodData', (req, res) => {
  try {
    // Send the global data populated by db.js
    const foodItems = global.food_items || [];
    const foodCategories = global.foodCategory || [];

    res.json([foodItems, foodCategories]);
  } catch (error) {
    console.error("Error fetching food data:", error.message);
    res.status(500).send("Server error");
  }
});

module.exports = router;
