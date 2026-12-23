/* ---------- Captions and scripts: the words of a task, in Khmer and English ----------
   One record per caption or script (copies), loaded when the task or the list is opened. Anyone who can open the
   task writes them; a manager approves (POST /api/pc/copy) and an edit by the team after that needs approval again.
   No AI service is used: "Copy a prompt" only puts a ready question on the clipboard for any free AI chat. */
Object.assign(T.en,{cpT:"✍️ Captions & script",cpOpen:"Open",cpNone:"No caption or script yet.",cpAddCap:"+ Caption",cpAddScr:"+ Script",
  cp_caption:"Caption",cp_script:"Script",cpNew_caption:"New caption",cpNew_script:"New script",cpCount:"{a} captions · {b} scripts · {c} approved",
  cpLabel:"Name (e.g. Option A, Teaser)",cpPf:"For",cpAnyPf:"Any platform",cpKm:"Khmer",cpEn:"English",cpTags:"Hashtags",cpAddTags:"+ Client hashtags",cpNoTags:"No hashtags in this client's wiki yet.",
  cpChars:"{a} characters",cpOver:"{a} too long for {b}",cpTagOver:"{a} hashtags: {b} allows {c}",cpSecs:"about {a} to say",cpTarget:"target {a}",
  cpFromShots:"Fill from the shot list",cpNoShotText:"The shots have no dialogue or voice-over yet.",cpPrompt:"📋 Copy a prompt for an AI chat",cpPromptH:"Paste it into any AI chat, then paste the answer back here. Check the Khmer before using it.",
  cpCopyKm:"Copy Khmer",cpCopyEn:"Copy English",cpNeed:"Write something in Khmer or English.",cpSaved:"Saved",cpDeleted:"Deleted",cpDel:"Delete",cpEdit:"Edit",cpConflict:"Someone else changed this while you were writing. Copy what you need, or save again to replace theirs.",
  cpOkChip:"✅ Approved by {a}",cpWait:"Not approved",cpAsk:"Ask a manager to approve",cpAsked:"Managers were asked",cpApprove:"Approve",cpUndo:"Take approval back",cpOkH:"Changes by the team after approval need approval again.",
  cpBy:"Last edit: {a}",cpBack:"Back to the task",cpToMsg:"+ Add captions to the message",cpMsgLong:"Not everything fits in the message (2000 characters).",
  tCpAsk:"{a} asks you to approve the captions / script of {b}",tCpOk:"{a} approved a caption / script of {b}"});
Object.assign(T.km,{cpT:"✍️ Caption និងស្គ្រីប",cpOpen:"បើក",cpNone:"មិនទាន់មាន caption ឬស្គ្រីបទេ។",cpAddCap:"+ Caption",cpAddScr:"+ ស្គ្រីប",
  cp_caption:"Caption",cp_script:"ស្គ្រីប",cpNew_caption:"Caption ថ្មី",cpNew_script:"ស្គ្រីបថ្មី",cpCount:"caption {a} · ស្គ្រីប {b} · អនុម័តរួច {c}",
  cpLabel:"ឈ្មោះ (ឧ. ជម្រើស A)",cpPf:"សម្រាប់",cpAnyPf:"គ្រប់បណ្តាញ",cpKm:"ខ្មែរ",cpEn:"អង់គ្លេស",cpTags:"Hashtag",cpAddTags:"+ Hashtag របស់អតិថិជន",cpNoTags:"មិនទាន់មាន hashtag ក្នុងវិគីរបស់អតិថិជននេះទេ។",
  cpChars:"{a} តួអក្សរ",cpOver:"លើស {a} តួសម្រាប់ {b}",cpTagOver:"hashtag {a}៖ {b} អនុញ្ញាតតែ {c}",cpSecs:"និយាយប្រហែល {a}",cpTarget:"គោលដៅ {a}",
  cpFromShots:"យកពីបញ្ជីការថត",cpNoShotText:"ការថតមិនទាន់មានសន្ទនា ឬសំឡេងនិទានទេ។",cpPrompt:"📋 ចម្លងសំណួរសម្រាប់ AI chat",cpPromptH:"បិទភ្ជាប់ក្នុង AI chat ណាមួយ រួចបិទភ្ជាប់ចម្លើយមកវិញ។ សូមពិនិត្យភាសាខ្មែរមុនប្រើ។",
  cpCopyKm:"ចម្លងខ្មែរ",cpCopyEn:"ចម្លងអង់គ្លេស",cpNeed:"សូមសរសេរជាខ្មែរ ឬអង់គ្លេស។",cpSaved:"បានរក្សាទុក",cpDeleted:"បានលុប",cpDel:"លុប",cpEdit:"កែ",cpConflict:"អ្នកផ្សេងបានកែអត្ថបទនេះពេលអ្នកកំពុងសរសេរ។ ចម្លងអ្វីដែលអ្នកត្រូវការ ឬចុចរក្សាទុកម្តងទៀតដើម្បីជំនួស។",
  cpOkChip:"✅ អនុម័តដោយ {a}",cpWait:"មិនទាន់អនុម័ត",cpAsk:"សុំអ្នកគ្រប់គ្រងអនុម័ត",cpAsked:"បានសុំអ្នកគ្រប់គ្រងហើយ",cpApprove:"អនុម័ត",cpUndo:"ដកការអនុម័តវិញ",cpOkH:"ការកែប្រែដោយក្រុមក្រោយការអនុម័ត ត្រូវការអនុម័តម្តងទៀត។",
  cpBy:"កែចុងក្រោយ៖ {a}",cpBack:"ត្រឡប់ទៅភារកិច្ច",cpToMsg:"+ បន្ថែម caption ទៅក្នុងសារ",cpMsgLong:"មិនអាចដាក់ទាំងអស់ក្នុងសារបានទេ (២០០០ តួ)។",
  tCpAsk:"{a} សុំឱ្យអ្នកអនុម័ត caption / ស្គ្រីបនៃ {b}",tCpOk:"{a} បានអនុម័ត caption / ស្គ្រីបនៃ {b}"});
BLOCKING.push("cpyed");

/* what each platform allows in one post (characters, hashtags) */
const CP_LIMIT={facebook:{chars:63206},instagram:{chars:2200,tags:5},tiktok:{chars:4000},telegram:{chars:4096}};
const copiesBy={},cpLoading=new Set();
const mapCopy=r=>({id:r.id,task:r.task,kind:r.kind,label:r.label||"",platform:r.platform||"",km:r.km||"",en:r.en||"",tags:r.tags||"",by:r.by,edited:r.edited_by||"",okBy:r.ok_by||"",okAt:r.ok_at||"",updated:r.updated});
async function cpLoad(tid){if(!tid||cpLoading.has(tid))return;cpLoading.add(tid);
  try{const r=await pb.collection("copies").getFullList({filter:`task="${tid}"`,sort:"created"});copiesBy[tid]=r.map(mapCopy)}catch(e){copiesBy[tid]=copiesBy[tid]||[]}
  cpLoading.delete(tid);if(S.dlg){if(S.dlg.type!=="cpyed")rerenderKeep()}else render()}
const cpTags=s=>(String(s).match(/#[^\s#,]+/g)||[]);
const cpFull=(c,lang)=>[c[lang].trim(),c.tags.trim()].filter(Boolean).join("\n\n");
const cpName=(c,list)=>c.label||t("cp_"+c.kind)+" "+(list.filter(x=>x.kind===c.kind).indexOf(c)+1);
const cpChip=c=>c.okAt?`<span class="chip done">${fill(t("cpOkChip"),esc((U(c.okBy)||{name:"?"}).name))}</span>`:`<span class="chip todo">${t("cpWait")}</span>`;
/* spoken length: English about 2.5 words a second, Khmer about 3 of the browser's word pieces */
function cpWords(s){if(!s.trim())return 0;if(window.Intl&&Intl.Segmenter)return [...new Intl.Segmenter("km",{granularity:"word"}).segment(s)].filter(x=>x.isWordLike).length;return s.trim().split(/\s+/).length}
const cpSeconds=(s,lang)=>Math.round(cpWords(s)/(lang==="km"?3:2.5));
function cpMeter(kind,pf,text,tags,lang,target){const full=[text.trim(),tags.trim()].filter(Boolean).join("\n\n"),n=[...full].length;
  if(kind==="script"){const s=cpSeconds(text,lang);return text.trim()?`<span class="${target&&s>target?"late":""}">${fill(t("cpSecs"),secs(s))}${target?" · "+fill(t("cpTarget"),secs(target)):""}</span>`:""}
  const l=CP_LIMIT[pf];return l&&n>l.chars?`<span class="late">${n} · ${fill(t("cpOver"),n-l.chars,t("pf_"+pf))}</span>`:n?fill(t("cpChars"),n):""}
function cpTagWarn(pf,km,en,tags){const l=CP_LIMIT[pf];if(!l||!l.tags)return "";const n=Math.max(cpTags(km+" "+tags).length,cpTags(en+" "+tags).length);
  return n>l.tags?fill(t("cpTagOver"),n,t("pf_"+pf),l.tags):""}

/* ---------- in the task window ---------- */
function copySection(k){if(!copiesBy[k.id])cpLoad(k.id);const list=copiesBy[k.id];
  const sum=!list?`<p class="muted cap">…</p>`:list.length?`<p class="cap muted">${fill(t("cpCount"),list.filter(c=>c.kind==="caption").length,list.filter(c=>c.kind==="script").length,list.filter(c=>c.okAt).length)}</p>`:`<p class="cap muted">${t("cpNone")}</p>`;
  return `<div class="stack cpsec" style="gap:6px"><span class="lab">${t("cpT")}</span>${sum}
   <div class="row-acts">${list&&list.length?`<button type="button" class="btn small" data-act="cp-open" data-id="${k.id}">${t("cpOpen")}</button>`:""}<button type="button" class="btn small" data-act="cp-new" data-v="caption" data-id="${k.id}">${t("cpAddCap")}</button><button type="button" class="btn small" data-act="cp-new" data-v="script" data-id="${k.id}">${t("cpAddScr")}</button></div></div>`}
{const _db=descBlock;descBlock=function(k){const h=_db(k);return S.dlg&&S.dlg.type==="task"&&!S.dlg.editing?h+copySection(k):h}}

/* ---------- all texts of one task ---------- */
function cpCard(k,c,list){const m=isTaskMgr(me()),who=U(c.edited||c.by);
  const lang=l=>c[l].trim()?`<div class="cptext"><span class="cap muted">${t(l==="km"?"cpKm":"cpEn")} · ${cpMeter(c.kind,c.platform,c[l],c.kind==="caption"?c.tags:"",l,c.kind==="script"?k.sbTarget:0)}</span><div>${esc(c[l])}</div>
    <button type="button" class="btn small" data-act="cp-copy" data-id="${c.id}" data-v="${l}">${t(l==="km"?"cpCopyKm":"cpCopyEn")}</button></div>`:"";
  const warn=c.kind==="caption"?cpTagWarn(c.platform,c.km,c.en,c.tags):"";
  return `<div class="cpcard"><div class="gearhead"><span><b>${esc(cpName(c,list))}</b> <span class="cap muted">${t("cp_"+c.kind)}${c.platform?" · "+t("pf_"+c.platform):""}</span></span>${cpChip(c)}</div>
   ${lang("km")}${lang("en")}${c.tags?`<p class="cap cptags">${esc(c.tags)}</p>`:""}${warn?`<p class="cap late">${warn}</p>`:""}
   <div class="row-acts"><button type="button" class="btn small" data-act="cp-edit" data-id="${c.id}">${t("cpEdit")}</button>
    ${m?(c.okAt?`<button type="button" class="btn small" data-act="cp-ok" data-v="undo" data-id="${c.id}">${t("cpUndo")}</button>`:`<button type="button" class="btn small primary" data-act="cp-ok" data-v="ok" data-id="${c.id}">${t("cpApprove")}</button>`):""}
    <span class="cap muted">${who?fill(t("cpBy"),esc(who.name)):""}</span></div></div>`}
function dCopy(){const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const list=copiesBy[k.id];if(!list)cpLoad(k.id);
  return `<h2>${t("cpT")}</h2><p><b>${esc(k.title)}</b>${k.client?` <span class="cap muted">· ${esc(C(k.client))}</span>`:""}</p>
   ${!list?`<p class="muted">…</p>`:list.length?`<div class="stack" style="gap:12px">${list.map(c=>cpCard(k,c,list)).join("")}</div><p class="cap muted">${t("cpOkH")}</p>`:`<p class="muted">${t("cpNone")}</p>`}
   <div class="row-acts"><button type="button" class="btn small primary" data-act="cp-new" data-v="caption" data-id="${k.id}">${t("cpAddCap")}</button><button type="button" class="btn small primary" data-act="cp-new" data-v="script" data-id="${k.id}">${t("cpAddScr")}</button>
    ${!isTaskMgr(me())&&list&&list.some(c=>!c.okAt)?`<button type="button" class="btn small" data-act="cp-ask" data-id="${k.id}">${t("cpAsk")}</button>`:""}</div>
   <div class="acts"><button type="button" class="btn" data-act="cp-back">${t("cpBack")}</button></div>`}

/* ---------- write one ---------- */
function dCopyEd(){const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const c=S.dlg.item,kind=S.dlg.kind,cap=kind==="caption";
  const area=(l)=>`<label class="f">${t(l==="km"?"cpKm":"cpEn")}<textarea id="cp-${l}" rows="${cap?4:8}" maxlength="20000" lang="${l}">${esc(c?c[l]:"")}</textarea><span class="cap muted" id="cp-m-${l}">${cpMeter(kind,c?c.platform:S.dlg.pf,c?c[l]:"",c&&cap?c.tags:"",l,cap?0:k.sbTarget)}</span></label>`;
  const pf=c?c.platform:S.dlg.pf;
  return `<h2>${c?t("cp_"+kind):t("cpNew_"+kind)}</h2><p class="cap muted">${esc(k.title)}</p>
   <form data-form="copy" class="stack" novalidate>
   <div class="two"><label class="f">${t("cpLabel")}<input type="text" id="cp-label" maxlength="80" autocomplete="off" value="${esc(c?c.label:"")}"></label>
    <label class="f">${t("cpPf")}<select id="cp-pf"><option value="">${t("cpAnyPf")}</option>${PLATFORMS.map(p=>`<option value="${p}" ${pf===p?"selected":""}>${t("pf_"+p)}</option>`).join("")}</select></label></div>
   <div class="row-acts">${!cap&&shHasShoot(k)?`<button type="button" class="btn small" data-act="cp-shots">${t("cpFromShots")}</button>`:""}<button type="button" class="btn small" data-act="cp-prompt">${t("cpPrompt")}</button></div>
   <p class="cap muted">${t("cpPromptH")}</p>
   ${area("km")}${area("en")}
   ${cap?`<label class="f">${t("cpTags")}<input type="text" id="cp-tags" maxlength="1000" autocomplete="off" value="${esc(c?c.tags:"")}"><span class="cap late" id="cp-m-tags">${c?cpTagWarn(c.platform,c.km,c.en,c.tags):""}</span></label>
    ${k.client?`<button type="button" class="btn small" data-act="cp-addtags" style="align-self:flex-start">${t("cpAddTags")}</button>`:""}`:""}
   <p class="err" id="cp-err" role="alert" hidden></p>
   <div class="acts">${c?`<button type="button" class="btn ${S.arm==="cp"?"danger":""}" data-act="cp-del">${S.arm==="cp"?t("confirmDel"):t("cpDel")}</button>`:""}<button type="button" class="btn" data-act="cp-cancel">${t("cancel")}</button><button class="btn primary">${t("saveT")}</button></div></form>`}
function cpMeters(){if(!S.dlg||S.dlg.type!=="cpyed")return;const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return;const kind=S.dlg.kind,pf=val("cp-pf"),tags=val("cp-tags");
  for(const l of ["km","en"]){const m=document.getElementById("cp-m-"+l);if(m)m.innerHTML=cpMeter(kind,pf,val("cp-"+l),kind==="caption"?tags:"",l,kind==="script"?k.sbTarget:0)}
  const w=document.getElementById("cp-m-tags");if(w)w.textContent=cpTagWarn(pf,val("cp-km"),val("cp-en"),tags)}
document.addEventListener("input",e=>{if(/^cp-/.test(e.target.id))cpMeters()});
document.addEventListener("change",e=>{if(e.target.id==="cp-pf")cpMeters()});
const cpSet=(id,v)=>{const el=document.getElementById(id);if(!el)return;el.value=v;el.dispatchEvent(new Event("input",{bubbles:true}))};
const cpWikiText=(cid,section)=>wiki.filter(w=>w.client===cid&&w.section===section).map(w=>plainText(w.body)).join("\n").trim();
function cpPromptText(k){const kind=S.dlg.kind,pf=val("cp-pf"),l=CP_LIMIT[pf],brief=(k.desc||plainText(k.body||"")).trim().slice(0,2000),tone=k.client?cpWikiText(k.client,"tone").slice(0,1500):"",draft=[val("cp-km"),val("cp-en")].filter(Boolean).join("\n---\n").slice(0,3000);
  return [kind==="caption"?`Write 3 social media caption options${pf?" for "+T.en["pf_"+pf]:""}, each in Khmer and in English.`:`Write a short video script${pf?" for "+T.en["pf_"+pf]:""} in Khmer and in English${k.sbTarget?`, about ${k.sbTarget} seconds long`:""}.`,
    "Write natural, everyday Khmer as a Cambodian would say it, not a word-for-word translation.",
    k.client?"Client: "+C(k.client):"","Job: "+k.title,brief?"Brief:\n"+brief:"",tone?"Client's tone of voice:\n"+tone:"",
    kind==="caption"&&l&&l.tags?`Use at most ${l.tags} hashtags.`:"",draft?"Our draft so far, improve it:\n"+draft:""].filter(Boolean).join("\n\n")}

/* ---------- send the captions to the client with the approval link ---------- */
{const _d=dApLink;dApLink=function(){const h=_d();if(S.dlg.made)return h;const list=copiesBy[S.dlg.id];if(!list){cpLoad(S.dlg.id);return h}
  return list.some(c=>c.kind==="caption")?h.replace('<p class="err" id="ap-err"','<button type="button" class="btn small" data-act="cp-tomsg" style="align-self:flex-start">'+t("cpToMsg")+'</button><p class="err" id="ap-err"'):h}}

/* ---------- notifications ---------- */
{const _nt=nText;nText=function(n){if(n.kind!=="cpask"&&n.kind!=="cpok")return _nt(n);const p=n.p||{},tk=p.task&&tasks.find(k=>k.id===p.task);
  return fill(t(n.kind==="cpask"?"tCpAsk":"tCpOk"),p.by?esc((U(p.by)||{name:""}).name):"","<b>"+esc(tk?tk.title:"")+"</b>")}}

/* ---------- actions ---------- */
const cpFind=id=>(copiesBy[S.dlg&&S.dlg.id]||[]).find(c=>c.id===id);
function cpShowList(tid){S.arm=null;dlgDirty=false;S.dlg={type:"cpy",id:tid};render();cpLoad(tid)}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;if(!a.startsWith("cp-"))return;
  e.preventDefault();e.stopImmediatePropagation();const id=b.dataset.id;
  if(a==="cp-open"){cpShowList(id);return}
  if(a==="cp-back"){S.dlg={type:"task",id:S.dlg.id};render();return}
  if(a==="cp-new"){const k=tasks.find(x=>x.id===id),pf=b.dataset.v==="caption"&&(k.platforms||[]).length===1?k.platforms[0]:"";S.arm=null;S.dlg={type:"cpyed",id,kind:b.dataset.v,item:null,pf,from:S.dlg.type};render();return}
  if(a==="cp-edit"){const c=cpFind(id);if(!c)return;S.arm=null;S.dlg={type:"cpyed",id:c.task,kind:c.kind,item:c,from:"cpy"};render();return}
  if(a==="cp-cancel"){if(S.dlg.from==="task"){dlgDirty=false;S.dlg={type:"task",id:S.dlg.id};render()}else cpShowList(S.dlg.id);return}
  if(a==="cp-copy"){const c=cpFind(id);if(c)copyText(cpFull(c,b.dataset.v));return}
  if(a==="cp-prompt"){const k=tasks.find(x=>x.id===S.dlg.id);if(k)copyText(cpPromptText(k));return}
  if(a==="cp-addtags"){const k=tasks.find(x=>x.id===S.dlg.id),have=cpTags(val("cp-tags")),add=[...new Set(cpTags(cpWikiText(k.client,"hashtags")))].filter(x=>!have.includes(x));
    if(!add.length&&!have.length){toast(t("cpNoTags"));return}cpSet("cp-tags",have.concat(add).join(" "));return}
  if(a==="cp-shots"){const k=tasks.find(x=>x.id===S.dlg.id);b.disabled=true;await loadShots(k.id,true);b.disabled=false;
    const lines=(shotsBy[k.id]||[]).map(s=>s.audio.trim()).filter(Boolean);if(!lines.length){toast(t("cpNoShotText"));return}
    const by={km:lines.filter(s=>/[\u1780-\u17FF]/.test(s)),en:lines.filter(s=>!/[\u1780-\u17FF]/.test(s))};
    for(const l of ["km","en"])if(by[l].length){const cur=val("cp-"+l);cpSet("cp-"+l,(cur?cur+"\n":"")+by[l].join("\n"))}return}
  if(a==="cp-tomsg"){const list=copiesBy[S.dlg.id]||[],caps=list.filter(c=>c.kind==="caption"),use=caps.some(c=>c.okAt)?caps.filter(c=>c.okAt):caps;
    const el=document.getElementById("ap-msg");const add=use.map(c=>cpName(c,list)+(c.platform?" ("+t("pf_"+c.platform)+")":"")+"\n"+[c.km.trim(),c.en.trim(),c.tags.trim()].filter(Boolean).join("\n\n")).join("\n\n———\n\n");
    const all=[el.value.trim(),add].filter(Boolean).join("\n\n");if(all.length>2000)toast(t("cpMsgLong"));cpSet("ap-msg",all.slice(0,2000));S.dlg.d.msg=el.value;b.disabled=true;return}
  if(a==="cp-ask"){b.disabled=true;try{await pb.send("/api/pc/copy",{method:"POST",body:{action:"ask",task:id}});toast(t("cpAsked"))}catch(x){fail(x);b.disabled=false}return}
  if(a==="cp-ok"){b.disabled=true;try{await pb.send("/api/pc/copy",{method:"POST",body:{action:b.dataset.v,id}});await cpLoad(S.dlg.id)}catch(x){fail(x);b.disabled=false}return}
  if(a==="cp-del"){if(S.arm!=="cp"){S.arm="cp";b.textContent=t("confirmDel");b.classList.add("danger");return}
    const tid=S.dlg.id,cid=S.dlg.item.id;b.disabled=true;try{await pb.collection("copies").delete(cid);delete copiesBy[tid];cpShowList(tid);toast(t("cpDeleted"))}catch(x){fail(x);b.disabled=false}return}
},true);
document.addEventListener("submit",async e=>{const f=e.target;if(!f.dataset||f.dataset.form!=="copy")return;e.preventDefault();e.stopImmediatePropagation();
  const d=S.dlg,er=document.getElementById("cp-err"),btn=f.querySelector(".primary"),say=m=>{er.textContent=m;er.hidden=false;btn.disabled=false};
  const o={label:val("cp-label"),platform:val("cp-pf"),km:val("cp-km"),en:val("cp-en"),tags:val("cp-tags")};
  if(!o.km&&!o.en){say(t("cpNeed"));return}
  btn.disabled=true;
  try{if(d.item){const now=await pb.collection("copies").getOne(d.item.id);
      if(now.updated!==d.item.updated){d.item.updated=now.updated;say(t("cpConflict"));return}
      await pb.collection("copies").update(d.item.id,o)}
    else await pb.collection("copies").create(Object.assign(o,{task:d.id,kind:d.kind,by:S.me}));
    delete copiesBy[d.id];cpShowList(d.id);toast(t("cpSaved"))}
  catch(x){say((x&&x.response&&x.response.message)||t("error"))}},true);
