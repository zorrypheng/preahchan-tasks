/* ---------- Save today's work ----------
   A stage that takes more than one day: each person saves the hours of each day while the task stays where it is.
   The hours count on that day; KPI still counts once, when the stage is finished. The percent is only for seeing progress. */
Object.assign(T.en,{dlBtn:"Save today's work",dlT:"Save work: {a}",dlHelp:"The task stays on this stage. Press Finish when it's done.",dlHours:"Hours worked",dlDay:"Day",
  dlPct:"How far along? (optional)",dlTag:"in progress",dlSaved:"Saved {a}",dlSavedSo:"Already saved: {a}. Add only the hours since then (0 if none).",dlLast:"Hours not saved yet",
  dlCard:"Save today's work",dlCardH:"Fill the tasks you worked on today.",dlNone:"Enter hours for at least one task.",dlSavedN:"Saved today's work for {a} tasks",dlProg:"Progress {a}%"});
Object.assign(T.km,{dlBtn:"រក្សាទុកការងារថ្ងៃនេះ",dlT:"រក្សាទុកការងារ៖ {a}",dlHelp:"ភារកិច្ចនៅដំណាក់កាលនេះដដែល។ ចុច បញ្ចប់ ពេលធ្វើរួច។",dlHours:"ម៉ោងបានធ្វើ",dlDay:"ថ្ងៃ",
  dlPct:"ធ្វើបានប៉ុន្មានហើយ? (ស្រេចចិត្ត)",dlTag:"កំពុងធ្វើ",dlSaved:"បានរក្សាទុក {a}",dlSavedSo:"បានរក្សាទុករួចហើយ៖ {a}។ បញ្ចូលតែម៉ោងបន្ទាប់ពីនោះ (0 បើគ្មាន)។",dlLast:"ម៉ោងមិនទាន់រក្សាទុក",
  dlCard:"រក្សាទុកការងារថ្ងៃនេះ",dlCardH:"បំពេញភារកិច្ចដែលអ្នកបានធ្វើថ្ងៃនេះ។",dlNone:"សូមបញ្ចូលម៉ោងយ៉ាងហោចណាស់មួយភារកិច្ច។",dlSavedN:"បានរក្សាទុកការងារថ្ងៃនេះ {a} ភារកិច្ច",dlProg:"វឌ្ឍនភាព {a}%"});
BLOCKING.push("daylog");
S.dlPick={};

/* daily saves of the task's stage that no Finish has closed yet */
function dlOpen(k){
  const l=wlogs.filter(x=>x.task===k.id&&x.stage===k.stage),since=l.filter(x=>!x.part).reduce((a,x)=>x.created>a?x.created:a,"");
  return l.filter(x=>x.part&&x.created>since);
}
function dlSaved(k){const o={};dlOpen(k).forEach(l=>{o[l.user]=(o[l.user]||0)+l.hours});return o}
function dlSavedNote(k){const o=dlSaved(k),ids=Object.keys(o);if(!ids.length)return "";
  const txt=ids.length===1&&ids[0]===S.me?fmtH(o[S.me]):ids.map(id=>(U(id)||{name:"?"}).name+" "+fmtH(o[id])).join(", ");
  return `<p class="note-hint">${fill(t("dlSavedSo"),esc(txt))}</p>`}
const dlPctOf=k=>{const l=dlOpen(k).filter(x=>x.pct).sort((a,b)=>(a.day+a.created).localeCompare(b.day+b.created));return l.length?l[l.length-1].pct:0};
const dlMine=(k,day)=>dlOpen(k).find(l=>l.user===S.me&&l.day===day)||null;
const canDayLog=k=>!!k&&k.status!=="done"&&isOn(k,S.me)&&!!ST(k.stage)&&!!nextStageOf(k)&&hoursMode(ST(k.stage),k.type)!=="none";
const dlPctBtns=(id,cur)=>`<div class="tabs" role="group" aria-label="${t("dlPct")}">${[25,50,75].map(p=>`<button type="button" data-act="dl-pct" data-id="${id}" data-v="${p}" aria-pressed="${cur===p}">${p}%</button>`).join("")}</div>`;
const dlPicked=(k,l)=>S.dlPick[k.id]!==undefined?S.dlPick[k.id]:(l?l.pct:0);

/* in the task window, under the Finish button */
{const _sb=stageBlock;stageBlock=function(k){let h=_sb.apply(this,arguments);const p=dlPctOf(k);
  if(p&&k.status!=="done")h=h.replace('<ol class="timeline">',`<div class="dlprog"><span class="cap muted">${fill(t("dlProg"),p)}</span><span class="bar"><i style="width:${p}%"></i></span></div><ol class="timeline">`);
  if(canDayLog(k))h=h.replace("</section>",`<button type="button" class="btn dlbtn" data-act="dl-open" data-id="${k.id}">💾 ${t("dlBtn")}</button></section>`);
  return h}}

function dDayLog(){
  const k=tasks.find(x=>x.id===S.dlg.id);if(!k||!canDayLog(k))return `<button class="btn" data-act="close">${t("close")}</button>`;
  const day=S.dlg.day||TODAY,l=dlMine(k,day),tm=k.timer&&k.timer.s===k.stage&&k.timer.u===S.me&&k.timer.at?k.timer:null;
  const def=l?l.hours:(tm&&day===TODAY&&Date.now()-tm.at<16*3600000?Math.max(0.25,Math.round((Date.now()-tm.at)/900000)/4):"");
  return `<h2>${fill(t("dlT"),esc(nm(ST(k.stage))))}</h2><p><b>${esc(k.title)}</b><br><span class="cap muted">${t("dlHelp")}</span></p>
   <form data-form="daylog" class="stack" novalidate>
   <label class="f">${t("dlDay")}<input type="date" id="dl-day" min="${minWorkDay()}" max="${TODAY}" value="${day}"></label>
   <label class="f">${t("dlHours")}<input type="number" id="dl-h" min="0" max="24" step="0.25" inputmode="decimal" value="${def}"></label>
   <div class="tabs">${[0.5,1,2,3,4].map(h=>`<button type="button" data-act="dl-h" data-h="${h}">${fh(h)}</button>`).join("")}</div>
   <div class="f"><span class="lab">${t("dlPct")}</span>${dlPctBtns(k.id,dlPicked(k,l))}</div>
   <label class="f">${t("noteQ")}<input type="text" id="dl-note" maxlength="300" autocomplete="off" value="${esc(l?l.note:"")}"></label>
   <p class="err" id="dl-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="dl-cancel">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`;
}

/* My day: every task with hours to save, one button */
{const _md=vMyDay;vMyDay=function(){const h=_md.apply(this,arguments);
  const list=tasks.filter(canDayLog).sort((a,b)=>(a.due||"9").localeCompare(b.due||"9"));if(!list.length)return h;
  const card=`<section class="card dlcard"><h2>💾 ${t("dlCard")}</h2><p class="cap muted">${t("dlCardH")}</p>
   <form data-form="daylogs" class="stack" novalidate>${list.map(k=>{const l=dlMine(k,TODAY);
     return `<div class="dlrow" data-dl="${k.id}"><div class="dlname"><button type="button" class="linkbtn" data-act="open" data-id="${k.id}">${esc(k.title)}</button><span class="cap muted">${esc(nm(ST(k.stage)))}${l?" · ✓ "+fill(t("dlSaved"),fmtH(l.hours)):""}</span></div>
      <input type="number" id="dlh-${k.id}" min="0" max="24" step="0.25" inputmode="decimal" value="${l?l.hours:""}" placeholder="h" aria-label="${t("dlHours")}: ${esc(k.title)}">
      ${dlPctBtns(k.id,dlPicked(k,l))}
      <input type="text" id="dln-${k.id}" maxlength="300" autocomplete="off" value="${esc(l?l.note:"")}" placeholder="${t("noteQ")}" aria-label="${t("noteQ")}: ${esc(k.title)}"></div>`}).join("")}
    <p class="err" id="dls-err" role="alert" hidden></p><button class="btn primary" style="align-self:flex-start">${t("saveT")}</button></form></section>`;
  return h.replace('<div class="mdgrid">',card+'<div class="mdgrid">')}}

const dlSend=body=>pb.send("/api/pc/daylog",{method:"POST",body});
const dlErr=(id,m)=>{const el=document.getElementById(id);if(el){el.textContent=m;el.hidden=!m}};
const dlMsg=e=>(e&&e.response&&e.response.message)||(e&&e.message)||t("error");
async function dlSaveOne(){
  const id=S.dlg.id,k=tasks.find(x=>x.id===id),h=parseFloat(val("dl-h")),day=val("dl-day")||TODAY;
  if(!(h>0&&h<=24)){dlErr("dl-err",t("hoursNeed"));return}
  if(day>TODAY||day<minWorkDay()){dlErr("dl-err",fill(t("finDayBad"),isTaskMgr(me())?60:7));return}
  const btn=document.querySelector('[data-form="daylog"] .primary');if(btn)btn.disabled=true;
  try{await dlSend({task:id,hours:h,day,pct:dlPicked(k,dlMine(k,day)),note:val("dl-note")});
    delete S.dlPick[id];S.dlg=S.dlg.back?{type:"task",id}:null;await loadAll();render();toast(fill(t("dlSaved"),fmtH(h)))}
  catch(e){if(btn)btn.disabled=false;dlErr("dl-err",dlMsg(e))}
}
async function dlSaveAll(){
  const rows=[];
  for(const el of document.querySelectorAll("[data-dl]")){const id=el.dataset.dl,k=tasks.find(x=>x.id===id),raw=val("dlh-"+id);if(!k||raw==="")continue;
    const h=parseFloat(raw),l=dlMine(k,TODAY),pct=dlPicked(k,l),note=val("dln-"+id);
    if(!(h>0&&h<=24)){dlErr("dls-err",k.title+": "+t("hoursNeed"));return}
    if(!l||l.hours!==h||l.pct!==pct||l.note!==note)rows.push({task:id,hours:h,pct,note,day:TODAY})}
  if(!rows.length){dlErr("dls-err",t("dlNone"));return}
  const btn=document.querySelector('[data-form="daylogs"] .primary');if(btn)btn.disabled=true;dlErr("dls-err","");
  let n=0,bad="";
  for(const r of rows){try{await dlSend(r);delete S.dlPick[r.task];n++}catch(e){bad=dlMsg(e)}}
  document.activeElement&&document.activeElement.blur();
  await loadAll();render();toast(bad||fill(t("dlSavedN"),n));
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["dl-open","dl-pct","dl-h","dl-cancel"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="dl-open"){delete S.dlPick[b.dataset.id];S.dlg={type:"daylog",id:b.dataset.id,day:TODAY,back:!!(S.dlg&&S.dlg.type==="task")};render();document.getElementById("dl-h")?.focus()}
  /* press again to take the percent off; no re-render, so typed hours stay */
  if(a==="dl-pct"){const on=b.getAttribute("aria-pressed")!=="true";b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",on&&x===b));S.dlPick[b.dataset.id]=on?+b.dataset.v:0}
  if(a==="dl-h"){const i=document.getElementById("dl-h");if(i)i.value=b.dataset.h}
  if(a==="dl-cancel"){S.dlg=S.dlg.back?{type:"task",id:S.dlg.id}:null;render()}
},true);
document.addEventListener("change",e=>{if(e.target.id==="dl-day"&&S.dlg&&S.dlg.type==="daylog"){e.stopImmediatePropagation();S.dlg.day=e.target.value||TODAY;delete S.dlPick[S.dlg.id];render()}},true);
document.addEventListener("submit",e=>{const f=e.target.dataset&&e.target.dataset.form;if(f!=="daylog"&&f!=="daylogs")return;e.preventDefault();e.stopImmediatePropagation();
  if(f==="daylog")dlSaveOne();else dlSaveAll()},true);
