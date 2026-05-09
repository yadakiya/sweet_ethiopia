// src/routs/product.js
const Product = require('../models/product');

async function handleProducts(req, res) {
    const id = req.url.split('/')[3]; // /api/products/:id
    try {
        if (req.method === 'GET' && !id) {
            const products = await Product.find();
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true, data: products }));
        }
        else if (req.method === 'GET' && id) {
            const product = await Product.findById(id);
            if (!product) {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, message: 'Product not found' }));
            } else {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, data: product }));
            }
        }
        else {
            res.writeHead(405, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: false, message: "Method not allowed" }));
        }
    } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: err.message }));
    }
}

module.exports = { handleProducts };
