import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

// Server routes
router.get('/', async (req: any, res) => {
  res.json({ servers: [] });
});

router.post('/', async (req: any, res) => {
  res.json({ message: 'Create server endpoint' });
});

router.get('/:id', async (req: any, res) => {
  res.json({ message: 'Get server endpoint' });
});

router.patch('/:id', async (req: any, res) => {
  res.json({ message: 'Update server endpoint' });
});

router.delete('/:id', async (req: any, res) => {
  res.json({ message: 'Delete server endpoint' });
});

export default router;
