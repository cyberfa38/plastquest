import {describe,expect,it} from "vitest";
import {readFile} from "node:fs/promises";
import {readWebpDimensions} from "../worker/webp-dimensions";
function fixture(k:"VP8 "|"VP8L"|"VP8X",w:number,h:number){const payloadLength=k==="VP8L"?5:10,n=20+payloadLength+(payloadLength&1),b=new Uint8Array(n);const p=(i:number,v:number)=>{b[i]=v&255;b[i+1]=v>>>8&255;b[i+2]=v>>>16&255;b[i+3]=v>>>24&255;};b.set([82,73,70,70]);p(4,n-8);b.set([87,69,66,80],8);for(let i=0;i<4;i++)b[12+i]=k.charCodeAt(i);p(16,payloadLength);if(k==="VP8X"){let x=w-1,y=h-1;b[24]=x&255;b[25]=x>>>8&255;b[26]=x>>>16;b[27]=y&255;b[28]=y>>>8&255;b[29]=y>>>16;}else if(k==="VP8L"){b[20]=47;let z=(w-1&16383)|((h-1&16383)<<14);b[21]=z&255;b[22]=z>>>8&255;b[23]=z>>>16&255;b[24]=z>>>24&15;}else{b[23]=157;b[24]=1;b[25]=42;b[26]=w&255;b[27]=w>>>8&63;b[28]=h&255;b[29]=h>>>8&63;}return b;}
describe("WebP dimensions",()=>{it.each(["VP8 ","VP8L","VP8X"] as const)("parses %s",k=>expect(readWebpDimensions(fixture(k,1200,900))).toEqual({width:1200,height:900}));it("rejects malformed and truncated data",()=>{let x=fixture("VP8X",1200,900);x[0]=0;expect(readWebpDimensions(x)).toBeNull();expect(readWebpDimensions(fixture("VP8X",1200,900).slice(0,27))).toBeNull();x=fixture("VP8X",1200,900);x[4]--;expect(readWebpDimensions(x)).toBeNull();x=fixture("VP8X",1200,900);x[12]=88;expect(readWebpDimensions(x)).toBeNull();});it("rejects zero and >4096 dimensions",()=>{let x=fixture("VP8 ",1200,900);x[26]=x[27]=x[28]=x[29]=0;expect(readWebpDimensions(x)).toBeNull();expect(readWebpDimensions(fixture("VP8X",4097,900))).toBeNull();expect(readWebpDimensions(fixture("VP8L",4097,900))).toBeNull();});
  it("parses the real approved PMMC anatomy WebP from disk as 800x600",async()=>{
    const bytes=new Uint8Array(await readFile(new URL("../public/assets/flaps/wave1/pmmc-anatomy-approved.webp",import.meta.url)));
    expect(readWebpDimensions(bytes)).toEqual({width:800,height:600});
  });
  it("parses the real approved Rhomboid design WebP from disk as 800x600",async()=>{
    const bytes=new Uint8Array(await readFile(new URL("../public/assets/flaps/local-wave1/rhomboid-design-approved.webp",import.meta.url)));
    expect(readWebpDimensions(bytes)).toEqual({width:800,height:600});
  });
});
