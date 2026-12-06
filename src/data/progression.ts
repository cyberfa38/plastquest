export type SkillId='clinical-assessment'|'anatomy'|'investigations'|'decision-making'|'operative-planning'|'complications'|'communication'|'reconstruction';
export type Skill = {id:SkillId;name:string;description:string;icon:string;prerequisites?:SkillId[];unlockAt:number;unlocked?:boolean};
export type Achievement = {id:string;name:string;description:string;icon:string;earned:boolean;progress:number;target:number;rarity:'Common'|'Rare'|'Epic'|'Legendary'};
export type ProgressionSnapshot={xp:number;streak:number;health:'Ready';level:number;levelName:string;levelXp:number;nextLevelXp:number;mastery:number;skills:Skill[];achievements:Achievement[];earnedAchievements:number};
const MAX_LEVEL=30;
const levelNames=['Intern','Junior Resident','Resident','Senior Resident','Fellow','Consultant','Master Surgeon','Legend'];
// Level costs increase steadily. Level 30 takes roughly 33,000 XP (~3–4 months of consistent play).
export function xpForLevel(level:number){return Math.round(650+Math.max(0,level-1)*35);}
export function xpRequiredForLevel(level:number){let total=0;for(let l=1;l<level;l++)total+=xpForLevel(l);return total;}
export function getLevel(xp:number){const safe=Math.max(0,xp);let level=1;while(level<MAX_LEVEL&&safe>=xpRequiredForLevel(level+1))level++;const levelStart=xpRequiredForLevel(level);const nextLevelXp=level===MAX_LEVEL?0:xpForLevel(level);return {level,levelName:levelNames[Math.min(level-1,levelNames.length-1)],levelXp:safe-levelStart,nextLevelXp,levelStart,totalForNext:level===MAX_LEVEL?levelStart:levelStart+nextLevelXp,maxLevel:level===MAX_LEVEL};}
export const skillTree:Skill[]=[
{id:'clinical-assessment',name:'Clinical Assessment',description:'History, examination and prioritisation',icon:'🩺',unlockAt:0},
{id:'anatomy',name:'Anatomy',description:'Applied surgical anatomy',icon:'🧠',unlockAt:0},
{id:'investigations',name:'Investigations',description:'Choose and interpret appropriate tests',icon:'🔎',prerequisites:['clinical-assessment'],unlockAt:500},
{id:'decision-making',name:'Clinical Decision-making',description:'Diagnosis, options and rationale',icon:'⚖️',prerequisites:['clinical-assessment','anatomy'],unlockAt:1500},
{id:'operative-planning',name:'Operative Planning',description:'Procedures, steps and technical strategy',icon:'🛠️',prerequisites:['anatomy','decision-making'],unlockAt:3500},
{id:'complications',name:'Complications & Safety',description:'Prevention, recognition and management',icon:'🛡️',prerequisites:['clinical-assessment','decision-making'],unlockAt:6000},
{id:'reconstruction',name:'Reconstructive Strategy',description:'Defect analysis and reconstructive options',icon:'🧩',prerequisites:['anatomy','operative-planning'],unlockAt:10000},
{id:'communication',name:'Surgical Communication',description:'Clear case presentation and defence',icon:'🎤',prerequisites:['clinical-assessment','decision-making'],unlockAt:15000}
];
export function buildProgression(input:{xp:number;completedTopics:number;examAttempts:number;bestExamPercent:number;casesCompleted:number;streak:number;masteryScore?:number;dailyReviews:number;masteredWeakPoints:number;dailyQuestComplete:number}):ProgressionSnapshot{
 const {level,levelName,levelXp,nextLevelXp}=getLevel(input.xp);
 const mastery=Math.max(0,Math.min(100,input.masteryScore??Math.min(100,Math.round((input.completedTopics/(Math.max(1,input.completedTopics+12)))*100))));
 const skills=skillTree.map(s=>({...s,unlocked:input.xp>=s.unlockAt&&(s.prerequisites||[]).every(p=>input.xp>=skillTree.find(x=>x.id===p)!.unlockAt)}));
 const achievementDefs=[
 {id:'first-topic',name:'First Steps',description:'Complete your first curriculum topic',icon:'📚',progress:input.completedTopics,target:1},
 {id:'topic-explorer',name:'Explorer',description:'Complete 5 curriculum topics',icon:'🗺️',progress:input.completedTopics,target:5},
 {id:'deep-learner',name:'Deep Learner',description:'Complete 20 topics',icon:'🧠',progress:input.completedTopics,target:20},
 {id:'first-case',name:'Case Starter',description:'Complete a clinical case',icon:'🏥',progress:input.casesCompleted,target:1},
 {id:'case-collector',name:'Case Collector',description:'Complete 10 clinical cases',icon:'📋',progress:input.casesCompleted,target:10},
 {id:'first-boss',name:'Boss Challenger',description:'Attempt a Boss Exam',icon:'⚔️',progress:input.examAttempts,target:1},
 {id:'exam-ace',name:'Exam Ace',description:'Achieve 80% or higher in a Boss Exam',icon:'🏆',progress:input.bestExamPercent,target:80},
 {id:'streak-3',name:'Consistency',description:'Reach a 3-day streak',icon:'🔥',progress:input.streak,target:3},
 {id:'streak-7',name:'Weekly Warrior',description:'Reach a 7-day streak',icon:'🌟',progress:input.streak,target:7},
 {id:'level-5',name:'Rising Surgeon',description:'Reach Level 5',icon:'⬆️',progress:level,target:5},
 {id:'level-10',name:'Veteran',description:'Reach Level 10',icon:'💎',progress:level,target:10},
 {id:'mastery-100',name:'Mastery Milestone',description:'Complete 12 topics',icon:'🎯',progress:input.completedTopics,target:12},
 {id:'level-30',name:'Legendary Surgeon',description:'Reach maximum Level 30',icon:'👑',progress:level,target:30},
 {id:'streak-14',name:'Unbreakable',description:'Reach a 14-day streak',icon:'🛡️',progress:input.streak,target:14},
 {id:'streak-30',name:'Iron Discipline',description:'Reach a 30-day streak',icon:'🏅',progress:input.streak,target:30},
 {id:'review-first',name:'First Review',description:'Complete your first weak-point review',icon:'🔍',progress:input.dailyReviews,target:1},
 {id:'review-7',name:'Review Specialist',description:'Complete 7 daily weak-point reviews',icon:'🧠',progress:input.dailyReviews,target:7},
 {id:'review-30',name:'Review Machine',description:'Complete 30 daily weak-point reviews',icon:'📚',progress:input.dailyReviews,target:30},
 {id:'master-1',name:'Weak Point Hunter',description:'Master 1 weak point',icon:'🎯',progress:input.masteredWeakPoints,target:1},
 {id:'master-5',name:'Precision Surgeon',description:'Master 5 weak points',icon:'🥇',progress:input.masteredWeakPoints,target:5},
 {id:'master-10',name:'Clinical Master',description:'Master 10 weak points',icon:'💠',progress:input.masteredWeakPoints,target:10},
 {id:'daily-complete',name:'Daily Champion',description:'Complete all daily quest categories in one day',icon:'⚡',progress:input.dailyQuestComplete,target:1},
 {id:'triple-threat',name:'Triple Threat',description:'Reach 7-day streak, 7 reviews and 5 mastered weak points',icon:'🌟',progress:Math.min(input.streak>=7?1:0,input.dailyReviews>=7?1:0,input.masteredWeakPoints>=5?1:0),target:1},
 {id:'elite-reviewer',name:'Elite Reviewer',description:'Complete 30 reviews and master 10 weak points',icon:'👑',progress:Math.min(input.dailyReviews>=30?1:0,input.masteredWeakPoints>=10?1:0),target:1}
 ];
 const achievements=achievementDefs.map(a=>({...a,earned:a.progress>=a.target,rarity:(['streak-30','level-30','elite-reviewer'].includes(a.id)?'Legendary':['streak-14','master-10','triple-threat','review-30'].includes(a.id)?'Epic':['topic-explorer','deep-learner','case-collector','streak-7','level-5','level-10','review-7','master-5'].includes(a.id)?'Rare':'Common') as Achievement['rarity']}));
 return {xp:input.xp,streak:input.streak,health:'Ready',level,levelName,levelXp,nextLevelXp,mastery,skills,achievements,earnedAchievements:achievements.filter(a=>a.earned).length};
}
