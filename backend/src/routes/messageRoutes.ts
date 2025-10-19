import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/', async (req: any, res) => {
  res.json({ message: 'Send message endpoint' });
});

export default router;
