import { useMemo, useState } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import CourseGrid from './components/CourseGrid';
import LessonList from './components/LessonList';
import StudentTable from './components/StudentTable';
import { CourseForm, LessonForm, StudentForm } from './components/Forms';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedCourses, seedLessons, seedStudents } from './lib/data';
import { stats } from './lib/platform';
import type { Course, Lesson, Student } from './lib/types';

export default function App() {
  const [courses, setCourses] = useLocalStorage<Course[]>('acp-courses', seedCourses);
  const [lessons, setLessons] = useLocalStorage<Lesson[]>('acp-lessons', seedLessons);
  const [students, setStudents] = useLocalStorage<Student[]>('acp-students', seedStudents);
  const [selected, setSelected] = useState('c3');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const visible = useMemo(() => courses.filter(c => (category === 'All' || c.category === category) && c.title.toLowerCase().includes(query.toLowerCase())), [courses, query, category]);
  const course = courses.find(c => c.id === selected);
  return <div className="min-h-screen">
    <Header />
    <main className="mx-auto max-w-7xl space-y-5 px-5 py-6">
      <StatsBar s={stats(courses, lessons, students)} />
      <section className="card flex flex-wrap gap-3">
        <input className="input max-w-sm" placeholder="Search courses..." value={query} onChange={e => setQuery(e.target.value)} />
        {['All', 'Academics', 'Technology', 'Professional'].map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? 'btn-primary' : 'btn-soft'}>{c}</button>)}
      </section>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <CourseGrid courses={visible} lessons={lessons} students={students} selected={selected} select={setSelected} />
          <LessonList course={course} lessons={lessons.filter(l => l.courseId === selected)} />
        </div>
        <div className="space-y-5">
          <CourseForm add={c => { setCourses([c, ...courses]); setSelected(c.id); }} />
          <LessonForm courseId={selected} add={l => setLessons([...lessons, l])} />
          <StudentForm courses={courses} add={s => setStudents([s, ...students])} />
        </div>
      </div>
      <StudentTable students={students} courses={courses}
        bump={(id, d) => setStudents(students.map(s => s.id === id ? { ...s, progress: Math.min(100, s.progress + d) } : s))}
        payFull={id => setStudents(students.map(s => s.id === id ? { ...s, paid: courses.find(c => c.id === s.courseId)?.price ?? s.paid } : s))}
        remove={id => setStudents(students.filter(s => s.id !== id))} />
      <footer className="card text-center text-sm">
        <b>AI Online Course Platform</b> by Ayesha Qaisar — Professional Web Developer, Researcher and Mentor.<br />
        Custom full-stack version with student logins, video lessons, quizzes, certificates, online payments and cloud database: contact <a className="font-bold underline" href="mailto:aychstx@gmail.com">aychstx@gmail.com</a> · <a className="font-bold underline" href="https://ayeshaqaisar.aychstx.workers.dev">Website</a> · <a className="font-bold underline" href="https://www.linkedin.com/in/aychstx/">LinkedIn</a><br />
        <span className="text-slate-500">Demo data is saved in your browser only. Copyright © 2026 Ayesha Qaisar. All Rights Reserved.</span>
      </footer>
    </main>
  </div>;
}
