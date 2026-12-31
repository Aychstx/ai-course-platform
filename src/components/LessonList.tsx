import type { Course, Lesson } from '../lib/types';
export default function LessonList({ course, lessons }: { course?: Course; lessons: Lesson[] }) {
  return <section className="card"><h2 className="text-lg font-extrabold text-[#172333]">Lessons</h2><p className="mb-3 text-sm text-slate-500">{course ? course.title : 'Select a course'}</p>
    <ul className="space-y-2">{lessons.map((l, i) => <li key={l.id} className="flex items-center justify-between rounded-xl bg-[#f8ede5] px-3 py-2 text-sm"><span><b>{i + 1}. {l.title}</b></span><span className="font-semibold">{l.type} · {l.minutes} min</span></li>)}</ul>
    {!lessons.length && <p className="text-sm text-slate-500">No lessons yet. Add the first lesson below.</p>}</section>;
}
