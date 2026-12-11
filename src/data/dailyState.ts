export function addDailyActivityXP<T extends {xp?:number}>(daily:T,activityReward:number):T {
  const reward=Number.isFinite(activityReward)?Math.max(0,Math.floor(activityReward)):0;
  return {...daily,xp:(Number(daily.xp)||0)+reward};
}
