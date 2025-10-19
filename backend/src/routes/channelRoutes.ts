import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/:id/messages', async (req: any, res) => {
  res.json({ messages: [] });
});

export default router;
