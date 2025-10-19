import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get current user
router.get('/me', async (req: any, res) => {
  res.json({ user: req.user });
});

// Update user profile
router.patch('/me', async (req: any, res) => {
  // Implementation will be added
  res.json({ message: 'Update profile endpoint' });
});

// Update user status
router.patch('/me/status', async (req: any, res) => {
  // Implementation will be added
  res.json({ message: 'Update status endpoint' });
});

export default router;
