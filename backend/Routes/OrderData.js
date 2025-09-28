const express = require('express');
const router = express.Router();
const Order = require('../models/Orders');

// Add a new order
router.post('/orderData', async (req, res) => {
  try {
    let data = req.body.order_data;
    await data.splice(0, 0, { Order_date: req.body.order_date });

    let eid = await Order.findOne({ email: req.body.email });

    if (!eid) {
      await Order.create({
        email: req.body.email,
        order_data: [data],
      });
      return res.json({ success: true });
    }

    await Order.findOneAndUpdate(
      { email: req.body.email },
      { $push: { order_data: data } }
    );
    res.json({ success: true });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
});

// Fetch orders for a user
router.post('/myOrderData', async (req, res) => {
  try {
    let myData = await Order.findOne({ email: req.body.email });

    if (!myData) return res.json({ orderData: [] });

    // Normalize structure for frontend
    let formatted = myData.order_data.map(orderArr => {
      let dateObj = orderArr.find(o => o.Order_date);
      return {
        order_date: dateObj ? dateObj.Order_date : "Unknown Date",
        order_data: orderArr.filter(o => !o.Order_date),
      };
    });

    res.json({ orderData: formatted });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
