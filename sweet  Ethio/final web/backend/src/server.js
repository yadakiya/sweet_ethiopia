const http = require('http');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
require('dotenv').config();

// VERIFICATION: This will print in your terminal when you start the server
console.log("--- Server Starting ---");
console.log("Email Configured for:", process.env.EMAIL_USER);

// 1. Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// 2. Setup Email Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Verify email connection on startup
transporter.verify((error, success) => {
  if (error) console.error("❌ Email Auth Failed:", error.message);
  else console.log("✅ Server is ready to send emails");
});

const PORT = process.env.PORT || 5000;

const server = http.createServer((req, res) => {
  // Manual CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/api/orders' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });

    req.on('end', async () => {
      try {
        const orderData = JSON.parse(body);
        const { customerName, customerEmail } = orderData;

        // 3. (Optional) Save to DB
        // const Order = require('./src/models/order');
        // await Order.create(orderData);

        // 4. Send the Email
        const mailOptions = {
          from: `"Sweet Ethiopia" <${process.env.EMAIL_USER}>`,
          to: customerEmail,
          subject: 'Order Confirmation - Sweet Ethiopia',
          text: `Hello ${customerName}, 10q for ordering! Your order will be ready after 24 hours. 10q for ordering, have a good day!`
        };

        // We wrap sendMail to ensure we log the result
        transporter.sendMail(mailOptions, (err, info) => {
          if (err) {
            console.error("❌ NODEMAILER ERROR:", err.message);
          } else {
            console.log("✅ EMAIL SENT to:", customerEmail, "| Response:", info.response);
          }
        });

        // 5. Respond to Frontend
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: "Order Received!" }));

      } catch (err) {
        console.error("❌ JSON Parse Error:", err.message);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: "Invalid Data" }));
      }
    });
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Not Found" }));
  }
});

server.listen(PORT, () => console.log(`🚀 Pure Node.js Server on port ${PORT}`));