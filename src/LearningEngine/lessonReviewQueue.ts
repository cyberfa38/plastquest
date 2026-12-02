export type LessonReviewItem={lessonId:string;questionId:string;topic:string;tags:string[];prompt:string;misses:number;correctStreak:number;dueAt:string;lastAttemptAt:string;intervalDays:number;mastered:boolean};
const KEY='plastquest-spaced-review-v1';
const CORRECT_RECALL_INTERVALS=[1,3,7,14,30] as const;
export function readLessonReviewQueue():LessonReviewItem[]{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return []}}
export function writeLessonReviewQueue(items:LessonReviewItem[]){try{localStorage.setItem(KEY,JSON.stringify(items))}catch{}}
export function recordLessonAnswer(item:Omit<LessonReviewItem,'misses'|'correctStreak'|'dueAt'|'lastAttemptAt'|'intervalDays'|'mastered'>,correct:boolean,now=new Date()):LessonReviewItem{
 const all=readLessonReviewQueue();const prior=all.find(x=>x.lessonId===item.lessonId&&x.questionId===item.questionId);
 // A first correct recall earns a 1-day interval; a miss schedules an immediate retry.
 const nextIntervalIndex=prior?CORRECT_RECALL_INTERVALS.indexOf(prior.intervalDays as typeof CORRECT_RECALL_INTERVALS[number]):-1;
 const interval=correct?CORRECT_RECALL_INTERVALS[Math.min(nextIntervalIndex+1, CORRECT_RECALL_INTERVALS.length-1)]:0;
 const misses=(prior?.misses||0)+(correct?0:1),streak=correct?(prior?.correctStreak||0)+1:0;
 const due=new Date(now.getTime()+interval*86400000);
 const next:LessonReviewItem={...item,misses,correctStreak:streak,intervalDays:interval,dueAt:due.toISOString(),lastAttemptAt:now.toISOString(),mastered:streak>=4};
 writeLessonReviewQueue([...all.filter(x=>!(x.lessonId===item.lessonId&&x.questionId===item.questionId)),next]);return next;
}
export function getDueLessonReviews(now=new Date()):LessonReviewItem[]{return readLessonReviewQueue().filter(x=>!x.mastered&&new Date(x.dueAt)<=now).sort((a,b)=>a.dueAt.localeCompare(b.dueAt))}
