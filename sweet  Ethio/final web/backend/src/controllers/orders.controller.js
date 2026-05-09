const nodemailer = require('nodemailer');
const Order = require('../models/order'); // Adjust path if needed

// Setup the email sender
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Set this in your .env file
    pass: process.env.EMAIL_PASS  // Your Google App Password
  }
});

exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, totalAmount } = req.body;
    
    // Save to MongoDB
    const order = await Order.create(req.body);

    // Send the "10q" Email
    const mailOptions = {
      from: `"Sweet Ethiopia" <${process.env.EMAIL_USER}>`,
      to: customerEmail,
      subject: 'Order Confirmation - Sweet Ethiopia',
      text: `Hello ${customerName}, 10q for ordering! Your order will be ready after 24 hours. 10q for ordering, have a good day!`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) console.log("Email Error:", error);
        else console.log("Email sent:", info.response);
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};