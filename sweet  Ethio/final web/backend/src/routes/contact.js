// src/routes/contact.js
const Contact = require("../models/contact");

async function handleContacts(req, res) {
  const id = req.url.split("/")[3];

  try {
    // ✅ POST: Save contact to MongoDB
    if (req.method === "POST") {

      // Debug: See what backend receives
      console.log("BODY RECEIVED:", req.body);

      const data = req.body;

      const newContact = new Contact(data);
      const savedContact = await newContact.save();

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, data: savedContact }));
    }

    // ✅ GET: Fetch all contacts
    else if (req.method === "GET") {
      const contacts = await Contact.find();

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, data: contacts }));
    }

    // ✅ DELETE: Delete by ID
    else if (req.method === "DELETE" && id) {
      await Contact.findByIdAndDelete(id);

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, message: "Deleted successfully" }));
    }

    // ❌ Method not allowed
    else {
      res.writeHead(405, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: false, message: "Method not allowed" }));
    }

  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: false, message: err.message }));
  }
}

module.exports = { handleContacts };

