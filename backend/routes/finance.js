import { Router } from 'express';

const router = Router();

// Loan types data — same content from Loans.jsx
const loanTypes = [
  {
    id: 1,
    title: 'Home Loan',
    icon: 'Home',
    rate: '8.5% - 11.0%',
    tenure: 'Max 30 Yrs',
    desc: 'Lower interest rates with long-term repayment. Tax benefits available under local laws. Property acts as collateral.',
  },
  {
    id: 2,
    title: 'Personal Loan',
    icon: 'User',
    rate: '10.5% - 24.0%',
    tenure: '1 - 7 Yrs',
    desc: 'Unsecured loan for urgent needs like wedding, travel, or medical bills. Higher interest rates due to no collateral.',
  },
  {
    id: 3,
    title: 'Car Loan',
    icon: 'Car',
    rate: '7.5% - 12.0%',
    tenure: '1 - 8 Yrs',
    desc: 'Specific for vehicle purchase. The vehicle itself is the security. Often comes with competitive dealer rates.',
  },
  {
    id: 4,
    title: 'Education Loan',
    icon: 'GraduationCap',
    rate: '9.0% - 14.0%',
    tenure: '5 - 15 Yrs',
    desc: 'For higher studies. Repayment usually starts after the course ends. Tax benefits on interest payments.',
  },
];

// Bank comparison data — same content from Loans.jsx
const bankComparison = [
  { name: 'Global Chase Bank', rate: '8.35% p.a.', fee: '0.5% (Max $500)', maxAmount: 'Up to $2M' },
  { name: 'United Capital', rate: '8.50% p.a.', fee: 'Flat $250', maxAmount: 'Up to $5M' },
  { name: 'Liberty Financial', rate: '8.75% p.a.', fee: 'NIL', maxAmount: 'Up to $1.5M' },
  { name: 'Summit Credit Union', rate: '8.40% p.a.', fee: 'Min $100', maxAmount: 'Up to $3M' },
];

// GET /api/finance/loans — return loan types
router.get('/loans', (req, res) => {
  res.json(loanTypes);
});

// GET /api/finance/banks — return bank comparison
router.get('/banks', (req, res) => {
  res.json(bankComparison);
});

export default router;
