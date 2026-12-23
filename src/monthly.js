/* ---------- Monthly client report: one short report per client per month, to send to the client ----------
   A tab on the client profile for admins and managers: work completed in the month, package progress, and, as of
   the download day, work waiting for the client, on hold and coming up. Preview and PDF; nothing is sent by the app.
   No staff names, hours, costs or internal notes. Six months are offered. */
Object.assign(T.en,{tMonthly:"Monthly report",mrHelp:"A report to send to the client. It has no staff names, hours, costs or internal notes. Check the preview, then download the PDF and send it yourself.",
  mrMonth:"Month",mrLang:"Report language",mrNote:"Message to the client (optional)",mrNotePh:"e.g. Thank you for a great month. Next month we focus on…",mrNotOver:"This month isn't finished yet, so the numbers can still change.",
  mrTitle:"Monthly report",mrDone:"Completed",mrWait:"Waiting for you",mrHold:"On hold",mrComing:"Coming up",mrPkg:"Your monthly package",mrDoneH:"Completed work",mrWaitH:"Waiting for your approval",
  mrTask:"Delivery",mrShoot:"Shoot",mrPost:"Post",mrNow:"In progress",mrNothing:"Nothing to show for this month.",mrAsOf:"Waiting, on hold and coming up show how things stand on {a}.",mrDate:"Date",mrWhat:"Work",mrType:"Type",mrReason:"Reason",mrSince:"Since",mrForClient:"Prepared for {a}",mrPdf:"Download PDF"});
Object.assign(T.km,{tMonthly:"របាយការណ៍ប្រចាំខែ",mrHelp:"របាយការណ៍សម្រាប់ផ្ញើទៅអតិថិជន។ គ្មានឈ្មោះបុគ្គលិក ម៉ោងធ្វើការ ថ្លៃចំណាយ ឬកំណត់ចំណាំផ្ទៃក្នុងទេ។ សូមពិនិត្យមើលជាមុន រួចទាញយក PDF ហើយផ្ញើដោយខ្លួនឯង។",
  mrMonth:"ខែ",mrLang:"ភាសារបាយការណ៍",mrNote:"សារទៅអតិថិជន (ស្រេចចិត្ត)",mrNotePh:"ឧ. សូមអរគុណសម្រាប់ខែដ៏ល្អ។ ខែក្រោយយើងផ្តោតលើ…",mrNotOver:"ខែនេះមិនទាន់ចប់ទេ ដូច្នេះតួលេខអាចផ្លាស់ប្តូរ។",
  mrTitle:"របាយការណ៍ប្រចាំខែ",mrDone:"បានបញ្ចប់",mrWait:"រង់ចាំអ្នក",mrHold:"ផ្អាក",mrComing:"ការងារខាងមុខ",mrPkg:"កញ្ចប់ប្រចាំខែរបស់អ្នក",mrDoneH:"ការងារបានបញ្ចប់",mrWaitH:"រង់ចាំការអនុម័តរបស់អ្នក",
  mrTask:"ប្រគល់ការងារ",mrShoot:"ការថត",mrPost:"ប៉ុស្តិ៍",mrNow:"កំពុងធ្វើ",mrNothing:"មិនមានអ្វីត្រូវបង្ហាញសម្រាប់ខែនេះទេ។",mrAsOf:"ការងាររង់ចាំ ផ្អាក និងខាងមុខ គឺគិតត្រឹម {a}។",mrDate:"កាលបរិច្ឆេទ",mrWhat:"ការងារ",mrType:"ប្រភេទ",mrReason:"ហេតុផល",mrSince:"ចាប់ពី",mrForClient:"រៀបចំសម្រាប់ {a}",mrPdf:"ទាញយក PDF"});

Object.assign(S,{mr:{month:"",lang:"",notes:{}}});
const mrMonths=()=>{const d=new Date(TODAY+"T00:00:00");return [0,1,2,3,4,5].map(i=>iso(new Date(d.getFullYear(),d.getMonth()-i,1)).slice(0,7))};
const mrMonth=()=>mrMonths().includes(S.mr.month)?S.mr.month:mrMonths()[1];
const mrLang=()=>S.mr.lang||S.lang;
const mrMonthName=m=>new Date(m+"-01T00:00:00").toLocaleDateString(S.lang==="km"?"km-KH":"en-GB",{month:"long",year:"numeric"});
/* the report has its own language, whatever the app is set to */
function mrIn(lang,fn){const was=S.lang;S.lang=lang;try{return fn()}finally{S.lang=was}}

function mrData(c,m){
  const inM=d=>String(d||"").slice(0,7)===m,ks=tasks.filter(k=>k.client===c.id),open=ks.filter(k=>k.status!=="done");
  const done=ks.filter(k=>k.status==="done"&&inM(k.doneAt)).sort((a,b)=>a.doneAt.localeCompare(b.doneAt));
  const pkg=(c.package||[]).filter(p=>p&&p.label).map(p=>({label:p.label,qty:+p.qty||0,n:done.filter(k=>!p.type||k.type===p.type).length}));
  const hold=open.filter(k=>k.hold).sort((a,b)=>a.holdAt.localeCompare(b.holdAt));
  const waiting=open.filter(k=>!k.hold&&(ST(k.stage)||{}).review).sort((a,b)=>a.due.localeCompare(b.due));
  /* coming up: to the end of the month after the report's month */
  const y=+m.slice(0,4),mo=+m.slice(5,7),end=iso(new Date(y,mo+1,0)),ahead=d=>d>=TODAY&&d<=end;
  const coming=open.filter(k=>!k.hold&&!waiting.includes(k)&&k.due<=end).map(k=>({day:k.due<TODAY?"":k.due,title:k.title,kind:"mrTask"}));
  const stages=new Set(schedStagesOf(sortedSt()).map(s=>s.id)),shoots=new Map();
  ks.forEach(k=>{if(k.hold)return;
    Object.entries(schedOfTask(k)).forEach(([sid,x])=>{if(k.status==="done"||!stages.has(sid)||!x||!x.at||!ahead(x.at.slice(0,10)))return;
      /* one shoot = one date, time and place, even when several tasks are filmed there */
      const key=x.at+"|"+String(x.place||"").trim().toLowerCase(),e=shoots.get(key)||{day:x.at.slice(0,10),titles:[],place:x.place||"",kind:"mrShoot"};if(!e.titles.includes(k.title))e.titles.push(k.title);shoots.set(key,e)});
    if(k.postAt&&ahead(k.postAt.slice(0,10)))coming.push({day:k.postAt.slice(0,10),title:k.title,kind:"mrPost"})});
  shoots.forEach(e=>coming.push({day:e.day,title:e.titles.join(", ")+(e.place?" · "+e.place:""),kind:"mrShoot"}));
  coming.sort((a,b)=>a.day.localeCompare(b.day));
  return {done,pkg,hold,waiting,coming};
}

/* the sheet itself: used for the preview and, at A4 width, for the PDF. data-brk marks where a page may end. */
function mrSheet(c,m,width){
  const d=mrData(c,m),note=(S.mr.notes[c.id+"|"+m]||"").trim();
  const td="padding:3px 8px;border-bottom:1px solid #e3ddcf;vertical-align:top;text-align:left",th=td+";background:#f7f4ec;font-weight:600";
  const h2=x=>`<h3 style="font-size:14px;margin:18px 0 6px;color:#14213d">${esc(x)}</h3>`;
  const table=(title,head,rows)=>rows.length?`<div data-brk>${h2(title)}</div><table style="width:100%;border-collapse:collapse;font-size:11px;line-height:1.4"><thead><tr data-brk>${head.map(x=>`<th style="${th}">${esc(x)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr data-brk>${r.map((x,i)=>`<td style="${td}${i?"":";white-space:nowrap"}">${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`:"";
  const tile=(l,v)=>`<div style="flex:1 1 110px;background:#f7f4ec;border-radius:8px;padding:10px 12px"><div style="font-size:11px;color:#55607a">${esc(l)}</div><div style="font-size:22px;font-weight:700;line-height:1.3">${v}</div></div>`;
  const tname=id=>{const x=ttypes.find(y=>y.id===id);return x?nm(x):""};
  const empty=!d.done.length&&!d.waiting.length&&!d.hold.length&&!d.coming.length;
  return `<div class="mrsheet" style="width:${width};max-width:100%;padding:${width==="100%"?"20px":"40px"};box-sizing:border-box;background:#fff;color:#14213d;font-family:'Kantumruy Pro',system-ui,sans-serif">
   <div data-brk style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:3px solid #f2b632;padding-bottom:12px"><img src="${LOGO}" alt="Preahchan Digital" style="height:34px"><div style="text-align:right"><div style="font-size:20px;font-weight:700">${esc(t("mrTitle"))}</div><div style="font-size:13px">${esc(mrMonthName(m))}</div></div></div>
   <div data-brk style="font-size:15px;font-weight:600;margin:12px 0">${esc(fill(t("mrForClient"),c.name))}</div>
   <div data-brk style="display:flex;gap:8px;flex-wrap:wrap">${tile(t("mrDone"),d.done.length)}${tile(t("mrWait"),d.waiting.length)}${tile(t("mrHold"),d.hold.length)}${tile(t("mrComing"),d.coming.length)}</div>
   <div data-brk class="mr-note" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12.5px;line-height:1.55;margin-top:14px;border-left:3px solid #f2b632;padding-left:10px${note?"":";display:none"}">${esc(note)}</div>
   ${empty?`<p data-brk style="font-size:12.5px;margin-top:16px">${esc(t("mrNothing"))}</p>`:""}
   ${d.pkg.length?`<div data-brk>${h2(t("mrPkg"))}${d.pkg.map(p=>`<div style="display:flex;justify-content:space-between;gap:10px;font-size:12px;padding:4px 0;border-bottom:1px solid #e3ddcf"><span>${esc(p.label)}</span><b>${esc(p.qty?fill(t("pkgDone"),p.n,p.qty):String(p.n))}</b></div>`).join("")}</div>`:""}
   ${table(t("mrWaitH"),[t("mrDate"),t("mrWhat"),t("mrType")],d.waiting.map(k=>[esc(k.due<TODAY?"–":fmt(k.due)),esc(k.title),esc(tname(k.type)||"–")]))}
   ${table(t("mrDoneH"),[t("mrDate"),t("mrWhat"),t("mrType")],d.done.map(k=>[esc(fmt(k.doneAt)),esc(k.title),esc(tname(k.type)||"–")]))}
   ${table(t("mrHold"),[t("mrSince"),t("mrWhat"),t("mrReason")],d.hold.map(k=>[esc(k.holdAt?fmt(k.holdAt):"–"),esc(k.title),esc(k.hold)]))}
   ${table(t("mrComing"),[t("mrDate"),t("mrWhat"),t("mrType")],d.coming.map(x=>[esc(x.day?fmt(x.day):t("mrNow")),esc(x.title),esc(t(x.kind))]))}
   <div data-brk style="font-size:10.5px;color:#55607a;margin-top:14px">${esc(fill(t("mrAsOf"),fmt(TODAY)))}</div>
  </div>`;
}

function cMonthly(c){
  if(!isMgr(me()))return cOverview(c,false);
  const m=mrMonth(),lang=mrLang(),note=S.mr.notes[c.id+"|"+m]||"";
  const names=mrIn(S.lang,()=>mrMonths().map(x=>[x,mrMonthName(x)]));
  return `<p class="muted">${t("mrHelp")}</p>
   <div class="filters"><label class="f">${t("mrMonth")}<select data-mr="month">${names.map(([v,l])=>`<option value="${v}" ${v===m?"selected":""}>${esc(l)}</option>`).join("")}</select></label>
    <label class="f">${t("mrLang")}<select data-mr="lang"><option value="en" ${lang==="en"?"selected":""}>English</option><option value="km" ${lang==="km"?"selected":""}>ខ្មែរ</option></select></label></div>
   <label class="f">${t("mrNote")}<textarea id="mr-note" data-mr-note="${c.id}|${m}" rows="2" maxlength="1000" placeholder="${t("mrNotePh")}">${esc(note)}</textarea></label>
   ${m===TODAY.slice(0,7)?`<p class="cap muted">${t("mrNotOver")}</p>`:""}
   <button class="btn primary" data-act="mr-pdf" style="align-self:flex-start">${t("mrPdf")}</button>
   <div style="border:1px solid #e3ddcf;border-radius:12px;overflow:auto;background:#fff;max-width:794px">${mrIn(lang,()=>mrSheet(c,m,"100%"))}</div>`;
}

async function mrPDF(btn){
  const c=CL(S.cid);if(!c)return;const m=mrMonth(),html=mrIn(mrLang(),()=>mrSheet(c,m,"794px"));
  btn.disabled=true;let holder=null;
  try{await Promise.all([loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"),loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js")]);
    holder=document.createElement("div");holder.style.cssText="position:fixed;left:-10000px;top:0;width:794px;z-index:-1";holder.innerHTML=html;document.body.appendChild(holder);
    try{await document.fonts.ready}catch(e){}
    const el=holder.firstElementChild,top=el.getBoundingClientRect().top,scale=2;
    /* page ends only between blocks or table rows, never through a line of text */
    const stops=[...el.querySelectorAll("[data-brk]")].map(x=>Math.round((x.getBoundingClientRect().top-top)*scale)).sort((a,b)=>a-b);
    const canvas=await window.html2canvas(el,{scale,backgroundColor:"#ffffff",logging:false});
    const pdf=new window.jspdf.jsPDF({unit:"pt",format:"a4"}),pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight(),pxPerPt=canvas.width/pw,pageH=Math.floor(ph*pxPerPt),margin=40*scale;
    for(let y=0,i=0;y<canvas.height-4;i++){const lead=i?margin:0,room=pageH-lead-(canvas.height-y>pageH-lead?margin:0);let end=Math.min(canvas.height,y+room);
      if(end<canvas.height){const s=stops.filter(v=>v>y+room/2&&v<=end).pop();if(s)end=s}
      const cv=document.createElement("canvas");cv.width=canvas.width;cv.height=pageH;const ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,pageH);ctx.drawImage(canvas,0,y,canvas.width,end-y,0,lead,canvas.width,end-y);
      if(i)pdf.addPage();pdf.addImage(cv.toDataURL("image/jpeg",0.92),"JPEG",0,0,pw,ph);y=end}
    pdf.save(`monthly-report-${c.name.replace(/[^\wក-៿-]+/g,"-")}-${m}.pdf`)}
  catch(e){fail(e)}finally{if(holder)holder.remove();btn.disabled=false}
}

document.addEventListener("click",e=>{const b=e.target.closest('[data-act="mr-pdf"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();mrPDF(b)},true);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||!el.dataset.mr)return;e.stopImmediatePropagation();
  S.mr[el.dataset.mr]=el.value;render()},true);
/* the message shows in the preview while typing, without redrawing the page */
document.addEventListener("input",e=>{const el=e.target;if(!el.dataset||!el.dataset.mrNote)return;S.mr.notes[el.dataset.mrNote]=el.value;
  const p=document.querySelector(".mrsheet .mr-note");if(p){p.textContent=el.value.trim();p.style.display=el.value.trim()?"":"none"}},true);
