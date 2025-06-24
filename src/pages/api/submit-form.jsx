import axios from 'axios';
import rateLimit from 'express-rate-limit';

// Configure rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // Limit each IP to 50 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});

export default async function handler(req, res) {
  try {
    // Apply rate limiting
    await new Promise((resolve, reject) => {
      limiter(req, res, (result) => {
        result instanceof Error ? reject(result) : resolve(result);
      });
    });

    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    // Validate required fields
    const requiredFields = ['name', 'email', 'message'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        missingFields
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Submit to Web3Forms
    const response = await axios.post(
      'https://api.web3forms.com/submit',
      {
        ...req.body,
        access_key: "fac31c7c-74a0-4c85-a4ae-5f3c98bff72e", // Your direct key
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }
    );

    // Forward the response
    res.status(200).json(response.data);
  } catch (error) {
    console.error('API Error:', error);
    
    if (error.response?.status === 429) {
      return res.status(429).json({ error: 'Too many requests' });
    }
    
    res.status(500).json({ 
      error: 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}