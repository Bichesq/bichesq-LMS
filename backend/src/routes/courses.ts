import { Router } from 'express';
import { supabase } from '../server';
import { authenticateToken, AuthRequest, requireRole } from '../middleware/auth';

const router = Router();

// Get all published courses (public)
router.get('/published', async (req, res) => {
  try {
    const { page = 1, limit = 10, search, tags, difficulty } = req.query;

    let query = supabase
      .from('courses')
      .select(`
        *,
        profiles:instructor_id (full_name),
        reviews (rating)
      `)
      .eq('status', 'published')
      .order('created_at', { ascending: false });

    if (search) {
      query = query.ilike('title', `%${search}%`);
    }

    if (tags) {
      query = query.contains('tags', [tags]);
    }

    if (difficulty) {
      query = query.eq('difficulty', difficulty);
    }

    const from = (Number(page) - 1) * Number(limit);
    const to = from + Number(limit) - 1;

    const { data: courses, error, count } = await query
      .range(from, to);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    // Calculate average rating
    const coursesWithRating = courses?.map(course => ({
      ...course,
      average_rating: course.reviews?.length
        ? course.reviews.reduce((sum: number, review: any) => sum + review.rating, 0) / course.reviews.length
        : 0
    }));

    res.json({
      courses: coursesWithRating,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: count,
        pages: Math.ceil((count || 0) / Number(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// Get course by ID (public for published, auth for enrolled)
router.get('/:id', async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    let query = supabase
      .from('courses')
      .select(`
        *,
        profiles:instructor_id (full_name, bio, avatar_url),
        modules (
          *,
          lessons (
            id,
            title,
            description,
            order_index,
            duration_minutes
          )
        ),
        reviews (
          rating,
          comment,
          created_at,
          profiles:user_id (full_name)
        )
      `)
      .eq('id', id)
      .single();

    const { data: course, error } = await query;

    if (error) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Check if user is enrolled (if authenticated)
    let isEnrolled = false;
    if (req.user) {
      const { data: enrollment } = await supabase
        .from('enrollments')
        .select('id')
        .eq('user_id', req.user.id)
        .eq('course_id', id)
        .single();

      isEnrolled = !!enrollment;
    }

    // If not published and not enrolled, return limited info
    if (course.status !== 'published' && !isEnrolled) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ course, isEnrolled });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch course' });
  }
});

// Create course (instructor/admin only)
router.post('/', authenticateToken, requireRole(['instructor', 'admin']), async (req: AuthRequest, res) => {
  try {
    const { title, description, price, tags, difficulty, duration_hours, thumbnail_url } = req.body;

    const { data: course, error } = await supabase
      .from('courses')
      .insert({
        title,
        description,
        instructor_id: req.user!.id,
        price: price || 0,
        tags: tags || [],
        difficulty: difficulty || 'beginner',
        duration_hours: duration_hours || 0,
        thumbnail_url
      })
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.status(201).json({ course });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create course' });
  }
});

// Update course (instructor/admin only)
router.put('/:id', authenticateToken, requireRole(['instructor', 'admin']), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Check if user owns the course or is admin
    const { data: course } = await supabase
      .from('courses')
      .select('instructor_id')
      .eq('id', id)
      .single();

    if (!course || (course.instructor_id !== req.user!.id && req.user!.role !== 'admin')) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const { data: updatedCourse, error } = await supabase
      .from('courses')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json({ course: updatedCourse });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update course' });
  }
});

// Delete course (instructor/admin only)
router.delete('/:id', authenticateToken, requireRole(['instructor', 'admin']), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    // Check ownership
    const { data: course } = await supabase
      .from('courses')
      .select('instructor_id')
      .eq('id', id)
      .single();

    if (!course || (course.instructor_id !== req.user!.id && req.user!.role !== 'admin')) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const { error } = await supabase
      .from('courses')
      .delete()
      .eq('id', id);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete course' });
  }
});

export default router;