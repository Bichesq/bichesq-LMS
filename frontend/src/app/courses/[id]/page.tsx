'use client';

import { notFound } from 'next/navigation';
import { useState, useEffect, use } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';

const mockCourses = [
  { id: '1', title: 'React Basics', description: 'Learn the fundamentals of React', price: 99, instructor_id: '1', status: 'published' as const, created_at: '', updated_at: '' },
  { id: '2', title: 'Advanced JavaScript', description: 'Deep dive into JavaScript', price: 149, instructor_id: '2', status: 'published' as const, created_at: '', updated_at: '' },
  { id: '3', title: 'Node.js for Beginners', description: 'Build server-side applications', price: 79, instructor_id: '3', status: 'published' as const, created_at: '', updated_at: '' },
];

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CourseDetail({ params }: PageProps) {
  const { session } = useAuth();
  const [enrolled, setEnrolled] = useState(false);
  // Fixed: Use the 'use' hook to await params in Next.js 15
  const resolvedParams = use(params);
  const course = mockCourses.find(c => c.id === resolvedParams.id);

  useEffect(() => {
    // Check if user is enrolled (mock for now)
    setEnrolled(false);
  }, [session]);

  if (!course) {
    notFound();
  }

  const handleEnroll = async () => {
    if (session) {
      try {
        await api.enroll(course.id, session.access_token);
        setEnrolled(true);
        alert('Enrolled successfully!');
      } catch (error) {
        alert('Enrollment failed');
      }
    }
  };

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      <p className="text-lg mb-4">{course.description}</p>
      <p className="text-xl font-bold mb-4">${course.price}</p>
      {enrolled ? (
        <p className="text-green-600 font-semibold">You are enrolled in this course!</p>
      ) : (
        <button onClick={handleEnroll} className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600">
          Enroll Now
        </button>
      )}
    </main>
  );
}