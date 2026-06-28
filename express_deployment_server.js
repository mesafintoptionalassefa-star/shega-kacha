import express from 'express';
import cors from 'cors';
import { neon } from '@neondatabase/serverless';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Cross-Origin Resource Sharing for your frontend connection
app.use(cors());
app.use(express.json());

// Initialize Neon Database Client using connection string from environment variables
// Ensure process.env.DATABASE_URL is defined on your Render Dashboard
const sql = neon(process.env.DATABASE_URL);

/**
 * 1. Get Products API
 * Fetches all products stored in the Neon database
 */
app.get('/api/v1/products', async (req, res) => {
  try {
    const products = await sql`SELECT * FROM products ORDER BY id DESC`;
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error('Error fetching products:', error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * 2. Kacha Checkout Mock Route for Render Activation
 * Mock payment processor return endpoint for Telegram Store redirects
 */
app.post('/api/v1/payments/kacha-checkout', (req, res) => {
  return res.status(200).json({ 
    success: true, 
    paymentUrl: "https://t.me/ShegaKachaBot/store",
    message: "Kacha Secure Gateway Initialized via Canvas Deployer" 
  });
});

// Start listening for traffic
app.listen(PORT, () => {
  console.log(`🚀 Shega Kacha Backend Engine running directly on port ${PORT}`);
});