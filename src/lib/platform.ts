import type { Course, Lesson, Student } from './types';
export const money = (n: number) => 'PKR ' + n.toLocaleString('en-PK');
export const uid = () => Math.random().toString(36).slice(2, 9);
export function stats(courses: Course[], lessons: Lesson[], students: Student[]) {
  const revenue = students.reduce((a, s) => a + s.paid, 0);
  const due = students.reduce((a, s) => { const c = courses.find(x => x.id === s.courseId); return a + Math.max(0, (c?.price ?? 0) - s.paid); }, 0);
  const avg = students.length ? Math.round(students.reduce((a, s) => a + s.progress, 0) / students.length) : 0;
  return { courses: courses.filter(c => c.status === 'Published').length, lessons: lessons.length, students: students.length, revenue, due, avg };
}
export const waLink = (phone: string, msg: string) => `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
