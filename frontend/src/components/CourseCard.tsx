import Link from 'next/link';
import { Course } from '../../../shared/types';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
      <p className="text-gray-600 mb-4">{course.description}</p>
      <p className="text-lg font-bold mb-4">${course.price}</p>
      <Link href={`/courses/${course.id}`} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        View Course
      </Link>
    </div>
  );
}