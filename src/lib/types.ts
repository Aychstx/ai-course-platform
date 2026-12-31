export interface Course { id: string; title: string; category: string; level: string; price: number; instructor: string; status: 'Published' | 'Draft'; }
export interface Lesson { id: string; courseId: string; title: string; minutes: number; type: 'Video' | 'Live Class' | 'Quiz' | 'Assignment'; }
export interface Student { id: string; name: string; phone: string; courseId: string; progress: number; paid: number; }
