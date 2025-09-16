export interface User {
  id: string;
  role: 'admin' | 'instructor' | 'student';
  profile: {
    name?: string;
    picture?: string;
    bio?: string;
  };
}

export interface Course {
  id: string;
  title: string;
  description?: string;
  instructor_id: string;
  price: number;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface Module {
  id: string;
  course_id: string;
  title: string;
  order: number;
  created_at: string;
}

export interface Lesson {
  id: string;
  module_id: string;
  title: string;
  video_url?: string;
  resources: any[];
  order: number;
  created_at: string;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  payment_status: 'pending' | 'completed' | 'failed';
  enrolled_at: string;
}

export interface Progress {
  id: string;
  user_id: string;
  lesson_id: string;
  completed: boolean;
  last_position: number;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  course_id: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  stripe_payment_id?: string;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  course_id: string;
  rating: number;
  comment?: string;
  created_at: string;
}