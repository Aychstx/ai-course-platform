import type { Course, Lesson, Student } from '../lib/types';
import { money } from '../lib/platform';
export default function CourseGrid({ courses, lessons, students, selected, select }: { courses: Course[]; lessons: Lesson[]; students: Student[]; selected: string; select: (id: string) => void }) {
  return <section className="card"><h2 className="mb-4 text-lg font-extrabold text-[#172333]">Courses</h2><div className="grid gap-3 md:grid-cols-2">
    {courses.map(c => <button key={c.id} onClick={() => select(c.id)} className={`rounded-2xl border p-4 text-left transition ${selected === c.id ? 'border-[#172333] bg-[#f8ede5]' : 'border-[#e8cfc0] bg-white hover:bg-[#f8ede5]'}`}>
      <div className="flex justify-between gap-2"><span className="rounded-full bg-[#e8cfc0] px-2 py-1 text-xs font-bold">{c.category}</span><span className="text-xs font-bold text-emerald-700">{c.status}</span></div>
      <h3 className="mt-2 font-extrabold text-[#172333]">{c.title}</h3><p className="text-sm text-slate-500">{c.level} · {c.instructor}</p>
      <p className="mt-2 text-sm font-semibold">{money(c.price)} · {lessons.filter(l => l.courseId === c.id).length} lessons · {students.filter(s => s.courseId === c.id).length} students</p>
    </button>)}
  </div>{!courses.length && <p className="text-sm text-slate-500">No courses match your search.</p>}</section>;
}
