-- Seed data for demo purposes

-- Insert sample users (profiles will be created via auth triggers)
-- Note: In production, use Supabase Auth to create users

-- Sample courses
INSERT INTO courses (id, title, description, instructor_id, price, status, thumbnail_url, tags, difficulty, duration_hours) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Introduction to React', 'Learn the basics of React development', '550e8400-e29b-41d4-a716-446655440001', 49.99, 'published', 'https://example.com/react-thumb.jpg', ARRAY['react', 'javascript', 'frontend'], 'beginner', 10),
('550e8400-e29b-41d4-a716-446655440002', 'Advanced Node.js', 'Master server-side JavaScript with Node.js', '550e8400-e29b-41d4-a716-446655440001', 79.99, 'published', 'https://example.com/nodejs-thumb.jpg', ARRAY['nodejs', 'javascript', 'backend'], 'advanced', 15),
('550e8400-e29b-41d4-a716-446655440003', 'UI/UX Design Fundamentals', 'Create beautiful and user-friendly interfaces', '550e8400-e29b-41d4-a716-446655440003', 39.99, 'published', 'https://example.com/uiux-thumb.jpg', ARRAY['design', 'ui', 'ux'], 'intermediate', 8);

-- Sample modules for React course
INSERT INTO modules (course_id, title, description, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Getting Started with React', 'Introduction to React concepts', 1),
('550e8400-e29b-41d4-a716-446655440000', 'Components and Props', 'Building reusable components', 2),
('550e8400-e29b-41d4-a716-446655440000', 'State and Lifecycle', 'Managing component state', 3);

-- Sample lessons
INSERT INTO lessons (module_id, title, description, video_url, transcript, resources, order_index, duration_minutes) VALUES
((SELECT id FROM modules WHERE course_id = '550e8400-e29b-41d4-a716-446655440000' AND order_index = 1), 'What is React?', 'Understanding React fundamentals', 'https://vimeo.com/123456789', 'React is a JavaScript library for building user interfaces...', '[{"name": "React Docs", "url": "https://reactjs.org"}]', 1, 15),
((SELECT id FROM modules WHERE course_id = '550e8400-e29b-41d4-a716-446655440000' AND order_index = 1), 'Setting up Development Environment', 'Installing Node.js and creating your first React app', 'https://vimeo.com/123456790', 'To get started with React development...', '[{"name": "Node.js Download", "url": "https://nodejs.org"}]', 2, 20);

-- Sample enrollments
INSERT INTO enrollments (user_id, course_id, status) VALUES
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 'active'),
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 'completed');

-- Sample progress
INSERT INTO progress (user_id, lesson_id, completed, last_position_seconds) VALUES
('550e8400-e29b-41d4-a716-446655440004', (SELECT id FROM lessons LIMIT 1), true, 900),
('550e8400-e29b-41d4-a716-446655440004', (SELECT id FROM lessons LIMIT 1 OFFSET 1), false, 300);

-- Sample reviews
INSERT INTO reviews (user_id, course_id, rating, comment) VALUES
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440000', 5, 'Excellent course! Very comprehensive and well-structured.'),
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440000', 4, 'Great content, but could use more practical examples.');

-- Sample quiz
INSERT INTO quizzes (lesson_id, title, questions, passing_score) VALUES
((SELECT id FROM lessons LIMIT 1), 'React Fundamentals Quiz', '[
  {
    "question": "What is JSX?",
    "options": ["A JavaScript framework", "A syntax extension for JavaScript", "A CSS preprocessor", "A database query language"],
    "correctAnswer": 1
  },
  {
    "question": "Which method is used to update state in a React component?",
    "options": ["this.setState()", "this.updateState()", "this.changeState()", "this.modifyState()"],
    "correctAnswer": 0
  }
]', 70);

-- Sample announcement
INSERT INTO announcements (course_id, title, content, created_by) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Welcome to the Course!', 'Welcome everyone! We''re excited to have you in this React course. Please introduce yourself in the discussions.', '550e8400-e29b-41d4-a716-446655440001');

-- Sample discussion
INSERT INTO discussions (course_id, user_id, title, content) VALUES
('550e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440004', 'Introduction Thread', 'Hi everyone! I''m new to React and excited to learn. What should I focus on first?');