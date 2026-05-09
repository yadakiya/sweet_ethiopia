const Order = require("../models/order");
const sendOrderEmail = require("../utils/sendEmail");

async function handleOrders(req, res) {
  const id = req.url.split("/")[3];

  try {
    // ✅ POST = Create Order
    if (req.method === "POST") {
      const data = req.body;

      if (!data || Object.keys(data).length === 0) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(
          JSON.stringify({
            success: false,
            message: "No order data received",
          })
        );
      }

      // ✅ Save order in database
      const newOrder = new Order(data);
      await newOrder.save();

      console.log("✅ Order saved successfully!");

      // ✅ Send Email Confirmation
      if (data.customer && data.customer.email) {
        await sendOrderEmail(data);
      }

      // Response
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          success: true,
          message: "Order placed successfully & email sent!",
          data: newOrder,
        })
      );
    }

    // ✅ GET = Fetch Orders
    else if (req.method === "GET") {
      const orders = await Order.find().sort({ createdAt: -1 });

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, data: orders }));
    }

    // ✅ DELETE = Delete Order
    else if (req.method === "DELETE" && id) {
      await Order.findByIdAndDelete(id);

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          success: true,
          message: "Order deleted successfully",
        })
      );
    }

    // ❌ Method Not Allowed
    else {
      res.writeHead(405, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          success: false,
          message: "Method not allowed",
        })
      );
    }
  } catch (err) {
    console.log("❌ Order Error:", err.message);

    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        success: false,
        message: err.message,
      })
    );
  }
}

module.exports = { handleOrders };
