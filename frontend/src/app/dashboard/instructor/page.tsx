'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';

export default function InstructorDashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalStudents: 0, totalRevenue: 0 });

  useEffect(() => {
    if (user) {
      // Fetch instructor's courses and stats
      setCourses([
        { id: '1', title: 'React Basics', students: 150, revenue: 4500 },
        { id: '2', title: 'Advanced JavaScript', students: 89, revenue: 2670 },
      ]);
      setStats({ totalStudents: 239, totalRevenue: 7170 });
    }
  }, [user]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Instructor Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Total Students</h3>
          <p className="text-2xl font-bold">{stats.totalStudents}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Total Revenue</h3>
          <p className="text-2xl font-bold">${stats.totalRevenue}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">Courses Created</h3>
          <p className="text-2xl font-bold">{courses.length}</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4">My Courses</h2>
      <div className="space-y-4">
        {courses.map((course: any) => (
          <div key={course.id} className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold">{course.title}</h3>
            <div className="flex justify-between mt-2">
              <span>Students: {course.students}</span>
              <span>Revenue: ${course.revenue}</span>
            </div>
            <button className="mt-2 bg-blue-500 text-white px-4 py-2 rounded">Edit Course</button>
          </div>
        ))}
      </div>
    </div>
  );
}