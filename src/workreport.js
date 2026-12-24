/* ---------- Work report: which tasks the team worked on and the time spent on each stage ----------
   A tab in Timesheet for admins and managers; supervisors see only their own team.
   By task (stages with people and hours, details, estimate vs actual) or by person; CSV and PDF export. */
Object.assign(T.en,{wrTab:"Work report",wrHelp:"Tasks the team worked on in this period, with the time spent on each stage. Click a task to see every finished stage.",
  wrByTask:"By task",wrByPerson:"By person",pThisWeek2:"This week",pLastWeek:"Last week",wrFinishedOnly:"Finished tasks only",wrAllTypes:"All types",wrAllProjects:"All projects",
  wrPickPerson:"Choose a person to see their work.",wrNone:"No work logged for these filters.",wrDeleted:"(deleted task)",wrNow:"Now: {a}",wrTotal:"Total",
  wrStageTotals:"Time per stage",wrTop:"Took the most time",wrTasksN:"{a} tasks",wrTask1:"1 task",wrWaited:"waited {a}",wrEst:"est {a}",wrOver:"over estimate",
  wrStagesDone:"Finished stages",wrAvg:"Avg per stage",wrDate:"Date",wrTask:"Task",wrStage:"Stage",wrNote:"Note",wrInStage:"Time in stage",
  wrCsvHead:"Date,Person,Client,Project,Task,Stage,Hours,Estimate,Time in stage (h),Note",wrPdfTitle:"Work report · {a}",exportPdf:"PDF",wrFrom:"From",wrTo:"To"});
Object.assign(T.km,{wrTab:"របាយការណ៍ការងារ",wrHelp:"ភារកិច្ចដែលក្រុមបានធ្វើក្នុងរយៈពេលនេះ ជាមួយម៉ោងលើដំណាក់កាលនីមួយៗ។ ចុចភារកិច្ចដើម្បីមើលដំណាក់កាលដែលបានបញ្ចប់។",
  wrByTask:"តាមភារកិច្ច",wrByPerson:"តាមបុគ្គល",pThisWeek2:"សប្តាហ៍នេះ",pLastWeek:"សប្តាហ៍មុន",wrFinishedOnly:"តែភារកិច្ចដែលបានបញ្ចប់",wrAllTypes:"គ្រប់ប្រភេទ",wrAllProjects:"គ្រប់គម្រោង",
  wrPickPerson:"ជ្រើសបុគ្គលម្នាក់ដើម្បីមើលការងាររបស់គេ។",wrNone:"គ្មានការងារកត់ត្រាសម្រាប់តម្រងទាំងនេះ។",wrDeleted:"(ភារកិច្ចបានលុប)",wrNow:"ឥឡូវ៖ {a}",wrTotal:"សរុប",
  wrStageTotals:"ម៉ោងតាមដំណាក់កាល",wrTop:"ចំណាយពេលច្រើនបំផុត",wrTasksN:"{a} ភារកិច្ច",wrTask1:"1 ភារកិច្ច",wrWaited:"រង់ចាំ {a}",wrEst:"ប៉ាន់ {a}",wrOver:"លើសការប៉ាន់ស្មាន",
  wrStagesDone:"ដំណាក់កាលបានបញ្ចប់",wrAvg:"មធ្យមក្នុងមួយដំណាក់កាល",wrDate:"កាលបរិច្ឆេទ",wrTask:"ភារកិច្ច",wrStage:"ដំណាក់កាល",wrNote:"កំណត់ចំណាំ",wrInStage:"រយៈពេលក្នុងដំណាក់កាល",
  wrCsvHead:"Date,Person,Client,Project,Task,Stage,Hours,Estimate,Time in stage (h),Note",wrPdfTitle:"របាយការណ៍ការងារ · {a}",exportPdf:"PDF",wrFrom:"ពី",wrTo:"ដល់"});

NAV.supervisor.push("time");
Object.assign(S,{wr:{per:"week",from:"",to:"",who:"",client:"",project:"",type:"",fin:false,mode:"task",open:{}}});

/* who the report may show: everyone for admins and managers, own team (and self) for supervisors */
function wrPeople(){const m=me();if(isMgr(m))return null;return new Set([m.id,...teamOf(m.id).map(u=>u.id)])}
function wrRange(){const w=S.wr,d=new Date(TODAY+"T00:00:00");
  if(w.per==="last"){const a=iso(addDays(new Date(WK0+"T00:00:00"),-7));return [a,iso(addDays(new Date(a+"T00:00:00"),6))]}
  if(w.per==="month")return [iso(new Date(d.getFullYear(),d.getMonth(),1)),iso(new Date(d.getFullYear(),d.getMonth()+1,0))];
  if(w.per==="lastm")return [iso(new Date(d.getFullYear(),d.getMonth()-1,1)),iso(new Date(d.getFullYear(),d.getMonth(),0))];
  if(w.per==="custom"&&w.from&&w.to)return w.from<=w.to?[w.from,w.to]:[w.to,w.from];
  return [WK0,WK6]}
const wrTask=id=>tasks.find(k=>k.id===id);
function wrLogs(){const [a,b]=wrRange(),w=S.wr,ok=wrPeople();
  return wlogs.filter(l=>{if(l.day<a||l.day>b||(ok&&!ok.has(l.user)))return false;const k=wrTask(l.task);
    if(w.who&&l.user!==w.who)return false;if(w.client&&l.client!==w.client)return false;if(w.type&&l.type!==w.type)return false;
    if(w.project&&(!k||k.project!==w.project))return false;if(w.fin&&(!k||k.status!=="done"))return false;return true})}
const wrTN=n=>n===1?t("wrTask1"):fill(t("wrTasksN"),n);
const wrH=h=>(Math.round(h*100)/100)+" h";
const wrWait=h=>h>=24?fill(t("days1"),Math.round(h/24*10)/10):fill(t("hours1"),Math.round(h*10)/10);
/* group the logs by task, then by stage in the standard order */
function wrGroups(logs){const by=new Map();
  logs.forEach(l=>{const g=by.get(l.task)||{task:l.task,title:l.title,client:l.client,logs:[],h:0};g.logs.push(l);g.h+=l.hours;by.set(l.task,g)});
  const order=new Map(sortedSt().map((s,i)=>[s.id,i]));
  return [...by.values()].map(g=>{const st=new Map();g.logs.forEach(l=>{const x=st.get(l.stage)||{stage:l.stage,h:0,people:new Set(),logs:[]};x.h+=l.hours;x.people.add(l.user);x.logs.push(l);st.set(l.stage,x)});
    g.stages=[...st.values()].sort((x,y)=>(order.get(x.stage)??99)-(order.get(y.stage)??99));return g}).sort((x,y)=>y.h-x.h)}
function wrEstOf(taskId,stage){const k=wrTask(taskId);return k&&k.estPlan?parseFloat(k.estPlan[stage])||0:0}
const wrNames=set=>{const ids=[...set],first=(U(ids[0])||{name:"?"}).name;return ids.length>1?`${first} +${ids.length-1}`:first};

function vWorkReport(){
  const w=S.wr,[a,b]=wrRange(),logs=wrLogs(),ok=wrPeople();
  const per=(v,l)=>`<button data-act="wr-per" data-v="${v}" aria-pressed="${w.per===v}">${t(l)}</button>`;
  const ppl=users.filter(u=>u.active&&(!ok||ok.has(u.id)));
  const cls=[...new Set(wlogs.map(l=>l.client).filter(Boolean))].map(id=>clients.find(c=>c.id===id)).filter(Boolean);
  const prj=typeof projects!=="undefined"?projects.filter(p=>!w.client||p.client===w.client):[];
  const sel=(k,all,opts)=>`<select data-wr="${k}">${`<option value="">${all}</option>`}${opts.map(([v,l])=>`<option value="${v}" ${w[k]===v?"selected":""}>${esc(l)}</option>`).join("")}</select>`;
  const head=`<p class="muted">${t("wrHelp")}</p>
   <div class="tabs" role="group">${per("week","pThisWeek2")}${per("last","pLastWeek")}${per("month","pThisMonth")}${per("lastm","pLastMonth")}${per("custom","pCustom")}</div>
   ${w.per==="custom"?`<div class="crange"><label class="f">${t("wrFrom")}<input type="date" data-wr="from" value="${esc(w.from||a)}"></label><label class="f">${t("wrTo")}<input type="date" data-wr="to" value="${esc(w.to||b)}"></label></div>`:""}
   <div class="calfil">${sel("who",t("cEveryone"),ppl.map(u=>[u.id,u.name]))}${sel("client",t("cAllClients"),cls.map(c=>[c.id,c.name]))}${sel("project",t("wrAllProjects"),prj.map(p=>[p.id,p.name]))}${sel("type",t("wrAllTypes"),ttypes.map(x=>[x.id,nm(x)]))}
    <label class="c"><input type="checkbox" data-wr-b="fin" ${w.fin?"checked":""}>${t("wrFinishedOnly")}</label></div>
   <div class="wrbar"><div class="tabs" role="group"><button data-act="wr-mode" data-v="task" aria-pressed="${w.mode==="task"}">${t("wrByTask")}</button><button data-act="wr-mode" data-v="person" aria-pressed="${w.mode==="person"}">${t("wrByPerson")}</button></div>
    <span class="cap muted">${esc(fmt(a))} – ${esc(fmt(b))}</span><span class="spacer"></span>${logs.length?`<button class="btn small" data-act="wr-csv">${t("exportCsv")}</button><button class="btn small" data-act="wr-pdf">${t("exportPdf")}</button>`:""}</div>`;
  if(w.mode==="person"){
    if(!w.who)return head+`<p class="empty">${t("wrPickPerson")}</p>`;
    const mine=logs.slice().sort((x,y)=>(y.at||y.day).localeCompare(x.at||x.day)),tot=mine.reduce((s,l)=>s+l.hours,0),wh=mine.filter(l=>!l.part&&(l.hours>0||l.cont));
    const tile=(l,v)=>`<section class="kpi"><span class="lab muted">${l}</span><div class="row"><span class="big num">${v}</span></div></section>`;
    return head+`<div class="tiles">${tile(t("colHours"),wrH(tot))}${tile(t("wrStagesDone"),wh.length)}${tile(t("wrAvg"),wh.length?wrH(tot/wh.length):"–")}${tile(t("colTasks"),new Set(mine.map(l=>l.task)).size)}</div>
     ${mine.length?`<div class="ctable-wrap"><table class="ctable"><thead><tr><th scope="col">${t("wrDate")}</th><th scope="col">${t("wrTask")}</th><th scope="col">${t("wrStage")}</th><th scope="col" class="num">${t("colHours")}</th><th scope="col" class="num">${t("wrInStage")}</th><th scope="col">${t("wrNote")}</th></tr></thead>
      <tbody>${mine.map(l=>{const k=wrTask(l.task),est=wrEstOf(l.task,l.stage);return `<tr><td class="num">${esc(fmt(l.day))}</td><th scope="row">${k?`<button class="linkbtn" data-act="open" data-id="${k.id}">${esc(l.title)}</button>`:esc(l.title)}${l.client?`<br><span class="cap muted">${esc(C(l.client))}</span>`:""}</th>
        <td>${esc(nm(ST(l.stage))||"–")}</td><td class="num ${est&&l.hours>est*1.25?"over":""}">${wrH(l.hours)}${est?`<br><span class="cap muted">${fill(t("wrEst"),wrH(est))}</span>`:""}</td><td class="num">${l.wait?wrWait(l.wait):"–"}</td><td>${esc(l.note)}</td></tr>`}).join("")}</tbody></table></div>`:`<p class="empty">${t("wrNone")}</p>`}`;
  }
  const groups=wrGroups(logs);if(!groups.length)return head+`<p class="empty">${t("wrNone")}</p>`;
  // B: time per stage across everything listed
  const stTot=new Map();groups.forEach(g=>g.stages.forEach(x=>{const s=stTot.get(x.stage)||{h:0,n:0};s.h+=x.h;s.n++;stTot.set(x.stage,s)}));
  const order=new Map(sortedSt().map((s,i)=>[s.id,i])),totals=[...stTot.entries()].sort((x,y)=>(order.get(x[0])??99)-(order.get(y[0])??99));
  const all=groups.reduce((s,g)=>s+g.h,0);
  // C: top five by hours
  const top=groups.filter(g=>g.h>0).slice(0,5);
  const stageCell=(g,x)=>{const s=ST(x.stage),est=wrEstOf(g.task,x.stage),over=est&&x.h>est*1.25;
    return `<span class="wrst sc-${(s&&s.color)||"gray"} ${over?"over":""}" title="${over?esc(t("wrOver")):""}"><b>${esc(nm(s)||"?")}</b> ${x.h?wrH(x.h):"✓"} <span class="wrwho">${esc(wrNames(x.people))}</span>${est?` <span class="wrest">/ ${wrH(est)}</span>`:""}</span>`};
  return head+`<section class="wrsum"><div><span class="lab">${t("wrStageTotals")}</span><div class="wrchips">${totals.map(([sid,s])=>`<span class="wrst sc-${(ST(sid)||{}).color||"gray"}"><b>${esc(nm(ST(sid))||"?")}</b> ${wrH(s.h)} · ${wrTN(s.n)}</span>`).join("")}<span class="wrst total"><b>${t("wrTotal")}</b> ${wrH(all)} · ${wrTN(groups.length)}</span></div></div>
    ${top.length>1?`<div><span class="lab">${t("wrTop")}</span><ol class="wrtop">${top.map(g=>`<li><button class="linkbtn" data-act="wr-toggle" data-id="${g.task}">${esc(g.title)}</button> <span class="num muted">${wrH(g.h)}</span></li>`).join("")}</ol></div>`:""}</section>
   <div class="wrrows">${groups.map(g=>{const k=wrTask(g.task),open=!!w.open[g.task];
     return `<section class="wrrow ${open?"open":""}"><button class="wrhead" data-act="wr-toggle" data-id="${g.task}" aria-expanded="${open}">
       <span class="wrtitle"><b>${esc(g.title)}</b><span class="cap muted">${g.client?esc(C(g.client))+" · ":""}${k?(k.status==="done"?t("done")+" ✓":fill(t("wrNow"),esc(nm(ST(k.stage))||""))):t("wrDeleted")}</span></span>
       <span class="wrstages">${g.stages.map(x=>stageCell(g,x)).join("")}</span><b class="num wrtot">${wrH(g.h)}</b></button>
      ${open?`<div class="wrdetail"><table class="ctable"><thead><tr><th scope="col">${t("wrStage")}</th><th scope="col">${t("colPerson")}</th><th scope="col" class="num">${t("colHours")}</th><th scope="col" class="num">${t("wrInStage")}</th><th scope="col">${t("wrDate")}</th><th scope="col">${t("wrNote")}</th></tr></thead>
        <tbody>${g.stages.flatMap(x=>x.logs.map(l=>`<tr><td>${esc(nm(ST(l.stage))||"–")}</td><td>${esc((U(l.user)||{name:"?"}).name)}</td><td class="num">${l.hours?wrH(l.hours):"–"}</td><td class="num">${l.wait?wrWait(l.wait):"–"}</td><td class="num">${esc(fmt(l.day))}</td><td>${esc(l.note)}</td></tr>`)).join("")}</tbody></table>
        ${k?`<button class="btn small" data-act="open" data-id="${k.id}" style="align-self:flex-start">${t("openItem")}</button>`:""}</div>`:""}</section>`}).join("")}</div>`;
}
function wrCSV(){const [a,b]=wrRange(),q=v=>{const s=String(v==null?"":v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
  const lines=[t("wrCsvHead")].concat(wrLogs().sort((x,y)=>(x.at||x.day).localeCompare(y.at||y.day)).map(l=>{const k=wrTask(l.task),p=k&&k.project&&typeof projects!=="undefined"?projects.find(x=>x.id===k.project):null;
    return [l.day,(U(l.user)||{name:l.user}).name,l.client?C(l.client):"",p?p.name:"",l.title,(ST(l.stage)||{name:""}).name,l.hours,wrEstOf(l.task,l.stage)||"",l.wait||"",l.note].map(q).join(",")}));
  const blob=new Blob(["﻿"+lines.join("\r\n")],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),el=document.createElement("a");
  el.href=url;el.download=`preahchan-work-${a}-to-${b}.csv`;document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
async function wrPDF(){const [a,b]=wrRange(),groups=wrGroups(wrLogs()),td="padding:7px 9px;border-bottom:1px solid #e3ddcf;vertical-align:top";
  const html=`<div style="width:794px;padding:44px;box-sizing:border-box;background:#fff;color:#14213d;font-family:'Kantumruy Pro',system-ui,sans-serif">
   <div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #f2b632;padding-bottom:10px;margin-bottom:16px"><div><div style="font-size:12px;color:#55607a">Preahchan Digital</div><div style="font-size:22px;font-weight:700">${esc(fill(t("wrPdfTitle"),fmt(a)+" – "+fmt(b)))}</div></div>
   <div style="font-size:14px;font-weight:600">${esc(wrH(groups.reduce((s,g)=>s+g.h,0)))} · ${esc(wrTN(groups.length))}</div></div>
   <table style="width:100%;border-collapse:collapse;font-size:11px"><thead><tr><th style="${td};text-align:left;background:#f7f4ec">${esc(t("wrTask"))}</th><th style="${td};text-align:left;background:#f7f4ec">${esc(t("wrStage"))} · ${esc(t("colPerson"))} · ${esc(t("colHours"))}</th><th style="${td};text-align:right;background:#f7f4ec">${esc(t("wrTotal"))}</th></tr></thead>
   <tbody>${groups.map(g=>`<tr><td style="${td}"><b>${esc(g.title)}</b>${g.client?`<div style="color:#55607a">${esc(C(g.client))}</div>`:""}</td>
     <td style="${td}">${g.stages.map(x=>`${esc(nm(ST(x.stage))||"?")}: ${esc([...x.people].map(id=>(U(id)||{name:"?"}).name).join(", "))} · ${esc(x.h?wrH(x.h):"✓")}`).join("<br>")}</td><td style="${td};text-align:right;white-space:nowrap"><b>${esc(wrH(g.h))}</b></td></tr>`).join("")}</tbody></table></div>`;
  await Promise.all([loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"),loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js")]);
  const holder=document.createElement("div");holder.style.cssText="position:fixed;left:-10000px;top:0;z-index:-1";holder.innerHTML=html;document.body.appendChild(holder);
  try{try{await document.fonts.ready}catch(e){}
    const canvas=await window.html2canvas(holder.firstElementChild,{scale:2,backgroundColor:"#ffffff",logging:false});
    const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight(),pxPerPt=canvas.width/pw,pageH=Math.floor(ph*pxPerPt);
    for(let y=0,i=0;y<canvas.height;y+=pageH,i++){const sh=Math.min(pageH,canvas.height-y),cv=document.createElement("canvas");cv.width=canvas.width;cv.height=sh;const ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,sh);ctx.drawImage(canvas,0,y,canvas.width,sh,0,0,canvas.width,sh);if(i)pdf.addPage();pdf.addImage(cv.toDataURL("image/jpeg",0.92),"JPEG",0,0,pw,sh/pxPerPt)}
    pdf.save(`preahchan-work-${a}-to-${b}.pdf`)}catch(e){fail(e)}finally{holder.remove()}}

document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["wr-per","wr-mode","wr-toggle","wr-csv","wr-pdf"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="wr-per"){S.wr.per=b.dataset.v;if(S.wr.per==="custom"&&!S.wr.from){const [x,y]=wrRange();S.wr.from=x;S.wr.to=y}render();return}
  if(a==="wr-mode"){S.wr.mode=b.dataset.v;render();return}
  if(a==="wr-toggle"){S.wr.open[b.dataset.id]=!S.wr.open[b.dataset.id];render();return}
  if(a==="wr-csv"){wrCSV();return}
  if(a==="wr-pdf"){wrPDF();return}
},true);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset)return;
  if(el.dataset.wr){e.stopImmediatePropagation();S.wr[el.dataset.wr]=el.value;if(el.dataset.wr==="client")S.wr.project="";render();return}
  if(el.dataset.wrB){e.stopImmediatePropagation();S.wr[el.dataset.wrB]=el.checked;render();return}},true);
