import { describe, expect, it } from "vitest";
import { addDailyActivityXP } from "../src/data/dailyState";

describe("daily activity XP composition",()=>{
  it("preserves guest streak milestone XP when a same-update activity reward is added",()=>{
    const daily={xp:75,streak:3,rewardLedger:["streak:3"],dailyQuest:{counts:{review:1}}};
    expect(addDailyActivityXP(daily,10)).toMatchObject({xp:85,streak:3,rewardLedger:["streak:3"]});
  });
  it("preserves larger one-time streak milestones and ignores invalid rewards",()=>{
    const daily={xp:1400,streak:30,rewardLedger:["streak:3","streak:7","streak:14","streak:30"]};
    expect(addDailyActivityXP(daily,30).xp).toBe(1430);
    expect(addDailyActivityXP(daily,Number.NaN).xp).toBe(1400);
  });
});
