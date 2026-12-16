const url = "https://regcess.mscbs.es/regcessWeb/inicioBuscarCentrosAction.do";
const response = await fetch(url, { headers: { Accept: "text/html" }, redirect: "follow" });
const html = await response.text();
const cookies = typeof response.headers.getSetCookie === "function"
  ? response.headers.getSetCookie()
  : [response.headers.get("set-cookie")].filter(Boolean);
const cookieHeader = cookies.map(value => value.split(";")[0]).filter(Boolean).join("; ");
function attr(source, name) {
  const match = new RegExp(name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i").exec(source);
  return match ? (match[1] ?? match[2] ?? match[3] ?? "") : "";
}
function clean(value) { return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); }
const formTag = [...html.matchAll(/<form\b[^>]*>/gi)].map(match => match[0])[0] || "";
const formBlock = /<form\b[^>]*>[\s\S]*?<\/form>/i.exec(html)?.[0] || "";
const formAction = attr(formTag, "action");
const formMethod = (attr(formTag, "method") || "get").toLowerCase();
const inputs = [...html.matchAll(/<input\b[^>]*>/gi)].map(match => ({
  name: attr(match[0], "name"), value: attr(match[0], "value"), type: attr(match[0], "type") || "text", tag: match[0]
}));
const selects = [...html.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/gi)].map(match => ({
  name: attr(match[1], "name"),
  multiple: /\bmultiple\b/i.test(match[1]),
  options: [...match[2].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)].map(option => ({
    value: attr(option[1], "value"), text: clean(option[2])
  }))
}));
const scriptSnippets = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1]).filter(source => /metodo|codAgente|nombreCentro|alTipoCentros|tramitarBuscar/i.test(source))
  .map(source => source.slice(0, 3000));
process.stdout.write(JSON.stringify({
  getStatus: response.status, pageBytes: html.length, cookieReceived: Boolean(cookieHeader),
  formTag, formAction, formMethod,
  submitButtons: inputs.filter(input => input.type === "submit").map(input => input.tag),
  hiddenInputs: inputs.filter(input => input.type === "hidden").map(({name,value})=>({name,value})),
  selects: selects.map(({name,multiple,options})=>({name,multiple,options:options.slice(0,30)})),
  scriptSnippets
}, null, 2) + "\n");
const nameInput = inputs.find(input => /nombreCentro/i.test(input.name));
if (!formTag || !nameInput || !formAction) process.exit(0);
const data = new URLSearchParams();
for (const input of inputs) if (input.type === "hidden" && input.name) data.append(input.name, input.value);
data.set(nameInput.name, "HOSPITAL");
data.set("metodo", "buscar");
for (const select of selects) {
  if (!select.name) continue;
  const hospitalOptions = select.options.filter(option => /^C1/i.test(option.value));
  if (hospitalOptions.length) for (const option of hospitalOptions) data.append(select.name, option.value);
}
const actionUrl = new URL(formAction, url).toString();
const submitted = await fetch(actionUrl, {
  method: formMethod === "get" ? "GET" : "POST",
  headers: {
    Accept: "text/html", Referer: url,
    ...(formMethod === "get" ? {} : {"Content-Type":"application/x-www-form-urlencoded"}),
    ...(cookieHeader ? {Cookie:cookieHeader} : {})
  },
  ...(formMethod === "get" ? {} : {body:data.toString()}),
  redirect: "follow"
});
const resultHtml = await submitted.text();
const rowMatches = [...resultHtml.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].slice(0,8).map(row => clean(row[0]));
process.stdout.write(JSON.stringify({
  submitStatus: submitted.status, resultBytes: resultHtml.length, resultUrl: submitted.url,
  resultTitle: (/<title[^>]*>([\s\S]*?)<\/title>/i.exec(resultHtml)?.[1] || "").trim(),
  bodyStart: resultHtml.slice(0,1200), rowSamples: rowMatches
}, null, 2) + "\n");
