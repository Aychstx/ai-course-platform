import type { Course, Lesson, Student } from './types';
export const seedCourses: Course[] = [
  { id: 'c1', title: 'Matric Science Complete', category: 'Academics', level: 'Matric', price: 4000, instructor: 'Ayesha Qaisar', status: 'Published' },
  { id: 'c2', title: 'FSc Pre-Medical Mastery', category: 'Academics', level: 'Intermediate', price: 4000, instructor: 'Ayesha Qaisar', status: 'Published' },
  { id: 'c3', title: 'Python Programming Pro', category: 'Technology', level: 'Beginner to Advanced', price: 12000, instructor: 'Ayesha Qaisar', status: 'Published' },
  { id: 'c4', title: 'AI and Generative AI', category: 'Technology', level: 'Intermediate', price: 15000, instructor: 'Ayesha Qaisar', status: 'Published' },
  { id: 'c5', title: 'Full-Stack Web Development', category: 'Technology', level: 'Advanced', price: 25000, instructor: 'Ayesha Qaisar', status: 'Published' },
  { id: 'c6', title: 'Freelancing Launchpad', category: 'Professional', level: 'Beginner', price: 8000, instructor: 'Ayesha Qaisar', status: 'Draft' },
];
export const seedLessons: Lesson[] = [
  { id: 'l1', courseId: 'c3', title: 'Python setup and first program', minutes: 45, type: 'Video' },
  { id: 'l2', courseId: 'c3', title: 'Variables, loops and functions', minutes: 60, type: 'Live Class' },
  { id: 'l3', courseId: 'c3', title: 'Python concepts quiz', minutes: 20, type: 'Quiz' },
  { id: 'l4', courseId: 'c1', title: 'Physics numericals practice', minutes: 50, type: 'Live Class' },
  { id: 'l5', courseId: 'c4', title: 'Prompt engineering foundations', minutes: 55, type: 'Video' },
  { id: 'l6', courseId: 'c5', title: 'React components and state', minutes: 70, type: 'Video' },
];
export const seedStudents: Student[] = [
  { id: 's1', name: 'Fatima Noor', phone: '923001234567', courseId: 'c3', progress: 68, paid: 12000 },
  { id: 's2', name: 'Ali Raza', phone: '923001234568', courseId: 'c1', progress: 42, paid: 2000 },
  { id: 's3', name: 'Hira Shahid', phone: '923001234569', courseId: 'c4', progress: 85, paid: 15000 },
  { id: 's4', name: 'Usman Tariq', phone: '923001234570', courseId: 'c5', progress: 25, paid: 10000 },
];
