import {describe,expect,it} from 'vitest';
import {flapAnatomyDiagrams,getFlapAnatomyDiagram,hasFlapAnatomyDiagram} from './flapAnatomyDiagrams';
import {freeFlaps} from './freeFlapAtlas';
describe('interactive flap anatomy diagrams',()=>{
 const expected=[['alt','alt-anatomy'],['diep','diep-anatomy'],['fibula','fibula-anatomy']] as const;
 it('keeps figure keys in parity with the three workhorse flap records',()=>{
  for(const [flapId,figureKey] of expected){
   expect(getFlapAnatomyDiagram(flapId)?.figureKey).toBe(figureKey);
   expect(freeFlaps.find(f=>f.id===flapId)?.figureKey).toBe(figureKey);
   expect(hasFlapAnatomyDiagram(flapId)).toBe(true);
  }
  expect(freeFlaps).toHaveLength(12);
 });
 it('keeps every diagram pending independent surgeon review',()=>{
  for(const diagram of Object.values(flapAnatomyDiagrams))expect(diagram.visualReviewStatus).toBe('pending_surgeon_review');
 });
 it('defines 6–8 hotspots within the SVG viewBox',()=>{
  for(const diagram of Object.values(flapAnatomyDiagrams)){
   expect(diagram.hotspots.length).toBeGreaterThanOrEqual(6);
   expect(diagram.hotspots.length).toBeLessThanOrEqual(8);
   const usedLayers=new Set(diagram.hotspots.flatMap(h=>h.layers));
   expect([...usedLayers]).toEqual(expect.arrayContaining(['landmarks','planes','vascular','nerves']));
   expect(diagram.hotspots.some(h=>h.dangerZone)).toBe(true);
   for(const hotspot of diagram.hotspots){
    expect(hotspot.x).toBeGreaterThanOrEqual(0);expect(hotspot.x).toBeLessThanOrEqual(640);
    expect(hotspot.y).toBeGreaterThanOrEqual(0);expect(hotspot.y).toBeLessThanOrEqual(440);
    expect(hotspot.layers.length).toBeGreaterThan(0);
   }
  }
 });
 it('does not contain source narration or invented measurements',()=>{
  const content=JSON.stringify(flapAnatomyDiagrams);
  expect(content).not.toMatch(/according to (the )?(source|textbook|chapter)|the source (states|says)|page \d+|figure \d+/i);
  expect(content).not.toMatch(/\b\d+(?:\.\d+)?\s*(?:mm|cm|inches?|%)\b/i);
 });
 it('returns no diagram for other flap families',()=>{
  expect(getFlapAnatomyDiagram('rfff')).toBeUndefined();
  expect(hasFlapAnatomyDiagram('rfff')).toBe(false);
 });
});
