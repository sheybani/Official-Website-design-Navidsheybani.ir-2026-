(() => {
  "use strict";
  const STORAGE_KEY = "navid-content-research-kit-fa-v0.1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const status = $("#saveStatus");
  const sourceBody = $("#sourceRows");
  const competitorBody = $("#competitorRows");
  let sources = [];
  let competitors = [];
  let saveTimer = null;

  const makeInput = (value = "", placeholder = "", tag = "input") => {
    const el = document.createElement(tag);
    if (tag === "textarea") el.rows = 2;
    el.value = value || "";
    el.placeholder = placeholder;
    el.setAttribute("aria-label", placeholder || "مقدار");
    return el;
  };
  const makeCell = (parent, value, placeholder, className = "") => {
    const td = document.createElement("td");
    td.className = "cell " + className;
    const el = makeInput(value, placeholder, placeholder.includes("محدودیت") || placeholder.includes("اقتباس") || placeholder.includes("قلاب") ? "textarea" : "input");
    td.appendChild(el);
    parent.appendChild(td);
    return el;
  };
  const makeSelectCell = (parent, value, options) => {
    const td = document.createElement("td");
    td.className = "cell";
    const select = document.createElement("select");
    select.setAttribute("aria-label", "نوع منبع");
    options.forEach(label => {
      const opt = document.createElement("option");
      opt.value = label; opt.textContent = label; select.appendChild(opt);
    });
    select.value = value || options[0];
    td.appendChild(select); parent.appendChild(td); return select;
  };
  const addDelete = (tr, collection, index) => {
    const td = document.createElement("td");
    td.className = "row-actions";
    const btn = document.createElement("button");
    btn.type = "button"; btn.textContent = "حذف";
    btn.addEventListener("click", () => {
      collection.splice(index, 1);
      renderTables(); save();
    });
    td.appendChild(btn); tr.appendChild(td);
  };
  function renderSources() {
    sourceBody.replaceChildren();
    sources.forEach((row, index) => {
      const tr = document.createElement("tr");
      row.claim = makeCell(tr, row.claim, "ادعا / یافته", "wide").value;
      row.title = makeCell(tr, row.title, "عنوان منبع").value;
      row.url = makeCell(tr, row.url, "https://...").value;
      row.date = makeCell(tr, row.date, "YYYY-MM-DD").value;
      row.type = makeSelectCell(tr, row.type, ["رسمی","پژوهش اولیه","دانشگاهی","تخصصی","خبر","جامعه / انجمن","تجربه شخصی"]).value;
      const strengthCell = document.createElement("td"); strengthCell.className = "cell";
      const strength = document.createElement("select"); strength.setAttribute("aria-label","قدرت شواهد");
      [1,2,3,4,5].forEach(n=>{const o=document.createElement("option");o.value=String(n);o.textContent=String(n);strength.appendChild(o);});
      strength.value=String(row.strength||3); strengthCell.appendChild(strength); tr.appendChild(strengthCell); row.strength=Number(strength.value);
      row.counter = makeCell(tr, row.counter, "محدودیت / شاهد مخالف", "wide").value;
      addDelete(tr, sources, index);
      tr.addEventListener("input", () => {collectTables();save();});
      tr.addEventListener("change", () => {collectTables();save();});
      sourceBody.appendChild(tr);
    });
  }
  function renderCompetitors() {
    competitorBody.replaceChildren();
    competitors.forEach((row, index) => {
      const tr = document.createElement("tr");
      row.name = makeCell(tr,row.name,"نام سازنده / برند").value;
      row.channel = makeCell(tr,row.channel,"LinkedIn / Web / YouTube").value;
      row.niche = makeCell(tr,row.niche,"نیچ و مخاطب","wide").value;
      row.hook = makeCell(tr,row.hook,"قلاب یا الگوی شروع","wide").value;
      row.format = makeCell(tr,row.format,"قالب و ساختار").value;
      row.strength = makeCell(tr,row.strength,"نقطه قوت","wide").value;
      row.gap = makeCell(tr,row.gap,"محدودیت یا خلأ","wide").value;
      row.adaptation = makeCell(tr,row.adaptation,"اقتباس مستقل","wide").value;
      addDelete(tr, competitors, index);
      tr.addEventListener("input",()=>{collectTables();save();});
      tr.addEventListener("change",()=>{collectTables();save();});
      competitorBody.appendChild(tr);
    });
  }
  function collectTables() {
    sources = $$("#sourceRows tr").map(tr => {
      const v = $$("input,textarea,select",tr).map(el=>el.value);
      return {claim:v[0]||"",title:v[1]||"",url:v[2]||"",date:v[3]||"",type:v[4]||"",strength:Number(v[5]||3),counter:v[6]||""};
    });
    competitors = $$("#competitorRows tr").map(tr => {
      const v = $$("input,textarea,select",tr).map(el=>el.value);
      return {name:v[0]||"",channel:v[1]||"",niche:v[2]||"",hook:v[3]||"",format:v[4]||"",strength:v[5]||"",gap:v[6]||"",adaptation:v[7]||""};
    });
  }
  function scoreValues() {
    return Object.fromEntries($$("[data-score]").map(el=>[el.dataset.score,Number(el.value)]));
  }
  function collectData() {
    const fields = Object.fromEntries($$("[data-field]").map(el=>[el.dataset.field,el.value]));
    collectTables();
    return {version:"0.1",updatedAt:new Date().toISOString(),fields,sources,competitors,scores:scoreValues()};
  }
  function updateScores() {
    const vals = scoreValues();
    Object.entries(vals).forEach(([key,value])=>{const out=$('[data-output="'+key+'"]');if(out)out.textContent=value+"/5";});
    const avg = Object.values(vals).reduce((a,b)=>a+b,0)/(Object.keys(vals).length||1);
    $("#qualityMeter").style.width = (avg/5*100)+"%";
    $("#qualityLabel").textContent = avg.toLocaleString("fa-IR",{maximumFractionDigits:1})+" از ۵";
  }
  function save() {
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{
      try { localStorage.setItem(STORAGE_KEY,JSON.stringify(collectData())); if(status)status.textContent="ذخیره شد · همین مرورگر"; }
      catch(e){ if(status)status.textContent="ذخیره محلی در این مرورگر در دسترس نیست؛ خروجی بگیرید."; }
    },250);
  }
  function restore() {
    try {
      const raw=localStorage.getItem(STORAGE_KEY);
      if(!raw)return;
      const data=JSON.parse(raw);
      Object.entries(data.fields||{}).forEach(([key,value])=>{const el=$('[data-field="'+key+'"]');if(el)el.value=value;});
      sources=Array.isArray(data.sources)?data.sources:[];
      competitors=Array.isArray(data.competitors)?data.competitors:[];
      Object.entries(data.scores||{}).forEach(([key,value])=>{const el=$('[data-score="'+key+'"]');if(el)el.value=value;});
    } catch(e) { if(status)status.textContent="داده ذخیره‌شده قابل خواندن نبود؛ یک خروجی پشتیبان را بررسی کنید."; }
  }
  function download(name, content, type) {
    const blob=new Blob([content],{type:type||"text/plain;charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function mdEscape(s){return String(s||"").replace(/\|/g,"\\|").replace(/\n/g," ");}
  function markdown(data) {
    const f=data.fields;
    return [
      "# بریف تحقیق محتوا",
      "",
      "## تعریف مسئله",
      "- موضوع: "+(f.topic||""),
      "- زبان / بازار: "+(f.language||""),
      "- مخاطب: "+(f.audience||""),
      "- هدف جست‌وجو: "+(f.intent||""),
      "- مسئله مخاطب: "+(f.problem||""),
      "- تصمیم مورد پشتیبانی: "+(f.decision||""),
      "- پرسش محوری: "+(f.keyword||""),
      "- قالب: "+(f.format||""),
      "- اقدام: "+(f.cta||""),
      "",
      "## منابع و شواهد",
      "| ادعا | منبع | URL | تاریخ | نوع | قدرت | محدودیت |",
      "|---|---|---|---|---|---:|---|",
      ...data.sources.map(r=>"| "+[r.claim,r.title,r.url,r.date,r.type,r.strength,r.counter].map(mdEscape).join(" | ")+" |"),
      "",
      "## الگوهای رقبا",
      "| نام | کانال | نیچ | قلاب | قالب | قوت | خلأ | اقتباس مستقل |",
      "|---|---|---|---|---|---|---|---|",
      ...data.competitors.map(r=>"| "+[r.name,r.channel,r.niche,r.hook,r.format,r.strength,r.gap,r.adaptation].map(mdEscape).join(" | ")+" |"),
      "",
      "## بریف تولید",
      "- وعده: "+(f.promise||""),
      "- زاویه مستقل: "+(f.angle||""),
      "- ساختار: "+(f.outline||""),
      "- شواهد تأییدشده: "+(f.proof||""),
      "- محدودیت‌ها: "+(f.caveat||""),
      "- معیار موفقیت: "+(f.metric||""),
      "- آزمایش بعدی: "+(f.nextTest||""),
      "",
      "## دروازه کیفیت",
      ...Object.entries(data.scores).map(([k,v])=>"- "+k+": "+v+"/5"),
      "",
      "_Generated by NAVID Content Research Kit v0.1. Validate all claims and sources before publication._"
    ].join("\n");
  }
  function csv(data) {
    const cols=["claim","title","url","date","type","strength","counter"];
    const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
    return [cols.join(","),...data.sources.map(r=>cols.map(c=>quote(r[c])).join(","))].join("\r\n");
  }
  document.addEventListener("input",e=>{if(e.target.matches("[data-field],[data-score]")){updateScores();save();}});
  document.addEventListener("change",e=>{if(e.target.matches("[data-field],[data-score]")){updateScores();save();}});
  document.addEventListener("click",e=>{
    const btn=e.target.closest("[data-action]"); if(!btn)return;
    const action=btn.dataset.action;
    if(action==="add-source"){sources.push({claim:"",title:"",url:"",date:"",type:"رسمی",strength:3,counter:""});renderSources();save();}
    if(action==="add-competitor"){competitors.push({name:"",channel:"LinkedIn",niche:"",hook:"",format:"پست متنی",strength:"",gap:"",adaptation:""});renderCompetitors();save();}
    if(action==="export-json")download("navid-content-research.json",JSON.stringify(collectData(),null,2),"application/json");
    if(action==="export-md")download("content-research-brief-fa.md",markdown(collectData()),"text/markdown;charset=utf-8");
    if(action==="export-csv")download("content-research-sources-fa.csv","\ufeff"+csv(collectData()),"text/csv;charset=utf-8");
    if(action==="print")window.print();
    if(action==="reset" && confirm("داده‌های ذخیره‌شده این کیت در همین مرورگر پاک شود؟")){
      localStorage.removeItem(STORAGE_KEY);$$("[data-field]").forEach(el=>el.value="");
      $$("[data-score]").forEach(el=>el.value=3);sources=[];competitors=[];renderTables();updateScores();save();
    }
  });
  function renderTables(){renderSources();renderCompetitors();}
  restore();renderTables();updateScores();
})();