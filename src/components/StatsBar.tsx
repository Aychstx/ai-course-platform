import { money } from '../lib/platform';
export default function StatsBar({ s }: { s: { courses: number; lessons: number; students: number; revenue: number; due: number; avg: number } }) {
  const items = [['Published Courses', s.courses], ['Lessons', s.lessons], ['Students', s.students], ['Average Progress', s.avg + '%'], ['Revenue Collected', money(s.revenue)], ['Fees Due', money(s.due)]];
  return <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">{items.map(([k, v]) => <div key={k} className="card text-center"><p className="text-xl font-extrabold text-[#172333]">{v}</p><p className="text-xs font-semibold text-slate-500">{k}</p></div>)}</section>;
}
