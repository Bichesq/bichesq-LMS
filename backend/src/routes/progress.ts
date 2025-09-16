import express from 'express';
import { supabase } from '../config/supabase';
import { authenticate } from '../middleware/auth';

const router = express.Router();

router.post('/', authenticate, async (req, res) => {
  const { lessonId, lastPosition, completed } = req.body;
  const { data, error } = await supabase.from('progress').upsert({
    user_id: (req as any).user!.id,
    lesson_id: lessonId,
    last_position: lastPosition,
    completed,
  });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

router.get('/lesson/:lessonId', authenticate, async (req, res) => {
  const { lessonId } = req.params;
  const { data, error } = await supabase.from('progress').select('last_position').eq('user_id', (req as any).user!.id).eq('lesson_id', lessonId).single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

export default router;