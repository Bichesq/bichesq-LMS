import CourseCard from '@/components/CourseCard';

const mockCourses = [
  { id: '1', title: 'React Basics', description: 'Learn the fundamentals of React', price: 99, instructor_id: '1', status: 'published' as const, created_at: '', updated_at: '' },
  { id: '2', title: 'Advanced JavaScript', description: 'Deep dive into JavaScript', price: 149, instructor_id: '2', status: 'published' as const, created_at: '', updated_at: '' },
  { id: '3', title: 'Node.js for Beginners', description: 'Build server-side applications', price: 79, instructor_id: '3', status: 'published' as const, created_at: '', updated_at: '' },
];

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-8">Course Catalog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </main>
  );
}
