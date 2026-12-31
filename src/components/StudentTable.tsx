import type { Course, Student } from '../lib/types';
import { money, waLink } from '../lib/platform';
export default function StudentTable({ students, courses, bump, payFull, remove }: { students: Student[]; courses: Course[]; bump: (id: string, d: number) => void; payFull: (id: string) => void; remove: (id: string) => void }) {
  return <section className="card overflow-x-auto"><h2 className="mb-4 text-lg font-extrabold text-[#172333]">Students, Progress and Payments</h2>
    <table className="w-full min-w-[720px] text-left text-sm"><thead><tr className="text-xs uppercase text-slate-500"><th className="py-2">Student</th><th>Course</th><th>Progress</th><th>Paid / Fee</th><th>Actions</th></tr></thead>
    <tbody>{students.map(s => { const c = courses.find(x => x.id === s.courseId); const due = Math.max(0, (c?.price ?? 0) - s.paid); return <tr key={s.id} className="border-t border-[#e8cfc0]">
      <td className="py-3"><b>{s.name}</b><br /><span className="text-slate-500">{s.phone}</span></td><td>{c?.title ?? '—'}</td>
      <td><div className="h-2 w-28 rounded bg-[#e8cfc0]"><div className="h-2 rounded bg-[#172333]" style={{ width: s.progress + '%' }} /></div><span className="font-bold">{s.progress}%</span> <button className="btn-soft !px-2 !py-0" onClick={() => bump(s.id, 10)}>+10%</button></td>
      <td>{money(s.paid)} / {money(c?.price ?? 0)}<br /><span className={due ? 'font-bold text-red-600' : 'font-bold text-emerald-700'}>{due ? money(due) + ' due' : 'Fully paid'}</span></td>
      <td className="space-x-1 whitespace-nowrap"><a className="btn-soft inline-block" target="_blank" rel="noreferrer" href={waLink(s.phone, `Assalamualaikum ${s.name}, your course progress is ${s.progress}%. ${due ? 'Your remaining fee is ' + money(due) + '.' : 'Your fee is fully paid. Thank you!'}`)}>WhatsApp</a>{due > 0 && <button className="btn-primary" onClick={() => payFull(s.id)}>Mark Paid</button>}<button className="btn-soft" onClick={() => remove(s.id)}>Delete</button></td>
    </tr>; })}</tbody></table>{!students.length && <p className="text-sm text-slate-500">No students enrolled yet.</p>}</section>;
}
