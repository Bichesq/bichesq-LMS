import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { supabase } from '../server';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = Router();

// Login with Supabase
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Get user profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    // Generate JWT
    const token = jwt.sign(
      {
        sub: data.user.id,
        email: data.user.email,
        role: profile?.role || 'student'
      },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    );

    res.json({
      user: {
        id: data.user.id,
        email: data.user.email,
        role: profile?.role || 'student',
        profile
      },
      token
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// Register with Supabase
router.post('/register', async (req, res) => {
  try {
    const { email, password, full_name, role = 'student' } = req.body;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name,
          role
        }
      }
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Create profile
    if (data.user) {
      await supabase.from('profiles').insert({
        id: data.user.id,
        full_name,
        role
      });
    }

    res.status(201).json({
      message: 'Registration successful. Please check your email to confirm your account.',
      user: data.user
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Get current user
router.get('/me', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user!.id)
      .single();

    if (error) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ profile });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get user' });
  }
});

// Logout
router.post('/logout', authenticateToken, async (req: AuthRequest, res) => {
  try {
    await supabase.auth.signOut();
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Logout failed' });
  }
});

// Refresh token
router.post('/refresh', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user!.id)
      .single();

    const token = jwt.sign(
      {
        sub: req.user!.id,
        email: req.user!.email,
        role: profile?.role || 'student'
      },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    );

    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Token refresh failed' });
  }
});

export default router;