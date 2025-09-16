import express from 'express';
import { supabase } from '../config/supabase';
import { authenticate } from '../middleware/auth';

const router = express.Router();

router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('courses').select('*').eq('status', 'published');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('courses').select('*').eq('id', id).single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

router.post('/:id/enroll', authenticate, async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('enrollments').insert({
    user_id: (req as any).user!.id,
    course_id: id,
    payment_status: 'completed', // Assume paid or handle payment
  });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

export default router;