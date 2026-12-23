/* ---------- Automations (admins, managers, assistant managers) and Backup (admins) ----------
   Automations: "when <stage> is finished / a task is created / a task is done → create a task or notify people".
   The server runs them (pb_hooks/lib/auto.js); a rule runs once per task.
   Backup: a spreadsheet (Excel) of the data in the app, a weekly reminder, and PocketBase's own weekly full backup. */
Object.assign(T.en,{n_auto:"Automations",autoT:"Automations",autoHelp:"Let the app do the routine steps: when something happens to a task, it creates the next task or tells people.",autoAdd:"+ New automation",autoNone:"No automations yet.",
  autoEditT:"Automation",autoName:"Name (for you)",autoWhen:"When",w_stage:"a stage is finished",w_created:"a task is created",w_done:"a task is done",autoStage:"Stage",autoOnlyType:"Only for task type",autoOnlyClient:"Only for client",autoAny:"Any",
  autoThen:"Then",d_task:"create a task",d_notify:"notify people",autoTitle:"Title of the new task",autoTitleH:"{title} = the task's title, {client} = its client. Example: Caption: {title}",
  autoWho:"Give it to",who_user:"this person",who_creator:"the task's creator",who_finisher:"the person who finished the stage",who_assignee:"the person now on the task",autoUser:"Person",
  autoNewType:"Task type of the new task",autoNone2:"None",autoDue:"Due after (days)",autoEst:"Estimate (hours)",autoPrio:"Priority",autoNote:"Description of the new task (optional)",autoNotify:"Also notify",autoNotifyN:"Notify",
  autoMsg:"Message",autoMsgH:"{title} and {client} work here too.",autoActive:"On",autoSaved:"Automation saved",autoDel:"Delete automation",autoDelQ:"Delete this automation?",autoRuns:"Ran {a} times · last {b}",autoRun1:"Ran once · {b}",autoNever:"Not run yet",
  autoSentence:"When {a} → {b}",autoSentStage:"{a} is finished",autoMk:"create “{a}” for {b}{c}",autoDueIn:", due in {a} days",autoNotifyS:"notify {a}",autoOff:"Off",autoNeedStage:"Pick the stage.",autoNeedUser:"Pick the person.",autoNeedNotify:"Pick who to notify.",
  n_backup:"Backup",bkT:"Backup",bkHelp:"Download all the app's data as a spreadsheet (Excel): tasks, hours, clients, projects, reports, costs, equipment and more. Keep it somewhere safe, for example Google Drive.",
  bkGo:"⬇ Download spreadsheet",bkMaking:"Making the spreadsheet… ({a})",bkDone:"Backup downloaded",bkLast:"Last downloaded {a} by {b}",bkNever:"Not downloaded yet.",bkRemind:"Every Monday at 09:00 admins get a reminder when the last download is more than 6 days old.",
  bkAuto:"Full backup on the server: every Sunday 03:00 the server also saves a complete backup (database and files) and keeps the last 6. To download one, open the PocketBase dashboard ({a}) → Settings → Backups.",bkAutoOff:"The server's automatic full backup is not switched on. Switch it on in the PocketBase dashboard ({a}) → Settings → Backups.",
  bkSheets:"Sheets in the file",tAuto:"⚙️ {a}: {b}",tBackupDue:"💾 Time for the weekly backup"});
Object.assign(T.km,{n_auto:"ស្វ័យប្រវត្តិ",autoT:"ស្វ័យប្រវត្តិ",autoHelp:"ឱ្យកម្មវិធីធ្វើជំហានធម្មតា៖ ពេលមានអ្វីកើតឡើងលើភារកិច្ច វានឹងបង្កើតភារកិច្ចបន្ទាប់ ឬប្រាប់មនុស្ស។",autoAdd:"+ ស្វ័យប្រវត្តិថ្មី",autoNone:"មិនទាន់មានស្វ័យប្រវត្តិ។",
  autoEditT:"ស្វ័យប្រវត្តិ",autoName:"ឈ្មោះ (សម្រាប់អ្នក)",autoWhen:"ពេល",w_stage:"ដំណាក់កាលមួយបានបញ្ចប់",w_created:"ភារកិច្ចត្រូវបានបង្កើត",w_done:"ភារកិច្ចបានបញ្ចប់",autoStage:"ដំណាក់កាល",autoOnlyType:"តែប្រភេទភារកិច្ច",autoOnlyClient:"តែអតិថិជន",autoAny:"ណាមួយ",
  autoThen:"បន្ទាប់មក",d_task:"បង្កើតភារកិច្ច",d_notify:"ជូនដំណឹងមនុស្ស",autoTitle:"ចំណងជើងភារកិច្ចថ្មី",autoTitleH:"{title} = ចំណងជើងភារកិច្ច, {client} = អតិថិជន។ ឧទាហរណ៍៖ Caption: {title}",
  autoWho:"ប្រគល់ឱ្យ",who_user:"មនុស្សនេះ",who_creator:"អ្នកបង្កើតភារកិច្ច",who_finisher:"អ្នកដែលបានបញ្ចប់ដំណាក់កាល",who_assignee:"អ្នកដែលកំពុងធ្វើភារកិច្ច",autoUser:"មនុស្ស",
  autoNewType:"ប្រភេទភារកិច្ចថ្មី",autoNone2:"គ្មាន",autoDue:"កំណត់ក្រោយ (ថ្ងៃ)",autoEst:"ប៉ាន់ស្មាន (ម៉ោង)",autoPrio:"អាទិភាព",autoNote:"ការពិពណ៌នាភារកិច្ចថ្មី (ស្រេចចិត្ត)",autoNotify:"ជូនដំណឹងផងដែរ",autoNotifyN:"ជូនដំណឹង",
  autoMsg:"សារ",autoMsgH:"{title} និង {client} ក៏ប្រើបាននៅទីនេះ។",autoActive:"បើក",autoSaved:"បានរក្សាទុកស្វ័យប្រវត្តិ",autoDel:"លុបស្វ័យប្រវត្តិ",autoDelQ:"លុបស្វ័យប្រវត្តិនេះ?",autoRuns:"បានដំណើរការ {a} ដង · ចុងក្រោយ {b}",autoRun1:"បានដំណើរការម្តង · {b}",autoNever:"មិនទាន់ដំណើរការ",
  autoSentence:"ពេល {a} → {b}",autoSentStage:"{a} បានបញ្ចប់",autoMk:"បង្កើត “{a}” ឱ្យ {b}{c}",autoDueIn:", កំណត់ក្នុង {a} ថ្ងៃ",autoNotifyS:"ជូនដំណឹង {a}",autoOff:"បិទ",autoNeedStage:"សូមជ្រើសដំណាក់កាល។",autoNeedUser:"សូមជ្រើសមនុស្ស។",autoNeedNotify:"សូមជ្រើសអ្នកទទួលដំណឹង។",
  n_backup:"បម្រុងទុក",bkT:"បម្រុងទុក",bkHelp:"ទាញយកទិន្នន័យទាំងអស់ជាសៀវភៅបញ្ជី (Excel)៖ ភារកិច្ច ម៉ោង អតិថិជន គម្រោង របាយការណ៍ ចំណាយ ឧបករណ៍ និងផ្សេងៗ។ រក្សាទុកនៅកន្លែងសុវត្ថិភាព ឧ. Google Drive។",
  bkGo:"⬇ ទាញយកសៀវភៅបញ្ជី",bkMaking:"កំពុងបង្កើតសៀវភៅបញ្ជី… ({a})",bkDone:"បានទាញយកការបម្រុងទុក",bkLast:"ទាញយកចុងក្រោយ {a} ដោយ {b}",bkNever:"មិនទាន់ទាញយក។",bkRemind:"រៀងរាល់ថ្ងៃច័ន្ទ ម៉ោង 09:00 អ្នកគ្រប់គ្រងប្រព័ន្ធនឹងទទួលការរំលឹក បើការទាញយកចុងក្រោយលើស 6 ថ្ងៃ។",
  bkAuto:"ការបម្រុងទុកពេញលេញលើម៉ាស៊ីនមេ៖ រៀងរាល់ថ្ងៃអាទិត្យ ម៉ោង 03:00 ម៉ាស៊ីនមេរក្សាទុកការបម្រុងទុកពេញលេញ (មូលដ្ឋានទិន្នន័យ និងឯកសារ) ហើយរក្សា 6 ចុងក្រោយ។ ដើម្បីទាញយក សូមបើក PocketBase dashboard ({a}) → Settings → Backups។",bkAutoOff:"ការបម្រុងទុកពេញលេញស្វ័យប្រវត្តិមិនទាន់បើក។ បើកវានៅ PocketBase dashboard ({a}) → Settings → Backups។",
  bkSheets:"សន្លឹកក្នុងឯកសារ",tAuto:"⚙️ {a}៖ {b}",tBackupDue:"💾 ដល់ពេលបម្រុងទុកប្រចាំសប្តាហ៍"});

/* ---------- Automations ---------- */
let autos=null;
async function loadAutos(){try{autos=(await pb.collection("automations").getFullList({sort:"created"})).map(r=>({id:r.id,name:r.name||"",active:!!r.active,when:r.when||"stage",stage:r.stage||"",ttype:r.ttype||"",client:r.client||"",do:r.do||"task",title:r.title||"",
  who:r.who||"user",user:r.user||"",newType:r.new_type||"",dueDays:r.due_days||0,est:r.est||0,prio:r.prio||"normal",note:r.note||"",notify:r.notify||[],runs:r.runs||0,lastAt:r.last_at||""}))}catch(e){autos=[]}render()}
function autoSentence(x){const when=x.when==="stage"?fill(t("autoSentStage"),esc(nm(ST(x.stage))||"?")):t("w_"+x.when);
  const filt=[x.ttype&&TT(x.ttype)?esc(nm(TT(x.ttype))):"",x.client?esc(C(x.client)):""].filter(Boolean).join(" · ");
  const who=x.who==="user"?esc((U(x.user)||{name:"?"}).name):t("who_"+x.who);
  const then=x.do==="task"?fill(t("autoMk"),esc(x.title||"{title}"),who,x.dueDays?fill(t("autoDueIn"),x.dueDays):""):fill(t("autoNotifyS"),[...x.notify.map(id=>esc((U(id)||{name:"?"}).name)),x.who&&x.who!=="user"?t("who_"+x.who):""].filter(Boolean).join(", "));
  return fill(t("autoSentence"),when+(filt?` (${filt})`:""),then)}
function vAuto(){if(!isTaskMgr(me()))return `<p class="muted">—</p>`;if(!autos){loadAutos();return `<div class="head"><h1>${t("autoT")}</h1></div><p class="muted">…</p>`}
  return `<div class="head"><h1>${t("autoT")}</h1><button class="btn primary" data-act="au-edit" data-id="">${t("autoAdd")}</button></div><p class="muted">${t("autoHelp")}</p>
   <div class="rows">${autos.length?autos.map(x=>`<div class="rrow"><span style="min-width:0"><b>${esc(x.name||"⚙️")}</b>${x.active?"":` <span class="chip todo">${t("autoOff")}</span>`}<br><span class="cap">${autoSentence(x)}</span><br>
     <span class="cap muted">${x.runs?fill(t(x.runs===1?"autoRun1":"autoRuns"),x.runs,esc(fmtAt(x.lastAt))):t("autoNever")}</span></span>
     <span class="row-acts"><label class="c"><input type="checkbox" data-autoon="${x.id}" ${x.active?"checked":""}>${t("autoActive")}</label><button class="btn small" data-act="au-edit" data-id="${x.id}">${t("editT")}</button></span></div>`).join(""):`<p class="muted">${t("autoNone")}</p>`}</div>`}
function dAuto(){const x=S.dlg.id?autos.find(a=>a.id===S.dlg.id):null;
  const d=S.dlg.draft||(S.dlg.draft=Object.assign({name:"",active:true,when:"stage",stage:"",ttype:"",client:"",do:"task",title:"",who:"user",user:"",newType:"",dueDays:1,est:1,prio:"normal",note:"",notify:[]},x||{}));
  const o=(v,cur,l)=>`<option value="${v}" ${v===cur?"selected":""}>${l}</option>`;
  const ppl=people().filter(u=>u.active!==false);
  return `<h2>${t("autoEditT")}</h2><form data-form="auto" class="stack" novalidate>
   <label class="f">${t("autoName")}<input type="text" id="au-name" maxlength="100" value="${esc(d.name)}"></label>
   <div class="two"><label class="f">${t("autoWhen")}<select id="au-when" data-au="when">${["stage","created","done"].map(v=>o(v,d.when,t("w_"+v))).join("")}</select></label>
    ${d.when==="stage"?`<label class="f">${t("autoStage")}<select id="au-stage"><option value="">—</option>${sortedSt().filter(s=>!s.done).map(s=>o(s.id,d.stage,esc(nm(s)))).join("")}</select></label>`:"<span></span>"}</div>
   <div class="two"><label class="f">${t("autoOnlyType")}<select id="au-ttype">${o("",d.ttype,t("autoAny"))}${ttypes.map(z=>o(z.id,d.ttype,esc(nm(z)))).join("")}</select></label>
    <label class="f">${t("autoOnlyClient")}<select id="au-client">${o("",d.client,t("autoAny"))}${clients.filter(c=>c.status!=="archived").map(c=>o(c.id,d.client,esc(c.name))).join("")}</select></label></div>
   <label class="f">${t("autoThen")}<select id="au-do" data-au="do">${o("task",d.do,t("d_task"))}${o("notify",d.do,t("d_notify"))}</select></label>
   <label class="f">${d.do==="task"?t("autoTitle"):t("autoMsg")}<input type="text" id="au-title" maxlength="200" value="${esc(d.title)}" placeholder="${d.do==="task"?"Caption: {title}":"{title}"}"><span class="note-hint">${d.do==="task"?t("autoTitleH"):t("autoMsgH")}</span></label>
   <div class="two"><label class="f">${d.do==="task"?t("autoWho"):t("autoNotifyN")}<select id="au-who" data-au="who">${(d.do==="task"?["user","creator","finisher","assignee"]:["user","creator","finisher","assignee"]).map(v=>o(v,d.who,t("who_"+v))).join("")}</select></label>
    ${d.who==="user"?`<label class="f">${t("autoUser")}<select id="au-user"><option value="">—</option>${ppl.map(u=>o(u.id,d.user,esc(u.name))).join("")}</select></label>`:"<span></span>"}</div>
   ${d.do==="task"?`<div class="two"><label class="f">${t("autoNewType")}<select id="au-ntype">${o("",d.newType,t("autoNone2"))}${ttypes.map(z=>o(z.id,d.newType,esc(nm(z)))).join("")}</select></label>
     <label class="f">${t("autoPrio")}<select id="au-prio">${["low","normal","high"].map(v=>o(v,d.prio,t(v))).join("")}</select></label></div>
    <div class="two"><label class="f">${t("autoDue")}<input type="number" id="au-due" min="0" max="365" value="${d.dueDays}"></label><label class="f">${t("autoEst")}<input type="number" id="au-est" min="0" max="99" step="0.25" value="${d.est}"></label></div>
    <label class="f">${t("autoNote")}<textarea id="au-note" rows="2" maxlength="1000">${esc(d.note)}</textarea></label>`:""}
   <div class="f"><span class="lab">${t("autoNotify")}</span><div class="shgear">${ppl.map(u=>`<label class="c"><input type="checkbox" data-aun="${u.id}" ${d.notify.includes(u.id)?"checked":""}>${esc(u.name)}</label>`).join("")}</div></div>
   <label class="c"><input type="checkbox" id="au-active" ${d.active?"checked":""}>${t("autoActive")}</label>
   <p class="err" id="au-err" role="alert" hidden></p>
   <div class="acts">${x?`<button type="button" class="btn danger" data-act="au-del">${t("autoDel")}</button>`:""}<button type="button" class="btn" data-act="close">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`}
function readAuto(){const d=S.dlg.draft,g=id=>document.getElementById(id);
  const v=id=>g(id)?g(id).value:undefined;
  ["name","when","stage","ttype","client","do","title","who","user","note","prio"].forEach(k=>{const x=v("au-"+k);if(x!==undefined)d[k]=x});
  if(g("au-ntype"))d.newType=g("au-ntype").value;if(g("au-due"))d.dueDays=parseInt(g("au-due").value)||0;if(g("au-est"))d.est=parseFloat(g("au-est").value)||0;
  d.notify=[...document.querySelectorAll(".dlg [data-aun]:checked")].map(c=>c.dataset.aun);if(g("au-active"))d.active=g("au-active").checked;return d}
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset)return;
  if(el.dataset.au&&S.dlg&&S.dlg.type==="auto"){e.stopImmediatePropagation();readAuto();render();return}
  if(el.dataset.autoon){e.stopImmediatePropagation();const x=autos.find(a=>a.id===el.dataset.autoon);
    pb.collection("automations").update(x.id,{active:el.checked}).then(()=>{x.active=el.checked;render()},fail);return}},true);
document.addEventListener("submit",async e=>{if(!e.target.dataset||e.target.dataset.form!=="auto")return;e.preventDefault();e.stopImmediatePropagation();
  const d=readAuto(),er=m=>{const el=document.getElementById("au-err");el.textContent=m;el.hidden=false};
  if(d.when==="stage"&&!d.stage){er(t("autoNeedStage"));return}
  if(d.who==="user"&&!d.user&&(d.do==="task"||!d.notify.length)){er(t("autoNeedUser"));return}
  const body={name:d.name.trim(),active:d.active,when:d.when,stage:d.when==="stage"?d.stage:"",ttype:d.ttype,client:d.client,do:d.do,title:d.title.trim(),who:d.who,user:d.who==="user"?d.user:"",
    new_type:d.do==="task"?d.newType:"",due_days:d.dueDays,est:d.est,prio:d.prio||"normal",note:d.do==="task"?d.note:"",notify:d.notify};
  try{if(S.dlg.id)await pb.collection("automations").update(S.dlg.id,body);else await pb.collection("automations").create(Object.assign({by:S.me,runs:0},body));
    S.dlg=null;await loadAutos();toast(t("autoSaved"))}catch(x){er((x&&x.response&&x.response.message)||t("error"))}},true);
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="au-edit"){e.preventDefault();e.stopImmediatePropagation();S.dlg={type:"auto",id:b.dataset.id||""};render();return}
  if(a==="au-del"){e.preventDefault();e.stopImmediatePropagation();if(!confirm(t("autoDelQ")))return;try{await pb.collection("automations").delete(S.dlg.id);S.dlg=null;await loadAutos()}catch(x){fail(x)}return}
  if(a==="bk-go"){e.preventDefault();e.stopImmediatePropagation();backupXlsx(b);return}
  const n=e.target.closest('[data-act="nav"]');if(n&&n.dataset.v==="auto")autos=null;if(n&&n.dataset.v==="backup")bkStat=null},true);

/* ---------- Backup (admins) ---------- */
let bkStat=null,bkBusy=false;
const BK_SHEETS=[["Tasks","tasks"],["Work logs","work_logs"],["Clients","clients"],["Projects","projects"],["People","users"],["Weekly reports","reports"],["Costs","task_costs"],["Meetings","meetings"],
  ["Equipment categories","gear_cats"],["Equipment","equipment"],["Equipment history","gear_log"],["Shots","shots"],["Captions and scripts","copies"],["Automations","automations"],["Holidays","holidays"],["Stages","statuses"],["Task types","task_types"]];
const BK_DROP=new Set(["collectionId","collectionName","expand","email","emailVisibility","verified","tokenKey","tg_chat","tg_code","share_token","password","category"]);
function vBackup(){if(me().role!=="admin")return `<p class="muted">—</p>`;
  if(!bkStat){bkStat={};pb.send("/api/pc/backup/status",{method:"GET"}).then(r=>{bkStat=r||{};render()},()=>{bkStat={err:1};render()})}
  const l=bkStat.last,dash=location.origin+"/_/";
  return `<div class="head"><h1>${t("bkT")}</h1></div><p class="muted">${t("bkHelp")}</p>
   <section class="card"><p class="${l&&l.at?"okline":""}">${l&&l.at?fill(t("bkLast"),esc(fmtAt(l.at)),esc((U(l.by)||{name:"?"}).name)):t("bkNever")}</p>
    <button class="btn primary" data-act="bk-go" style="align-self:flex-start">${t("bkGo")}</button><p class="cap muted">${t("bkRemind")}</p>
    <p class="cap muted">${t("bkSheets")}: ${BK_SHEETS.map(x=>x[0]).join(", ")}</p></section>
   <section class="card"><p class="cap">${fill(bkStat.auto?t("bkAuto"):t("bkAutoOff"),`<a href="${esc(dash)}" target="_blank" rel="noopener">${esc(dash)}</a>`)}</p></section>`}
/* one sheet per table; ids become names, descriptions lose their HTML, lists and details become text */
async function backupXlsx(btn){if(bkBusy)return;bkBusy=true;btn.disabled=true;
  try{await loadScript("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js");
    const data={};
    for(let i=0;i<BK_SHEETS.length;i++){const [name,col]=BK_SHEETS[i];btn.textContent=fill(t("bkMaking"),i+1+"/"+BK_SHEETS.length);
      try{data[col]=await pb.collection(col).getFullList({batch:500})}catch(e){data[col]=null}}
    const names={};const add=(col,f)=>(data[col]||[]).forEach(r=>{names[r.id]=r[f]||r.username||r.id});
    add("users","name");add("clients","name");add("statuses","name");add("task_types","name");add("projects","name");add("tasks","title");add("equipment","name");add("gear_cats","name");
    const idRe=/^[a-z0-9]{15}$/;
    const cell=(k,v)=>{if(v==null)return "";if(typeof v==="boolean")return v?"yes":"";if(typeof v==="number")return v;
      if(Array.isArray(v)&&v.every(x=>typeof x==="string"))return v.map(x=>names[x]||x).join(", ");
      if(typeof v==="object"){let s=JSON.stringify(v).replace(/"([a-z0-9]{15})"/g,(m,id)=>names[id]?JSON.stringify(names[id]):m);return s.length>32000?s.slice(0,32000)+"…":s}
      v=String(v);if(k!=="id"&&idRe.test(v)&&names[v])return names[v];
      if(/<\/?(p|div|br|b|i|ul|li|h3|a)\b/i.test(v))v=v.replace(/<br\s*\/?>|<\/(p|div|li|h3|h4)>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").trim();
      return v.length>32000?v.slice(0,32000)+"…":v};
    const wb=window.XLSX.utils.book_new();
    BK_SHEETS.forEach(([name,col])=>{const rows=data[col];if(!rows)return;
      const keys=[...new Set(rows.flatMap(r=>Object.keys(r)))].filter(k=>!BK_DROP.has(k));
      const ws=window.XLSX.utils.aoa_to_sheet([keys,...rows.map(r=>keys.map(k=>cell(k,r[k])))]);
      ws["!cols"]=keys.map(k=>({wch:["title","name","body","desc","action","note","comment"].includes(k)?40:16}));
      window.XLSX.utils.book_append_sheet(wb,ws,name)});
    window.XLSX.writeFile(wb,`Preahchan backup ${TODAY}.xlsx`);
    try{bkStat=Object.assign(bkStat||{},{last:await pb.send("/api/pc/backup/done",{method:"POST"})})}catch(e){}
    toast(t("bkDone"))}
  catch(e){toast(t("error"))}
  finally{bkBusy=false;btn.disabled=false;render()}}

/* menu: Automations for admins, managers and assistant managers; Backup for admins */
NI.auto='<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>';
NI.backup='<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>';
for(const r of ["admin","manager","assistant"]){const n=NAV[r];if(n&&!n.includes("auto"))n.push("auto")}
if(NAV.admin&&!NAV.admin.includes("backup"))NAV.admin.push("backup");
