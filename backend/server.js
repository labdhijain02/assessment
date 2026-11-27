import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import blogRoutes from './routes/blogs.js';
import financeRoutes from './routes/finance.js';
import feedbackRoutes from './routes/feedback.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
}));

// --- Health Check ---
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'FinWise backend is running',
    timestamp: new Date().toISOString(),
  });
});

// --- API Routes ---
app.use('/api/blogs', blogRoutes);
app.use('/api/finance', financeRoutes);
app.use('/api/feedback', feedbackRoutes);

// --- 404 Handler ---
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// --- Global Error Handler ---
app.use((err, req, res, next) => {
  console.error('Server error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

// --- Start Server ---
app.listen(PORT, '0.0.0.0', () => {
  console.log(`FinWise backend running on http://localhost:${PORT}`);
});
