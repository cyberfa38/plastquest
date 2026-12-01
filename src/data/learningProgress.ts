export type StudySessionRecord={topic:string;completedStages:number[];recallRating?:number;applyRating?:number;lastStudied:string;dueAt:string;intervalDays:number;mastery:number;attempts:number};
export function recordStudyStage(previous:StudySessionRecord|undefined,topic:string,stage:number,rating=3,now=new Date()):StudySessionRecord{
 const prior=previous||{topic,completedStages:[],lastStudied:now.toISOString(),dueAt:now.toISOString(),intervalDays:0,mastery:0,attempts:0};
 const completedStages=[...new Set([...prior.completedStages,stage])].sort((a,b)=>a-b);
 const recallRating=stage===1?Math.max(1,Math.min(5,rating)):prior.recallRating;
 const applyRating=stage===2?Math.max(1,Math.min(5,rating)):prior.applyRating;
 const mastered=completedStages.includes(0)&&completedStages.includes(1)&&completedStages.includes(2)&&completedStages.includes(3);
 const quality=Math.round(((recallRating||3)+(applyRating||3))/2);
 const intervalDays=mastered?(quality>=4?Math.max(3,prior.intervalDays*2||3):quality===3?2:1):1;
 const due=new Date(now);due.setDate(due.getDate()+intervalDays);
 return {topic,completedStages,recallRating,applyRating,lastStudied:now.toISOString(),dueAt:due.toISOString(),intervalDays,mastery:mastered?Math.min(100,Math.max(prior.mastery,quality*20+20)):Math.max(prior.mastery,completedStages.length*15),attempts:prior.attempts+(stage===3?1:0)};
}
export function getStudyDue(records:Record<string,StudySessionRecord>,now=new Date()){return Object.values(records).filter(r=>new Date(r.dueAt)<=now).sort((a,b)=>new Date(a.dueAt).getTime()-new Date(b.dueAt).getTime());}
