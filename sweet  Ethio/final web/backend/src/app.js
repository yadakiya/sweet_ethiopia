const http = require('http');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const { handleContacts } = require('./routes/contact');
const { handleOrders } = require('./routes/order');
const { handleProducts } = require('./routes/product');

const PORT = process.env.PORT || 5000;

// --- Function to parse JSON from request ---
const getRequestData = (req) => {
  return new Promise((resolve, reject) => {
    try {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString(); // collect the data
      });
      req.on("end", () => {
        if (body) {
          resolve(JSON.parse(body)); // parse JSON
        } else {
          resolve({}); // empty body
        }
      });
    } catch (err) {
      reject(err);
    }
  });
};

const server = http.createServer(async (req, res) => {
  const url = req.url;
  const method = req.method;

  // --- CORS headers ---
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173'); // allow frontend
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (method === 'OPTIONS') {
    res.writeHead(204); // No content
    res.end();
    return;
  }

  try {
    // Attach parsed JSON body if POST or PUT
    if (method === 'POST' || method === 'PUT') {
      req.body = await getRequestData(req);
    }

    // Contacts
    if (url.startsWith('/api/contact')) {
      await handleContacts(req, res);
    }
    // Orders
    else if (url.startsWith('/api/order')) {
      await handleOrders(req, res);
    }
    // Products
    else if (url.startsWith('/api/product')) {
      await handleProducts(req, res);
    }
    // Not found
    else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, message: 'Route not found' }));
    }
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: false, message: err.message }));
  }
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
