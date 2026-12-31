import { useState } from 'react';
import type { Course, Lesson, Student } from '../lib/types';
import { uid } from '../lib/platform';
export function CourseForm({ add }: { add: (c: Course) => void }) {
  const [title, setTitle] = useState(''); const [category, setCategory] = useState('Technology'); const [level, setLevel] = useState('Beginner'); const [price, setPrice] = useState(8000);
  return <form className="card space-y-3" onSubmit={e => { e.preventDefault(); if (!title.trim()) return; add({ id: uid(), title, category, level, price, instructor: 'Ayesha Qaisar', status: 'Published' }); setTitle(''); }}>
    <h2 className="font-extrabold text-[#172333]">Add Course</h2>
    <div><label className="label">Title</label><input className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. ICS Computer Science" /></div>
    <div className="grid grid-cols-2 gap-2"><div><label className="label">Category</label><select className="input" value={category} onChange={e => setCategory(e.target.value)}><option>Academics</option><option>Technology</option><option>Professional</option></select></div>
    <div><label className="label">Level</label><input className="input" value={level} onChange={e => setLevel(e.target.value)} /></div></div>
    <div><label className="label">Fee (PKR)</label><input className="input" type="number" min="0" value={price} onChange={e => setPrice(+e.target.value)} /></div>
    <button className="btn-primary w-full">Publish Course</button></form>;
}
export function LessonForm({ courseId, add }: { courseId: string; add: (l: Lesson) => void }) {
  const [title, setTitle] = useState(''); const [minutes, setMinutes] = useState(45); const [type, setType] = useState<Lesson['type']>('Video');
  return <form className="card space-y-3" onSubmit={e => { e.preventDefault(); if (!title.trim() || !courseId) return; add({ id: uid(), courseId, title, minutes, type }); setTitle(''); }}>
    <h2 className="font-extrabold text-[#172333]">Add Lesson to Selected Course</h2>
    <div><label className="label">Lesson Title</label><input className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Chapter 1 complete lecture" /></div>
    <div className="grid grid-cols-2 gap-2"><div><label className="label">Type</label><select className="input" value={type} onChange={e => setType(e.target.value as Lesson['type'])}><option>Video</option><option>Live Class</option><option>Quiz</option><option>Assignment</option></select></div>
    <div><label className="label">Minutes</label><input className="input" type="number" min="1" value={minutes} onChange={e => setMinutes(+e.target.value)} /></div></div>
    <button className="btn-primary w-full">Add Lesson</button></form>;
}
export function StudentForm({ courses, add }: { courses: Course[]; add: (s: Student) => void }) {
  const [name, setName] = useState(''); const [phone, setPhone] = useState('92'); const [courseId, setCourseId] = useState(''); const [paid, setPaid] = useState(0);
  const cid = courseId || courses[0]?.id || '';
  return <form className="card space-y-3" onSubmit={e => { e.preventDefault(); if (!name.trim() || !cid) return; add({ id: uid(), name, phone, courseId: cid, progress: 0, paid }); setName(''); setPaid(0); }}>
    <h2 className="font-extrabold text-[#172333]">Enrol Student</h2>
    <div><label className="label">Name</label><input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Student name" /></div>
    <div><label className="label">WhatsApp Number</label><input className="input" value={phone} onChange={e => setPhone(e.target.value)} /></div>
    <div><label className="label">Course</label><select className="input" value={cid} onChange={e => setCourseId(e.target.value)}>{courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></div>
    <div><label className="label">Fee Paid (PKR)</label><input className="input" type="number" min="0" value={paid} onChange={e => setPaid(+e.target.value)} /></div>
    <button className="btn-primary w-full">Enrol Student</button></form>;
}
