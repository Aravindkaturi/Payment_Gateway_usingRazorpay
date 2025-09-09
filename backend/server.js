require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

const orderSchema = new mongoose.Schema({
  amount: Number,
  currency: String,
  razorpay_order_id: String,
  status: { type: String, default: "created" },
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order", orderSchema);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create order
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;
    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt#1",
    };

    const order = await razorpay.orders.create(options);

    const newOrder = new Order({
      amount: order.amount,
      currency: order.currency,
      razorpay_order_id: order.id,
    });
    await newOrder.save();

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to create order" });
  }
});

app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

app.listen(process.env.PORT, () => {
  console.log(`✅ Backend running on http://localhost:${process.env.PORT}`);
});