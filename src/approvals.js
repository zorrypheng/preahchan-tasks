/* ---------- Client approval links ----------
   On a review stage: "🔗 Send client link" picks task files / links and a message; the client opens /a.html#TOKEN
   (no login) and approves (the stage is finished for them) or asks for changes (a revision round is created).
   Server: POST /api/pc/ap, /api/pc/ap/close and the public routes in main.pb.js (pb_hooks/lib/ap.js). */
Object.assign(T.en,{apSend:"🔗 Send client link",apT:"Client approval link",apPick:"What the client sees",apNoAtt:"No files or links on this task yet. Add them under Attachments first, or just write a message.",
  apMsg:"Message to the client (optional)",apMsgPh:"e.g. Here is the first draft of the video. Please check and approve.",apMake:"Make link",apNew:"New link",apStop:"Stop link",apStopQ:"Stop this link? The client won't be able to answer.",
  apCopy:"Copy link",apOpen:"Open",apCopied:"Link copied",apStopped:"Link stopped",apReady:"Link ready. Send it to the client.",apSent:"Sent to the client {a}",apViews:"opened {a}×",apNotOpen:"not opened yet",
  apWaiting:"Waiting for the client",apOkBy:"✅ Approved by {a} · {b}",apChBy:"🔁 {a} asked for changes · {b}",apFail:"It couldn't move on by itself. Please finish it or send it back in the app.",apHelp:"The client approves or asks for changes without logging in. Approve finishes this stage; changes start a revision round.",
  apTg:"Share on Telegram",apReplace:"Making a new link stops the old one.",tAp_view:"👀 The client opened the approval link for {b}",tAp_ok:"✅ {a} approved {b} through the link",tAp_changes:"🔁 {a} asked for changes on {b}: {c}",tAp_rate:"⭐ {a} rated {b}: {c}",
  rtH:"Client satisfaction",rtTask:"Client rating",rtNone:"No ratings yet. Clients can rate after they approve work through a client link.",rtCount:"{a} ratings",rtAll:"Average client rating"});
Object.assign(T.km,{apSend:"🔗 ផ្ញើតំណទៅអតិថិជន",apT:"តំណអនុម័តសម្រាប់អតិថិជន",apPick:"អ្វីដែលអតិថិជនឃើញ",apNoAtt:"ភារកិច្ចនេះមិនទាន់មានឯកសារ ឬតំណទេ។ សូមបន្ថែមនៅផ្នែកឯកសារភ្ជាប់ជាមុន ឬគ្រាន់តែសរសេរសារ។",
  apMsg:"សារទៅអតិថិជន (ស្រេចចិត្ត)",apMsgPh:"ឧ. នេះជាសេចក្តីព្រាងដំបូងនៃវីដេអូ។ សូមពិនិត្យ និងអនុម័ត។",apMake:"បង្កើតតំណ",apNew:"តំណថ្មី",apStop:"បញ្ឈប់តំណ",apStopQ:"បញ្ឈប់តំណនេះ? អតិថិជននឹងមិនអាចឆ្លើយបានទេ។",
  apCopy:"ចម្លងតំណ",apOpen:"បើក",apCopied:"បានចម្លងតំណ",apStopped:"បានបញ្ឈប់តំណ",apReady:"តំណរួចរាល់។ សូមផ្ញើទៅអតិថិជន។",apSent:"បានផ្ញើទៅអតិថិជន {a}",apViews:"បានបើក {a} ដង",apNotOpen:"មិនទាន់បើក",
  apWaiting:"កំពុងរង់ចាំអតិថិជន",apOkBy:"✅ អនុម័តដោយ {a} · {b}",apChBy:"🔁 {a} ស្នើឱ្យកែ · {b}",apFail:"វាមិនអាចបន្តដោយខ្លួនឯងបានទេ។ សូមបញ្ចប់ ឬបញ្ជូនត្រឡប់ក្នុងកម្មវិធី។",apHelp:"អតិថិជនអនុម័ត ឬស្នើឱ្យកែដោយមិនចាំបាច់ចូលគណនី។ អនុម័ត = បញ្ចប់ដំណាក់កាលនេះ; ស្នើកែ = ចាប់ផ្តើមការកែលើកថ្មី។",
  apTg:"ចែករំលែកតាម Telegram",apReplace:"ការបង្កើតតំណថ្មីនឹងបញ្ឈប់តំណចាស់។",tAp_view:"👀 អតិថិជនបានបើកតំណអនុម័តសម្រាប់ {b}",tAp_ok:"✅ {a} បានអនុម័ត {b} តាមតំណ",tAp_changes:"🔁 {a} ស្នើឱ្យកែ {b}៖ {c}",tAp_rate:"⭐ {a} បានវាយតម្លៃ {b}៖ {c}",
  rtH:"ការពេញចិត្តរបស់អតិថិជន",rtTask:"ការវាយតម្លៃពីអតិថិជន",rtNone:"មិនទាន់មានការវាយតម្លៃទេ។ អតិថិជនអាចវាយតម្លៃបន្ទាប់ពីអនុម័តការងារតាមតំណ។",rtCount:"ការវាយតម្លៃ {a}",rtAll:"ការវាយតម្លៃជាមធ្យមពីអតិថិជន"});

const aps=[];
const apURL=a=>location.origin+"/a.html#"+a.token;
async function apLoad(){
  try{const l=await pb.collection("approvals").getList(1,500,{sort:"-created"});aps.length=0;
    l.items.forEach(r=>aps.push({id:r.id,task:r.task,token:r.token||"",stage:r.stage,items:Array.isArray(r.items)?r.items:[],msg:r.msg||"",by:r.by,status:r.status,name:r.name||"",
      comment:r.comment||"",answered:r.answered_at||"",views:r.views||0,viewedAt:r.viewed_at||"",result:r.result||"",created:r.created}))}catch(e){}
}
/* client ratings: all of them, not only the newest links */
const ratings=[];
async function rtLoad(){
  try{const l=await pb.collection("approvals").getFullList({filter:"rating>0",sort:"-rated_at,-created",fields:"id,task,name,rating,rating_note,rated_at"});ratings.length=0;
    l.forEach(r=>ratings.push({id:r.id,task:r.task,name:r.name||"",n:r.rating,note:r.rating_note||"",at:r.rated_at||""}))}catch(e){}
}
{const _la=loadAll;loadAll=async function(){const r=await _la.apply(this,arguments);await Promise.all([apLoad(),rtLoad()]);return r}}
const apOf=k=>aps.filter(a=>a.task===k.id);
const apIct=c=>{try{return new Date(new Date(String(c).replace(" ","T")).getTime()+7*3600e3).toISOString().slice(0,16)}catch(e){return ""}};

/* the box under the stage buttons: send, or the open link and its state, or the client's last answer */
function apBox(k){const s=ST(k.stage);if(!s||!s.review||!canFinish(k))return "";
  const l=apOf(k),open=l.find(a=>a.status==="open"&&a.stage===k.stage),last=l.find(a=>a.stage===k.stage&&(a.status==="approved"||a.status==="changes"));
  const fail=last&&/^failed/.test(last.result)&&!open?`<div class="apres bad"><b>${last.status==="approved"?fill(t("apOkBy"),esc(last.name),esc(fmtAt(last.answered))):fill(t("apChBy"),esc(last.name),esc(fmtAt(last.answered)))}</b>${last.comment?`<p>“${esc(last.comment)}”</p>`:""}<p class="cap">${t("apFail")}</p></div>`:"";
  if(!open)return `<div class="apbox">${fail}<button type="button" class="btn small" data-act="ap-new" data-id="${k.id}">${t("apSend")}</button></div>`;
  return `<div class="apbox"><div class="apopen"><span><b>🔗 ${t("apWaiting")}</b><br><span class="cap muted">${fill(t("apSent"),esc(fmtAt(apIct(open.created))))} · ${open.views?fill(t("apViews"),open.views):t("apNotOpen")}</span></span>
    <span class="row-acts"><button type="button" class="btn small primary" data-act="ap-copy" data-id="${open.id}">${t("apCopy")}</button><a class="btn small" href="${esc(apURL(open))}" target="_blank" rel="noopener">${t("apOpen")}</a>
    <button type="button" class="btn small" data-act="ap-new" data-id="${k.id}">${t("apNew")}</button><button type="button" class="btn small" data-act="ap-stop" data-id="${open.id}">${t("apStop")}</button></span></div></div>`}
{const _sb=stageBlock;stageBlock=function(k){const h=_sb(k),b=apBox(k);if(!b)return h;
  const i=h.indexOf('<div class="revbtns">');return i<0?h.replace(/<\/section>\s*$/,b+"</section>"):h.slice(0,i)+b+h.slice(i)}}

/* client satisfaction: on the task, and for admins and managers on the client and the client list */
const rtStars=n=>`<span class="rtstars" role="img" aria-label="${n}/5">${"★".repeat(n)}${"☆".repeat(5-n)}</span>`;
const rtAvg=l=>(Math.round(l.reduce((a,r)=>a+r.n,0)/l.length*10)/10).toFixed(1);
const rtOfClient=id=>{const ids=new Set(tasks.filter(k=>k.client===id).map(k=>k.id));return ratings.filter(r=>ids.has(r.task))};
const rtLine=(r,title)=>`<li class="rtrow">${rtStars(r.n)} <b>${esc(r.name)}</b>${title?" · "+esc(title):""} <span class="muted">· ${esc(r.at?fmtAt(r.at):"")}</span>${r.note?`<p>“${esc(r.note)}”</p>`:""}</li>`;
function rtBox(k){const l=ratings.filter(r=>r.task===k.id);return l.length?`<section class="rtbox"><span class="lab">${t("rtTask")}</span><ul class="rtlist">${l.map(r=>rtLine(r)).join("")}</ul></section>`:""}
{const _sb=stageBlock;stageBlock=function(k){return _sb(k)+rtBox(k)}}
{const _co=cOverview;cOverview=function(c,mgr){const h=_co(c,mgr);if(!isMgr(me()))return h;
  const l=rtOfClient(c.id),title=r=>(tasks.find(k=>k.id===r.task)||{}).title||"";
  return h+`<section class="card rtcard"><h2>${t("rtH")}</h2>${l.length?`<p class="rtbig"><b class="num">${rtAvg(l)}</b> / 5 <span class="cap muted">· ${fill(t("rtCount"),l.length)}</span></p><ul class="rtlist">${l.slice(0,10).map(r=>rtLine(r,title(r))).join("")}</ul>`:`<p class="muted">${t("rtNone")}</p>`}</section>`}}
{const _vc=vClients;vClients=function(){let h=_vc();if(!isMgr(me())||!ratings.length)return h;
  h=h.replace(/(<button class="ccard" data-act="cl-open" data-id="([a-z0-9]+)">[\s\S]*?)(<\/button>)/g,(m,body,id,end)=>{const l=rtOfClient(id);return l.length?body+`<span class="cap muted"><span class="rtstars">★</span> ${rtAvg(l)} · ${fill(t("rtCount"),l.length)}</span>`+end:m});
  return h.replace('<div class="cbar2">',`<p class="rtall">${t("rtAll")}: <span class="rtstars">★</span> <b class="num">${rtAvg(ratings)}</b> / 5 <span class="cap muted">· ${fill(t("rtCount"),ratings.length)}</span></p><div class="cbar2">`)}}

/* make a link: choose files and links, write a message */
function dApLink(){const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const d=S.dlg.d,list=attachments.filter(a=>a.task===k.id);
  if(S.dlg.made){const a=aps.find(x=>x.id===S.dlg.made);const url=a?apURL(a):"";
    return `<h2>${t("apT")}</h2><p class="cap muted">${t("apReady")}</p><div class="aplink"><input type="text" readonly value="${esc(url)}" id="ap-url" aria-label="${t("apT")}"></div>
     <div class="acts"><a class="btn" href="https://t.me/share/url?url=${encodeURIComponent(url)}" target="_blank" rel="noopener">${t("apTg")}</a><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">${t("apOpen")}</a><button type="button" class="btn primary" data-act="ap-copy" data-id="${S.dlg.made}">${t("apCopy")}</button><button type="button" class="btn" data-act="close">${t("close")}</button></div>`}
  const ic=a=>a.kind==="image"?"🖼":a.kind==="video"?"🎬":a.kind==="link"?"🔗":"📄";
  return `<h2>${t("apT")}</h2><p class="cap muted">${t("apHelp")}</p><form data-form="aplink" class="stack" novalidate>
   <div class="stack" style="gap:4px"><span class="lab">${t("apPick")}</span>${list.length?`<div class="ppl">${list.map(a=>`<label class="c"><input type="checkbox" data-apit="${a.id}" ${d.items.includes(a.id)?"checked":""}> ${ic(a)} ${esc(a.name||a.url)}</label>`).join("")}</div>`:`<p class="cap muted">${t("apNoAtt")}</p>`}</div>
   <label class="f">${t("apMsg")}<textarea id="ap-msg" rows="3" maxlength="2000" placeholder="${t("apMsgPh")}">${esc(d.msg)}</textarea></label>
   ${apOf(k).some(a=>a.status==="open")?`<p class="cap muted">${t("apReplace")}</p>`:""}
   <p class="err" id="ap-err" role="alert" hidden></p>
   <div class="acts"><button type="button" class="btn" data-act="ap-back">${t("cancel")}</button><button class="btn primary">${t("apMake")}</button></div></form>`}

/* notifications */
{const _nt=nText;nText=function(n){if(n.kind!=="ap")return _nt(n);const p=n.p||{},tk=p.task&&tasks.find(k=>k.id===p.task),tt="<b>"+esc(tk?tk.title:"")+"</b>";
  return fill(t("tAp_"+(p.ev||"view")),esc(p.name||""),tt,esc(p.comment||""))+(p.failed?" · "+t("apFail"):"")}}

/* events */
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["ap-new","ap-copy","ap-stop","ap-back"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="ap-new"){const k=tasks.find(x=>x.id===b.dataset.id);if(!k)return;const prev=apOf(k)[0];
    S.dlg={type:"aplink",id:k.id,d:{items:attachments.filter(x=>x.task===k.id).map(x=>x.id),msg:prev?prev.msg:""}};render();return}
  if(a==="ap-back"){S.dlg={type:"task",id:S.dlg.id};render();return}
  if(a==="ap-copy"){const x=aps.find(z=>z.id===b.dataset.id);if(!x)return;copyText(apURL(x));return}
  if(a==="ap-stop"){if(!confirm(t("apStopQ")))return;b.disabled=true;try{await pb.send("/api/pc/ap/close",{method:"POST",body:{id:b.dataset.id}});await apLoad();render();toast(t("apStopped"))}catch(x){fail(x);b.disabled=false}return}
},true);
document.addEventListener("submit",async e=>{const f=e.target;if(!f.dataset||f.dataset.form!=="aplink")return;e.preventDefault();e.stopImmediatePropagation();
  const items=[...document.querySelectorAll(".dlg [data-apit]:checked")].map(c=>c.dataset.apit),msg=(document.getElementById("ap-msg")||{}).value||"";
  const er=document.getElementById("ap-err"),btn=f.querySelector(".primary");btn.disabled=true;
  try{const r=await pb.send("/api/pc/ap",{method:"POST",body:{task:S.dlg.id,items,msg:msg.trim()}});await apLoad();S.dlg.made=r.id;render()}
  catch(x){btn.disabled=false;er.textContent=(x&&x.response&&x.response.message)||t("error");er.hidden=false}},true);
