const mongoose = require("mongoose");

const mongoURI =
  "mongodb+srv://ayannabansal7_db_user:ayanna5252@cluster0.r2ykism.mongodb.net/gofoodmern";

const mongoDB = async () => {
  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected successfully");

    // Fetch food_items
    const fetched_data = await mongoose.connection.db
      .collection("food_items")
      .find({})
      .toArray();

    // Fetch foodCategory
    const foodCategory = await mongoose.connection.db
      .collection("foodCategory")
      .find({})
      .toArray();

    // Store globally
    global.food_items = fetched_data;
    global.foodCategory = foodCategory;

    console.log("🍴 Food Items loaded:", global.food_items.length);
    console.log("📂 Categories loaded:", global.foodCategory.length);

  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
};

module.exports = mongoDB;
