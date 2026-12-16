const url = "https://regcess.mscbs.es/regcessWeb/inicioBuscarCentrosAction.do";
const response = await fetch(url, {headers:{Accept:"text/html"}});
const html = await response.text();
const cookies = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [response.headers.get("set-cookie")].filter(Boolean);
const cookie = cookies.map(value=>value.split(";")[0]).filter(Boolean).join("; ");
function attr(source,name){const m=new RegExp(name+"\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))","i").exec(source);return m?(m[1]??m[2]??m[3]??""):"";}
function clean(value){return value.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();}
const formTag=[...html.matchAll(/<form\b[^>]*>/gi)].map(m=>m[0])[0]||"";
const formAction=attr(formTag,"action");
const inputs=[...html.matchAll(/<input\b[^>]*>/gi)].map(m=>({name:attr(m[0],"name"),value:attr(m[0],"value"),type:attr(m[0],"type")||"text"}));
const selects=[...html.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/gi)].map(m=>({name:attr(m[1],"name"),multiple:/\bmultiple\b/i.test(m[1]),options:[...m[2].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)].map(o=>({value:attr(o[1],"value"),text:clean(o[2])}))}));
const data=new URLSearchParams();
for(const input of inputs) if(input.type!=="submit"&&input.name) data.append(input.name,input.name==="nombreCentro"?"HOSPITAL":input.value);
for(const select of selects){
  if(!select.name) continue;
  if(select.multiple){
    for(const option of select.options.filter(o=>/^C1/i.test(o.value))) data.append(select.name,option.value);
  } else data.append(select.name,select.options[0]?.value??"");
}
const actionUrl=new URL(formAction,url).toString();
const result=await fetch(actionUrl,{method:"POST",headers:{Accept:"text/html",Referer:url,Origin:"https://regcess.mscbs.es","Content-Type":"application/x-www-form-urlencoded",...(cookie?{Cookie:cookie}:{})},body:data.toString(),redirect:"follow"});
const body=await result.text();
const rows=[...body.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].slice(0,10).map(m=>clean(m[0]));
process.stdout.write(JSON.stringify({getStatus:response.status,formAction,inputs:inputs.map(({name,value,type})=>({name,value,type})),selectedData:data.toString(),submitStatus:result.status,resultBytes:body.length,resultUrl:result.url,bodyStart:body.slice(0,1000),rows},null,2)+"\n");
