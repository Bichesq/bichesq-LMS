'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);
  const [progress, setProgress] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      // Fetch enrolled courses and progress
      // For now, mock data
      setEnrolledCourses([
        { id: '1', title: 'React Basics', progress: 75 },
        { id: '2', title: 'Advanced JavaScript', progress: 50 },
      ]);
    }
  }, [user]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Student Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Enrolled Courses</h3>
          <p className="text-2xl font-bold">{enrolledCourses.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Completed Courses</h3>
          <p className="text-2xl font-bold">2</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Certificates Earned</h3>
          <p className="text-2xl font-bold">1</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">My Courses</h2>
      <div className="space-y-4">
        {enrolledCourses.map((course: any) => (
          <div key={course.id} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold">{course.title}</h3>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
              <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${course.progress}%` }}></div>
            </div>
            <p className="text-sm text-gray-600 mt-1">{course.progress}% Complete</p>
          </div>
        ))}
      </div>
    </div>
  );
}