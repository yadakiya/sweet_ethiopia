const nodemailer = require("nodemailer");

async function sendOrderEmail(order) {
  try {
    console.log("📩 Sending email to:", order.customer.email);

    // Gmail SMTP Transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Items list
    const itemsList = order.items
      .map((item) => `${item.name} x ${item.quantity}`)
      .join("\n");

    // Message
    const message = `
Hello ${order.customer.name},

Thank you for ordering from Sweet Ethiopia Cafe 🍰☕

Your Order:
----------------------
${itemsList}

Total Price: ${order.totalPrice} ETB

We will contact you soon.

Sweet Ethiopia Team
`;

    // Send Email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: order.customer.email,
      subject: "Sweet Ethiopia Order Confirmation",
      text: message,
    });

    console.log("✅ Email sent successfully!");
  } catch (error) {
    console.log("❌ FULL EMAIL ERROR:", error);
  }
}

module.exports = sendOrderEmail;
