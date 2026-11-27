import { Router } from 'express';

const router = Router();

// POST /api/feedback — accept user feedback
// NOTE: Without a database, feedback is logged to the server console.
// For persistent storage, consider adding a free service like Google Sheets API
// or a free-tier database in the future.
router.post('/', (req, res) => {
  const { name, email, message } = req.body;

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'All fields are required: name, email, message',
    });
  }

  // Simple email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Log feedback to console (visible in Render logs)
  console.log('--- New Feedback Received ---');
  console.log(`Name:    ${name}`);
  console.log(`Email:   ${email}`);
  console.log(`Message: ${message}`);
  console.log(`Time:    ${new Date().toISOString()}`);
  console.log('-----------------------------');

  res.status(201).json({
    success: true,
    message: 'Thank you for your feedback!',
  });
});

export default router;
