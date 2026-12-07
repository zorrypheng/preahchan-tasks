/* ---------- Sharing a task's description: team / public links, expiry, version history, the shared page ---------- */
Object.assign(T.en,{shareB:"Share",sharedB:"Shared",shareT:"Share description",teamAcc:"Team access (people logged in to the app)",tOnly:"Only people on this task",tView:"Whole team can view",tEdit:"Whole team can edit",
  pubAcc:"Public link (no login needed)",pOff:"Off",pView:"Anyone with the link can view",pEdit:"Anyone with the link can edit",expT:"Link works until",expNever:"No end date",exp7:"7 days from today",exp30:"30 days from today",expKeep:"Until {a}",
  linkT:"Link",copyLink:"Copy link",copied:"Link copied",newLink:"Make a new link",newLinkH:"The old link stops working.",shareSaved:"Sharing saved",shareOff:"Sharing is off. Only people on this task can open the description.",
  shareNoRight:"Only the task's creator or a manager can change sharing.",shareOnlyDesc:"Only the title and description are shared. Files, hours and comments stay private.",histB:"History",histT:"Description history",
  vEarlier:"Before history started",vRestore:"Restore",vRestored:"Version restored",vNone:"No saved versions yet. A version is kept each time the description is saved.",vVia_link:"public link",vVia_team:"team link",vCur:"Current",vShow:"Show",vHide:"Hide",
  docGone:"This link isn't shared, or it has expired.",docName:"Your name",docNameH:"So the team knows who made the change.",docNameReq:"Please type your name.",docSave:"Save",docSaved:"Saved",docOpenApp:"Open in the app",
  docLogin:"Log in",docViewOnly:"View only",docCanEdit:"You can edit this",docLoading:"Loading…",docUnsaved:"You have changes that aren't saved.",tDocEdit:"{a} edited the description of {b} through the shared link.",backTask:"Back to the task"});
Object.assign(T.km,{shareB:"ចែករំលែក",sharedB:"បានចែករំលែក",shareT:"ចែករំលែកការពិពណ៌នា",teamAcc:"សិទ្ធិក្រុម (អ្នកដែលបានចូលកម្មវិធី)",tOnly:"តែអ្នកក្នុងភារកិច្ចនេះ",tView:"ក្រុមទាំងមូលអាចមើល",tEdit:"ក្រុមទាំងមូលអាចកែ",
  pubAcc:"តំណសាធារណៈ (មិនចាំបាច់ចូល)",pOff:"បិទ",pView:"អ្នកមានតំណអាចមើល",pEdit:"អ្នកមានតំណអាចកែ",expT:"តំណប្រើបានរហូតដល់",expNever:"គ្មានថ្ងៃផុតកំណត់",exp7:"7 ថ្ងៃពីថ្ងៃនេះ",exp30:"30 ថ្ងៃពីថ្ងៃនេះ",expKeep:"រហូតដល់ {a}",
  linkT:"តំណ",copyLink:"ចម្លងតំណ",copied:"បានចម្លងតំណ",newLink:"បង្កើតតំណថ្មី",newLinkH:"តំណចាស់នឹងលែងប្រើបាន។",shareSaved:"បានរក្សាទុកការចែករំលែក",shareOff:"ការចែករំលែកបានបិទ។ មានតែអ្នកក្នុងភារកិច្ចនេះទេដែលអាចបើកការពិពណ៌នា។",
  shareNoRight:"មានតែអ្នកបង្កើតភារកិច្ច ឬអ្នកគ្រប់គ្រងប៉ុណ្ណោះដែលអាចប្តូរការចែករំលែក។",shareOnlyDesc:"ចែករំលែកតែចំណងជើង និងការពិពណ៌នាប៉ុណ្ណោះ។ ឯកសារ ម៉ោង និងមតិយោបល់ នៅតែឯកជន។",histB:"ប្រវត្តិ",histT:"ប្រវត្តិការពិពណ៌នា",
  vEarlier:"មុនពេលចាប់ផ្តើមប្រវត្តិ",vRestore:"ស្តារ",vRestored:"បានស្តារកំណែ",vNone:"មិនទាន់មានកំណែនៅឡើយ។ កំណែនីមួយៗត្រូវបានរក្សាទុករាល់ពេលរក្សាទុកការពិពណ៌នា។",vVia_link:"តំណសាធារណៈ",vVia_team:"តំណក្រុម",vCur:"បច្ចុប្បន្ន",vShow:"បង្ហាញ",vHide:"លាក់",
  docGone:"តំណនេះមិនត្រូវបានចែករំលែក ឬផុតកំណត់ហើយ។",docName:"ឈ្មោះរបស់អ្នក",docNameH:"ដើម្បីឱ្យក្រុមដឹងថាអ្នកណាបានកែ។",docNameReq:"សូមវាយឈ្មោះរបស់អ្នក។",docSave:"រក្សាទុក",docSaved:"បានរក្សាទុក",docOpenApp:"បើកក្នុងកម្មវិធី",
  docLogin:"ចូល",docViewOnly:"មើលប៉ុណ្ណោះ",docCanEdit:"អ្នកអាចកែបាន",docLoading:"កំពុងផ្ទុក…",docUnsaved:"អ្នកមានការផ្លាស់ប្តូរដែលមិនទាន់រក្សាទុក។",tDocEdit:"{a} បានកែការពិពណ៌នានៃ {b} តាមតំណដែលបានចែករំលែក។",backTask:"ត្រឡប់ទៅភារកិច្ច"});

const canShareK=k=>!!k&&(isTaskMgr(me())||k.by===S.me);
const shareOn=k=>!!k&&!!k.shareToken&&!!(k.shareTeam||k.sharePublic)&&!(k.shareExp&&k.shareExp<TODAY);
const docUrl=tok=>location.origin+location.pathname+"#doc="+tok;
function docShareBtns(k){
  if(!k)return "";
  const on=shareOn(k),share=canShareK(k)||on?`<button class="btn small ${on?"shared":""}" data-act="ds-open">${on?"🔗 "+t("sharedB"):t("shareB")}</button>`:"";
  return `${share}<button class="btn small" data-act="dh-open">${t("histB")}</button>`;
}
function copyText(s){const done=()=>toast(t("copied"));
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(done,()=>fallback());}else fallback();
  function fallback(){const el=document.getElementById("ds-url");if(el){el.select();try{document.execCommand("copy");done()}catch(e){}}}}

/* ---------- Share dialog ---------- */
function dDocShare(){
  const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  const can=canShareK(k),d=S.dlg.draft||(S.dlg.draft={team:k.shareTeam||"",pub:k.sharePublic||"",exp:k.shareExp?"keep":""});
  const opt=(v,cur,l)=>`<option value="${v}" ${v===cur?"selected":""}>${l}</option>`;
  const on=shareOn(k);
  return `<h2>${t("shareT")}</h2><p><b>${esc(k.title)}</b><br><span class="cap muted">${t("shareOnlyDesc")}</span></p>
   <div class="stack">
    <label class="f">${t("teamAcc")}<select id="ds-team" data-ds="team" ${can?"":"disabled"}>${opt("",d.team,t("tOnly"))}${opt("view",d.team,t("tView"))}${opt("edit",d.team,t("tEdit"))}</select></label>
    <label class="f">${t("pubAcc")}<select id="ds-pub" data-ds="pub" ${can?"":"disabled"}>${opt("",d.pub,t("pOff"))}${opt("view",d.pub,t("pView"))}${opt("edit",d.pub,t("pEdit"))}</select></label>
    <label class="f">${t("expT")}<select id="ds-exp" data-ds="exp" ${can?"":"disabled"}>${opt("",d.exp,t("expNever"))}${k.shareExp?opt("keep",d.exp,fill(t("expKeep"),fmt(k.shareExp))):""}${opt("7",d.exp,t("exp7"))}${opt("30",d.exp,t("exp30"))}</select></label>
    ${can?"":`<p class="note-hint">${t("shareNoRight")}</p>`}
    ${on?`<label class="f">${t("linkT")}<input type="text" id="ds-url" readonly value="${esc(docUrl(k.shareToken))}"></label>
      <div class="row-acts"><button type="button" class="btn small primary" data-act="ds-copy">${t("copyLink")}</button>${can?`<button type="button" class="btn small" data-act="ds-new" title="${t("newLinkH")}">${t("newLink")}</button>`:""}</div>
      ${can?`<p class="note-hint">${t("newLinkH")}</p>`:""}`:`<p class="muted">${t("shareOff")}</p>`}
    <p class="err" id="ds-err" role="alert" hidden></p>
    <div class="acts"><button type="button" class="btn" data-act="ds-back">${t("backTask")}</button>${can?`<button type="button" class="btn primary" data-act="ds-save">${t("saveT")}</button>`:""}</div>
   </div>`;
}
async function docShareSave(newLink){
  const k=tasks.find(x=>x.id===S.dlg.id),d=S.dlg.draft||{};
  const exp=d.exp==="keep"?k.shareExp:d.exp?iso(addDays(new Date(TODAY+"T00:00:00"),+d.exp)):"";
  try{const r=await pb.send("/api/pc/doc-share",{method:"POST",body:{task:k.id,team:d.team,public:d.pub,exp,newLink:!!newLink}});
    k.shareToken=r.token;k.shareTeam=r.team;k.sharePublic=r.public;k.shareExp=r.exp;S.dlg.draft=null;render();toast(t("shareSaved"))}
  catch(e){const er=document.getElementById("ds-err");if(er){er.textContent=(e&&e.response&&e.response.message)||t("error");er.hidden=false}}
}

/* ---------- History dialog ---------- */
function dDocHist(){
  const k=tasks.find(x=>x.id===S.dlg.id);if(!k)return `<button class="btn" data-act="close">${t("close")}</button>`;
  if(!S.dlg.vers){docLoadVers();return `<h2>${t("histT")}</h2><p class="muted">${t("docLoading")}</p>`}
  const vs=S.dlg.vers;
  const who=v=>v.via==="earlier"?t("vEarlier"):`${esc(v.by_name||((U(v.by_user)||{}).name)||"?")}${v.via==="link"||v.via==="team"?` · <span class="cap">${t("vVia_"+v.via)}</span>`:""}`;
  return `<h2>${t("histT")}</h2><p><b>${esc(k.title)}</b></p>
   <div class="rows">${vs.length?vs.map((v,i)=>`<div class="dvrow"><div class="dvhead"><span><b>${who(v)}</b><br><span class="cap muted num">${v.at?esc(fmtAt(v.at)):""}</span></span>
      <span class="row-acts">${i===0?`<span class="chip done">${t("vCur")}</span>`:`<button class="btn small" data-act="dv-restore" data-i="${i}">${t("vRestore")}</button>`}<button class="btn small" data-act="dv-show" data-i="${i}">${S.dlg.open===i?t("vHide"):t("vShow")}</button></span></div>
      ${S.dlg.open===i?`<div class="dvbody rtview">${cleanHTML(v.body)||`<p class="muted">–</p>`}</div>`:`<p class="cap muted dvsnip">${esc(plainText(v.body).slice(0,140))}</p>`}</div>`).join(""):`<p class="empty" style="border:0">${t("vNone")}</p>`}</div>
   <div class="acts"><button type="button" class="btn" data-act="ds-back">${t("backTask")}</button></div>`;
}
async function docLoadVers(){const id=S.dlg&&S.dlg.id;
  try{const r=await pb.collection("doc_versions").getFullList({filter:`task="${id}"`,sort:"-created"});if(S.dlg&&S.dlg.id===id&&S.dlg.type==="dochist"){S.dlg.vers=r.map(x=>({id:x.id,body:x.body||"",by_user:x.by_user||"",by_name:x.by_name||"",via:x.via||"app",at:x.via==="earlier"?"":(x.at||locStamp(x.created)),c:x.created||""})).sort((a,b)=>(a.via==="earlier")-(b.via==="earlier")||b.c.localeCompare(a.c)||b.at.localeCompare(a.at));render()}}
  catch(e){if(S.dlg&&S.dlg.type==="dochist"){S.dlg.vers=[];render()}}}

document.addEventListener("click",async e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(!["ds-open","dh-open","ds-back","ds-save","ds-new","ds-copy","dv-show","dv-restore","doc-save","doc-app","doc-login"].includes(a))return;e.preventDefault();e.stopImmediatePropagation();
  if(a==="ds-open"){S.dlg={type:"docshare",id:S.dlg.id};render();return}
  if(a==="dh-open"){S.dlg={type:"dochist",id:S.dlg.id};render();return}
  if(a==="ds-back"){S.dlg={type:"task",id:S.dlg.id};render();return}
  if(a==="ds-save"){docShareSave(false);return}
  if(a==="ds-new"){if(!confirm(t("newLinkH")))return;docShareSave(true);return}
  if(a==="ds-copy"){const k=tasks.find(x=>x.id===S.dlg.id);if(k)copyText(docUrl(k.shareToken));return}
  if(a==="dv-show"){const i=+b.dataset.i;S.dlg.open=S.dlg.open===i?null:i;render();return}
  if(a==="dv-restore"){const v=S.dlg.vers[+b.dataset.i],id=S.dlg.id;b.disabled=true;
    try{const html=cleanHTML(v.body);await pb.collection("tasks").update(id,{body:html,desc:plainText(html).slice(0,2000)});const k=tasks.find(x=>x.id===id);if(k)k.body=html;
      S.dlg={type:"dochist",id};render();toast(t("vRestored"))}catch(err){b.disabled=false;fail(err)}return}
  if(a==="doc-save"){docSave(b);return}
  if(a==="doc-app"){const id=S.docData&&S.docData.id;docLeave();if(S.me&&id){S.dlg={type:"task",id}}render();return}
  if(a==="doc-login"){docLeave();render();return}
},true);
document.addEventListener("change",e=>{const el=e.target;if(!el.dataset||!el.dataset.ds||!S.dlg||S.dlg.type!=="docshare")return;e.stopImmediatePropagation();S.dlg.draft=S.dlg.draft||{};S.dlg.draft[el.dataset.ds]=el.value},true);

/* ---------- The shared page (#doc=TOKEN), with or without login ---------- */
Object.assign(S,{doc:"",docData:null,docErr:"",docDirty:false});
function docTokenFromHash(){const m=/^#doc=([A-Za-z0-9]{20,64})$/.exec(location.hash||"");return m?m[1]:""}
function docLeave(){S.doc="";S.docData=null;S.docErr="";S.docDirty=false;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){location.hash=""}}
async function docLoad(){const tok=S.doc;if(!tok)return;
  try{const r=await pb.send("/api/pc/doc/"+tok,{method:"GET"});if(S.doc!==tok)return;S.docData=r;S.docErr="";S.docDirty=false}
  catch(e){if(S.doc!==tok)return;S.docData=null;S.docErr=t("docGone")}
  render();
}
function vDocPage(){
  const d=S.docData,logged=!!(pb.authStore.isValid&&pb.authStore.record&&pb.authStore.record.collectionName==="users");
  let name="";try{name=localStorage.getItem("pc_doc_name")||""}catch(e){}
  const head=`<header class="dochead"><img src="${LOGO}" alt="Preahchan" class="doclogo"><span class="row-acts">${S.me&&d&&d.full?`<button class="btn small" data-act="doc-app">${t("docOpenApp")}</button>`:""}${!logged?`<button class="btn small" data-act="doc-login">${t("docLogin")}</button>`:""}</span></header>`;
  if(!d)return `<div class="docpage">${head}<main class="docmain"><p class="${S.docErr?"empty":"muted"}">${S.docErr||t("docLoading")}</p></main></div>`;
  const edit=d.mode==="edit";
  return `<div class="docpage">${head}<main class="docmain">
   ${d.client?`<p class="eyebrow">${esc(d.client)}</p>`:""}<h1>${esc(d.title)}</h1>
   <p><span class="chip ${edit?"doing":""}">${edit?t("docCanEdit"):t("docViewOnly")}</span></p>
   ${edit?`${rtEditor("doc-body",d.body)}
     ${!logged?`<label class="f">${t("docName")}<input type="text" id="doc-name" maxlength="60" autocomplete="name" value="${esc(name)}"><span class="note-hint">${t("docNameH")}</span></label>`:""}
     <p class="err" id="doc-err" role="alert" hidden></p>
     <div class="row-acts"><button class="btn primary" data-act="doc-save">${t("docSave")}</button><span class="cap muted" id="doc-state"></span></div>`
   :`<div class="docbody rtview">${cleanHTML(d.body)||`<p class="muted">${t("noDesc")}</p>`}</div>`}
  </main></div>`;
}
async function docSave(btn){
  const area=document.getElementById("doc-body"),er=document.getElementById("doc-err"),nm=document.getElementById("doc-name");
  const show=m=>{er.textContent=m;er.hidden=!m};show("");
  const name=nm?nm.value.trim():"";if(nm&&!name){show(t("docNameReq"));nm.focus();return}
  if(nm)try{localStorage.setItem("pc_doc_name",name)}catch(e){}
  const html=cleanHTML(area.innerHTML);btn.disabled=true;
  try{await pb.send("/api/pc/doc/"+S.doc,{method:"POST",body:{body:html,name}});S.docData.body=html;S.docDirty=false;
    const st=document.getElementById("doc-state");if(st)st.textContent=t("docSaved")+" · "+new Date().toLocaleTimeString(S.lang==="km"?"km-KH":"en-GB",{hour:"2-digit",minute:"2-digit"})}
  catch(e){show((e&&e.response&&e.response.message)||t("error"))}finally{btn.disabled=false}
}
document.addEventListener("input",e=>{if(S.doc&&e.target.closest&&e.target.closest("#doc-body"))S.docDirty=true},true);
addEventListener("beforeunload",e=>{if(S.doc&&S.docDirty){e.preventDefault();e.returnValue=t("docUnsaved")}});
addEventListener("hashchange",()=>{const tok=docTokenFromHash();if(tok&&tok!==S.doc){S.doc=tok;S.docData=null;render();docLoad()}});
{const tok=docTokenFromHash();if(tok){S.doc=tok;setTimeout(docLoad,0)}}
