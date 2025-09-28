const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  order_data: [
    {
      order_date: String,
      order_data: [
        {
          name: String,
          qty: Number,
          size: String,
          price: Number,
          img: String
        }
      ]
    }
  ]
});

module.exports = mongoose.model("order", OrderSchema);
