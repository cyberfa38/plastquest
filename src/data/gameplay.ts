import { getLevel, skillTree } from './progression';
export type ActivityType='learn'|'recall'|'case'|'oral'|'review';
export type MasteryRecord={topic:string;score:number;activityScores:Partial<Record<ActivityType,number>>;lastActivity:string};
export type Quest={id:string;title:string;description:string;goal:number;rewardXP:number;kind:'topics'|'cases'|'exams'|'reviews';progress:number;completed:boolean};
export const activityXP:Record<ActivityType,number>={learn:10,recall:15,case:30,oral:25,review:10};
export const achievementRewards:Record<string,number>={'first-topic':50,'topic-explorer':100,'deep-learner':200,'first-case':75,'case-collector':150,'first-boss':75,'exam-ace':150,'streak-3':75,'streak-7':200,'level-5':250,'level-10':500,'mastery-100':200,'streak-14':350,'streak-30':1000,'review-first':50,'review-7':150,'review-30':400,'master-1':100,'master-5':300,'master-10':750,'daily-complete':100,'triple-threat':500,'elite-reviewer':1000};
export function updateMastery(previous:MasteryRecord|undefined,topic:string,activity:ActivityType,score:number,now=new Date().toISOString()):MasteryRecord{
 const safe=Math.max(0,Math.min(100,score));const activities={...(previous?.activityScores||{}),[activity]:Math.max(previous?.activityScores?.[activity]||0,safe)};
 const values=Object.values(activities).filter((v):v is number=>typeof v==='number');
 const weighted=activities.recall!==undefined&&activities.case!==undefined?Math.round(values.reduce((a,b)=>a+b,0)/values.length):Math.round(values.reduce((a,b)=>a+b,0)/values.length*.8);
 return {topic,score:Math.max(previous?.score||0,Math.min(100,weighted)),activityScores:activities,lastActivity:now};
}
export function getSkillUnlocks(xp:number){return skillTree.map(s=>({...s,unlocked:xp>=s.unlockAt&&(s.prerequisites||[]).every(p=>xp>=skillTree.find(x=>x.id===p)!.unlockAt)}));}
export function buildQuests(input:{topics:number;cases:number;exams:number;reviews:number}):Quest[]{
 const defs=[{id:'quest-topics-3',title:'Study Explorer',description:'Complete 3 curriculum topics',goal:3,rewardXP:60,kind:'topics' as const,progress:input.topics},{id:'quest-case-1',title:'Case Practice',description:'Complete 1 clinical case',goal:1,rewardXP:50,kind:'cases' as const,progress:input.cases},{id:'quest-boss-1',title:'Challenge the Boss',description:'Attempt 1 Boss Exam',goal:1,rewardXP:75,kind:'exams' as const,progress:input.exams},{id:'quest-review-5',title:'Knowledge Maintenance',description:'Complete 5 review activities',goal:5,rewardXP:50,kind:'reviews' as const,progress:input.reviews}];
 return defs.map(q=>({...q,completed:q.progress>=q.goal}));
}
export function applyOneTimeRewards(input:{xp:number;ledger:string[];earnedAchievementIds:string[];newAchievementIds:string[];questLedger:string[];newQuestIds:string[]}){
 let xp=input.xp;const ledger=[...input.ledger];const achievementIds=[...input.earnedAchievementIds];const questLedger=[...input.questLedger];
 for(const id of input.newAchievementIds)if(!ledger.includes('achievement:'+id)){xp+=achievementRewards[id]||0;ledger.push('achievement:'+id);achievementIds.push(id);}
 for(const id of input.newQuestIds)if(!ledger.includes('quest:'+id)){const q=buildQuests({topics:0,cases:0,exams:0,reviews:0}).find(x=>x.id===id);xp+=q?.rewardXP||0;ledger.push('quest:'+id);questLedger.push(id);}
 return {xp,ledger,achievementIds,questLedger};
}
export function nextSkillUnlock(xp:number){const unlocked=getSkillUnlocks(xp).filter(s=>s.unlocked).length;return {unlocked,total:skillTree.length,next:getSkillUnlocks(xp).find(s=>!s.unlocked)};}
export function levelRewardThreshold(xp:number){const l=getLevel(xp);return {level:l.level,xpToNext:l.nextLevelXp-l.levelXp};}
