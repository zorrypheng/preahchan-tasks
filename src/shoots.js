/* ---------- Scheduled stages (Shooting): date, time and place per task; calendar; Telegram group ----------
   A status ticked "Scheduled stage" gets a date, start/end time, place and a "bring" note on each task.
   Shown on the calendar as important with its own filter; clashes are warned about. Admins connect a
   Telegram group in Settings: the week's schedule is posted there every Sunday at 18:00. */
Object.assign(T.en,{schedStage:"📅 Scheduled stage (date and time, shown on the calendar)",schedT:"{a} schedule",schedDate:"Date",schedStart:"Start",schedEnd:"End",schedPlace:"Location",schedBring:"Bring (props, outfits, equipment)",
  schedSaved:"Schedule saved",schedClash:"⚠️ {a} also has {b} at {c}",schedHoliday:"⚠️ {a} is a public holiday ({b})",schedNoDate:"No date yet",
  tgGroupT:"Telegram group",tgGroupHelp:"Connect your team's Telegram group: every Sunday at 18:00 the bot posts next week's shooting schedule there, and changes in the coming week.",
  tgGroupOn:"Connected to {a}",tgGroupOff:"No group connected yet.",tgGroupConnect:"Connect a group",tgGroupSteps:"1. Add the bot @{a} to your group. 2. Send this message in the group within one hour:",
  tgGroupCheck:"I sent it – check",tgGroupLang:"Language of the group messages",tgGroupTest:"Send next week's schedule now",tgGroupSent:"Sent to the group",tgGroupNotSent:"Could not send. Is the bot still in the group?",
  tgGroupDisconnect:"Disconnect",tgGroupDisc:"Group disconnected",tgNoBot:"The Telegram bot is not set up on the server.",tShoot:"Tomorrow {a}: {b}"});
Object.assign(T.km,{schedStage:"📅 ដំណាក់កាលមានកាលវិភាគ (ថ្ងៃ និងម៉ោង បង្ហាញលើប្រតិទិន)",schedT:"កាលវិភាគ {a}",schedDate:"កាលបរិច្ឆេទ",schedStart:"ចាប់ផ្តើម",schedEnd:"បញ្ចប់",schedPlace:"ទីតាំង",schedBring:"យកមក (សម្ភារៈ សម្លៀកបំពាក់ ឧបករណ៍)",
  schedSaved:"បានរក្សាទុកកាលវិភាគ",schedClash:"⚠️ {a} ក៏មាន {b} នៅ {c}",schedHoliday:"⚠️ {a} ជាថ្ងៃឈប់សម្រាក ({b})",schedNoDate:"មិនទាន់មានថ្ងៃ",
  tgGroupT:"ក្រុម Telegram",tgGroupHelp:"ភ្ជាប់ក្រុម Telegram របស់ក្រុមការងារ៖ រៀងរាល់ថ្ងៃអាទិត្យ ម៉ោង 18:00 បូតនឹងផ្ញើកាលវិភាគថតសប្តាហ៍ក្រោយ និងការផ្លាស់ប្តូរក្នុងសប្តាហ៍ខាងមុខ។",
  tgGroupOn:"បានភ្ជាប់ជាមួយ {a}",tgGroupOff:"មិនទាន់ភ្ជាប់ក្រុម។",tgGroupConnect:"ភ្ជាប់ក្រុម",tgGroupSteps:"1. បន្ថែមបូត @{a} ចូលក្រុម។ 2. ផ្ញើសារនេះក្នុងក្រុម ក្នុងរយៈពេលមួយម៉ោង៖",
  tgGroupCheck:"ខ្ញុំបានផ្ញើហើយ – ពិនិត្យ",tgGroupLang:"ភាសាសារក្នុងក្រុម",tgGroupTest:"ផ្ញើកាលវិភាគសប្តាហ៍ក្រោយឥឡូវ",tgGroupSent:"បានផ្ញើទៅក្រុម",tgGroupNotSent:"ផ្ញើមិនបាន។ តើបូតនៅក្នុងក្រុមទេ?",
  tgGroupDisconnect:"ផ្តាច់",tgGroupDisc:"បានផ្តាច់ក្រុម",tgNoBot:"បូត Telegram មិនទាន់រៀបចំលើម៉ាស៊ីនមេ។",tShoot:"ស្អែក {a}៖ {b}"});

const schedStagesOf=list=>list.filter(s=>s&&s.scheduled);
const schedOfTask=k=>k&&k.sched&&typeof k.sched==="object"?k.sched:{};
/* people on a stage of a task: whoever is on it now, otherwise the plan */
const stagePeopleOf=(k,sid)=>k.stage===sid?pp([k.to,...(k.helpers||[])]):pp((k.plan||{})[sid]);
const addMin=(hm,min)=>{const [h,m]=String(hm||"00:00").split(":").map(Number),x=h*60+m+min;return String(Math.floor(x/60)%24).padStart(2,"0")+":"+String(x%60).padStart(2,"0")};
/* clashes: same person on another shoot that overlaps (2 hours when no end time), or a public holiday */
function schedClashes(taskId,sid,at,end,people){
  if(!at)return [];const day=at.slice(0,10),s1=at.slice(11,16)||"00:00",e1=end||addMin(s1,120),out=[];
  holOn(day).forEach(h=>out.push(fill(t("schedHoliday"),fmt(day),S.lang==="km"&&h.name_km?h.name_km:h.name)));
  tasks.forEach(k=>{if(k.id===taskId||k.status==="done")return;const sc=schedOfTask(k);Object.keys(sc).forEach(s2=>{const x=sc[s2];if(!x||!x.at||x.at.slice(0,10)!==day)return;
    const s=x.at.slice(11,16)||"00:00",e=x.end||addMin(s,120);if(!(s<e1&&s1<e))return;
    stagePeopleOf(k,s2).filter(u=>people.includes(u)).forEach(u=>out.push(fill(t("schedClash"),(U(u)||{name:"?"}).name,k.title,s+(x.end?"–"+x.end:""))))})});
  return [...new Set(out)]}
/* the fields for one scheduled stage; px "ns" in Add task, "ts" in the task window */
function schedFields(px,s,x,clashes){x=x||{};
  return `<div class="schedbox"><span class="lab">🎬 ${fill(t("schedT"),esc(nm(s)))}</span>
   <div class="schedrow"><label class="f">${t("schedDate")}<input type="date" id="${px}-${s.id}-date" data-sched="${px}" data-sid="${s.id}" value="${esc((x.at||"").slice(0,10))}"></label>
    <label class="f">${t("schedStart")}<input type="time" id="${px}-${s.id}-start" data-sched="${px}" data-sid="${s.id}" value="${esc((x.at||"").slice(11,16))}"></label>
    <label class="f">${t("schedEnd")}<input type="time" id="${px}-${s.id}-end" data-sched="${px}" data-sid="${s.id}" value="${esc(x.end||"")}"></label>
    <label class="f grow">${t("schedPlace")}<input type="text" id="${px}-${s.id}-place" data-sched="${px}" data-sid="${s.id}" maxlength="120" value="${esc(x.place||"")}"></label></div>
   <label class="f">${t("schedBring")}<input type="text" id="${px}-${s.id}-bring" data-sched="${px}" data-sid="${s.id}" maxlength="300" value="${esc(x.bring||"")}"></label>
   <div class="schedwarn" id="${px}-${s.id}-warn" role="status">${(clashes||[]).map(c=>`<p>${esc(c)}</p>`).join("")}</div></div>`}
function readSched(px,sid){const d=val(`${px}-${sid}-date`);if(!d)return null;
  return {at:d+"T"+(val(`${px}-${sid}-start`)||"09:00"),end:val(`${px}-${sid}-end`)||"",place:val(`${px}-${sid}-place`)||"",bring:val(`${px}-${sid}-bring`)||""}}
/* Add task: one box per scheduled stage in the plan */
function schedBlockNew(){const tid=S.dlg.ptype;if(!tid)return "";const st=schedStagesOf(planStages(tid==="__none"?"":tid));if(!st.length)return "";
  return st.map(s=>{const x=(S.dlg.sched||{})[s.id]||{},people=pp((S.dlg.plan||{})[s.id]);return schedFields("ns",s,x,schedClashes("",s.id,x.at,x.end,people))}).join("")}
function readSchedNew(){const out={};const tid=S.dlg&&S.dlg.ptype;if(!tid)return out;schedStagesOf(planStages(tid==="__none"?"":tid)).forEach(s=>{const x=readSched("ns",s.id);if(x)out[s.id]=x});return out}
/* task window: the scheduled stages still ahead */
function schedBlockTask(k){if(k.status==="done")return "";const f=taskFlowOf(k).filter(s=>!s.done),ci=f.findIndex(s=>s.id===k.stage);
  const st=schedStagesOf(f.filter((s,i)=>ci<0||i>=ci));if(!st.length)return "";const sc=schedOfTask(k);
  return st.map(s=>schedFields("ts",s,sc[s.id],schedClashes(k.id,s.id,(sc[s.id]||{}).at,(sc[s.id]||{}).end,stagePeopleOf(k,s.id)))).join("")}

/* calendar: scheduled stages as important events, each with its own filter */
function shootEvents(a,b,cl,who){const out=[];const st=schedStagesOf(sortedSt());if(!st.length)return out;
  tasks.forEach(k=>{if(k.status==="done")return;if(cl&&k.client!==cl)return;const sc=schedOfTask(k);
    st.forEach(s=>{if(S.calKinds["st_"+s.id]===0)return;const x=sc[s.id];if(!x||!x.at)return;const d=x.at.slice(0,10);if(d<a||d>b)return;
      const ppl=stagePeopleOf(k,s.id);if(who&&!ppl.includes(who))return;
      out.push({day:d,kind:"shoot",cls:"shoot",title:"🎬 "+(x.at.slice(11,16)||"")+" "+k.title,sub:[nm(s),x.place,ppl.map(id=>(U(id)||{name:"?"}).name).join(", ")].filter(Boolean).join(" · "),act:"open",id:k.id,drag:canPlan(k)?k.id:"",sched:s.id,time:x.at.slice(11,16)})})});
  return out}
const shootChips=()=>schedStagesOf(sortedSt()).map(s=>`<label class="kchip ev-shoot"><input type="checkbox" data-ck="st_${s.id}" ${S.calKinds["st_"+s.id]===0?"":"checked"}>🎬 ${esc(nm(s))}</label>`).join("");

/* Settings > Telegram group (admins) */
let tgGroup=null,tgGroupCode=null;
async function loadTgGroup(){try{tgGroup=await pb.send("/api/pc/tg/group/status",{method:"POST"})}catch(e){tgGroup={error:(e&&e.message)||t("error")}}if(S.view==="settings"&&S.setTab==="tggroup")render()}
function tgGroupTab(){if(!tgGroup){loadTgGroup();return `<p class="muted">…</p>`}
  if(tgGroup.error)return `<p class="err">${esc(tgGroup.error)}</p>`;
  if(!tgGroup.telegram)return `<p class="muted">${t("tgNoBot")}</p>`;
  return `<p class="muted">${t("tgGroupHelp")}</p>
   <section class="card">${tgGroup.connected?`<p class="okline">✅ ${fill(t("tgGroupOn"),esc(tgGroup.title||"Telegram"))}</p>
     <label class="f" style="max-width:260px">${t("tgGroupLang")}<select data-x="tglang"><option value="en" ${tgGroup.lang!=="km"?"selected":""}>English</option><option value="km" ${tgGroup.lang==="km"?"selected":""}>ភាសាខ្មែរ</option></select></label>
     <div class="acts" style="justify-content:flex-start"><button class="btn primary" data-act="tgg-test">${t("tgGroupTest")}</button><button class="btn" data-act="tgg-off">${t("tgGroupDisconnect")}</button></div>`
    :`<p>${t("tgGroupOff")}</p>`}
    ${tgGroupCode?`<p>${fill(t("tgGroupSteps"),esc(tgGroupCode.bot||"your bot"))}</p><p class="code num">/group ${esc(tgGroupCode.code)}</p><button class="btn" data-act="tgg-check" style="align-self:flex-start">${t("tgGroupCheck")}</button>`
     :`<button class="btn ${tgGroup.connected?"":"primary"}" data-act="tgg-code" style="align-self:flex-start">${t("tgGroupConnect")}</button>`}</section>`}

let schedTimer=null;
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["tgg-code","tgg-check","tgg-test","tgg-off"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  try{if(a==="tgg-code"){tgGroupCode=await pb.send("/api/pc/tg/group/code",{method:"POST",body:{lang:S.lang==="km"?"km":"en"}});render();return}
    if(a==="tgg-check"){tgGroup=null;await loadTgGroup();if(tgGroup&&tgGroup.connected)tgGroupCode=null;render();return}
    if(a==="tgg-test"){b.disabled=true;const r=await pb.send("/api/pc/tg/group/test",{method:"POST"});toast(r&&r.sent?t("tgGroupSent"):t("tgGroupNotSent"));b.disabled=false;return}
    if(a==="tgg-off"){await pb.send("/api/pc/tg/group/off",{method:"POST"});tgGroup=null;tgGroupCode=null;await loadTgGroup();toast(t("tgGroupDisc"));return}}catch(x){fail(x);b.disabled=false}
},true);
document.addEventListener("change",async e=>{const el=e.target;if(!el.dataset)return;
  if(el.dataset.x==="tglang"){e.stopImmediatePropagation();try{await pb.send("/api/pc/tg/group/lang",{method:"POST",body:{lang:el.value}});tgGroup.lang=el.value;toast(t("savedT"))}catch(x){fail(x)}return}
},true);
/* typing in a schedule box: Add task keeps it in the form; the task window saves it (a short pause after typing) */
function onSched(e){const el=e.target;if(!el.dataset||!el.dataset.sched||!S.dlg)return;const px=el.dataset.sched,sid=el.dataset.sid;
  if(px==="ns"){S.dlg.sched=S.dlg.sched||{};S.dlg.sched[sid]=readSched("ns",sid)||{};return}
  if(px==="ts"&&S.dlg.id){e.stopImmediatePropagation();const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return;clearTimeout(schedTimer);
    schedTimer=setTimeout(()=>{const sc=Object.assign({},schedOfTask(k)),x=readSched("ts",sid);if(x)sc[sid]=x;else delete sc[sid];
      const w=document.getElementById(`ts-${sid}-warn`);if(w)w.innerHTML=schedClashes(k.id,sid,x&&x.at,x&&x.end,stagePeopleOf(k,sid)).map(c=>`<p>${esc(c)}</p>`).join("");
      run(()=>pb.collection("tasks").update(k.id,{sched:sc}),t("schedSaved"))},e.type==="change"?50:900)}}
document.addEventListener("input",onSched,true);document.addEventListener("change",onSched,true);
