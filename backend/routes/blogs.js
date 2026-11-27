import { Router } from 'express';

const router = Router();

// Blog data — same content that was hardcoded in the frontend Blog.jsx
const blogs = [
  {
    id: 1,
    title: 'Beginners Guide to Stock Market Investing',
    category: 'Stock Market',
    author: 'Sarah Chen',
    date: 'Mar 15, 2024',
    image: 'https://images.unsplash.com/photo-1611974717482-99330960579?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Everything you need to know before buying your first share of stock. Tips on research and broker selection.',
    content: 'The stock market can seem like a daunting place for beginners. However, with the right knowledge and strategy, it can be a powerful tool for wealth creation. This guide covers the absolute basics: from understanding what a stock actually is, to selecting your first brokerage account, and finally making your first purchase. We also dive into fundamental analysis and why diversified investing is key to long-term success.',
  },
  {
    id: 2,
    title: 'How to Start Investing with Small Money',
    category: 'Investing',
    author: 'Marcus J.',
    date: 'Mar 12, 2024',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Micro-investing is the future. Learn how even $10 a week can grow into a significant nest egg over time.',
    content: 'Many people believe you need thousands of dollars to start investing. This is a myth. Thanks to fractional shares and commission-free trading, you can start your journey with as little as $5. In this article, we explore the math behind consistent small contributions and the "snowball effect" of compound interest. Learn how to automate your savings and why time in the market beats timing the market every single time.',
  },
  {
    id: 3,
    title: 'Best Budgeting Techniques for 2024',
    category: 'Budgeting',
    author: 'Emma Wilson',
    date: 'Mar 10, 2024',
    image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=800&auto=format&fit=crop',
    excerpt: 'From 50/30/20 rule to zero-based budgeting, find the framework that works for your income level.',
    content: "A budget isn't a restriction; it's a plan for your money. 2024 brings new economic challenges, making it more critical than ever to track every dollar. We break down the top four budgeting methods: The 50/30/20 Rule, Zero-Based Budgeting, The Envelope System, and Pay-Yourself-First. Discover which method aligns with your personality and financial goals to help you reach your targets faster.",
  },
  {
    id: 4,
    title: 'Personal Finance Tips for Students',
    category: 'Education',
    author: 'David Roa',
    date: 'Mar 08, 2024',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Managing student loans while building a credit history. Smart habits to start before graduation.',
    content: 'College is the best time to build the foundation of your financial future. While it may seem like you have "no money" to manage, the habits you form now will dictate your wealth for decades. We discuss how to navigate student loan interest, why you should start credit card history responsibly, and the benefits of opening a high-yield savings account as a student. Start small, think big.',
  },
  {
    id: 5,
    title: 'How SIP Works: The Power of Regularity',
    category: 'Mutual Funds',
    author: 'Anita Kumar',
    date: 'Mar 05, 2024',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
    excerpt: 'Understanding Rupee Cost Averaging and how Systematic Investment Plans beat market timing.',
    content: 'Systematic Investment Plans (SIPs) are the secret weapon of the disciplined investor. By investing a fixed amount regularly, you take advantage of market volatility through rupee cost averaging. When prices are low, you buy more units; when prices are high, you buy fewer. This article explains why SIPs are the most stress-free way to build a multi-million dollar portfolio without ever needing to "watch" the markets.',
  },
];

// GET /api/blogs — return all blogs
router.get('/', (req, res) => {
  res.json(blogs);
});

// GET /api/blogs/:id — return a single blog by id
router.get('/:id', (req, res) => {
  const blog = blogs.find((b) => b.id === parseInt(req.params.id));
  if (!blog) {
    return res.status(404).json({ error: 'Blog not found' });
  }
  res.json(blog);
});

export default router;
