const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(express.static("public"));


mongoose.connect("mongodb://misba:misba1234@ac-pwxna8u-shard-00-00.2f3rycy.mongodb.net:27017,ac-pwxna8u-shard-00-01.2f3rycy.mongodb.net:27017,ac-pwxna8u-shard-00-02.2f3rycy.mongodb.net:27017/shoppingDB?ssl=true&replicaSet=atlas-gbu1j0-shard-0&authSource=admin&retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));
const orderSchema = new mongoose.Schema({
  name: String,
  address: String,
  phone: String,
  items: Array,
  total: Number,
  date: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", orderSchema);

app.post("/order", async (req, res) => {
  try {
    const newOrder = new Order({
      name: req.body.name,
      address: req.body.address,
      phone: req.body.phone,
      items: req.body.items,
      total: req.body.total
    });

    await newOrder.save();

    res.json({ message: "Order Placed Successfully!" });

  } catch (err) {
    console.log(err);
    res.json({ message: "Error placing order" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});