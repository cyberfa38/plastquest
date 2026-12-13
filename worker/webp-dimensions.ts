export function readWebpDimensions(bytes: Uint8Array): { width: number; height: number } | null {
 if(bytes.length<25||bytes[0]!==82||bytes[1]!==73||bytes[2]!==70||bytes[3]!==70||bytes[8]!==87||bytes[9]!==69||bytes[10]!==66||bytes[11]!==80)return null;
 const u32=(i:number)=>((bytes[i]|bytes[i+1]<<8|bytes[i+2]<<16|bytes[i+3]<<24)>>>0);
 if(u32(4)+8!==bytes.length)return null;
 const u24=(i:number)=>bytes[i]|bytes[i+1]<<8|bytes[i+2]<<16;
 const kind=String.fromCharCode(bytes[12],bytes[13],bytes[14],bytes[15]),len=u32(16);let width=0,height=0;
 // RIFF chunks include a one-byte pad for odd payload lengths; reject truncated chunks.
 if(len>bytes.length-20 || 20+len+(len&1)>bytes.length)return null;
 if(kind==="VP8X"){if(len<10||bytes.length<30)return null;width=u24(24)+1;height=u24(27)+1;}
 else if(kind==="VP8L"){if(len<5||bytes.length<25||bytes[20]!==0x2f)return null;const x=bytes[21],y=bytes[22],z=bytes[23],q=bytes[24];width=1+((y&63)<<8|x);height=1+((q&15)<<10|z<<2|(y&192)>>6);}
 else if(kind==="VP8 "){if(len<10||bytes.length<30||bytes[23]!==157||bytes[24]!==1||bytes[25]!==42)return null;width=(bytes[26]|bytes[27]<<8)&16383;height=(bytes[28]|bytes[29]<<8)&16383;}
 else return null;
 return width>0&&height>0&&width<=4096&&height<=4096?{width,height}:null;
}
