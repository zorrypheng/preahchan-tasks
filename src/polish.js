/* ---------- UI polish: readable due dates, stage dots on task cards, calmer stage chips, loading placeholders ---------- */
Object.assign(T.en,{dueIn:"Due in {a} days",dueWd:"Due {a}"});
Object.assign(T.km,{dueIn:"កំណត់ក្នុង {a} ថ្ងៃទៀត",dueWd:"កំណត់ {a}"});
/* "Due in 3 days" / "Due Fri" for the coming week, the date further out */
function dueText(k){
  if(k.status==="done")return t("doneOn")+" "+fmt(k.doneAt);
  if(!k.due)return "";
  const d=Math.round((new Date(k.due+"T00:00")-new Date(TODAY+"T00:00"))/864e5);
  if(d===0)return t("dueToday");if(d===1)return t("dueTom");
  if(d===-1)return t("dayLate");if(d<0)return (-d)+" "+t("daysLate");
  if(d<=6)return fill(t("dueWd"),new Date(k.due+"T00:00").toLocaleDateString(S.lang==="km"?"km-KH":"en-GB",{weekday:"short"}))+` <span class="muted">· ${fill(t("dueIn"),d)}</span>`;
  return t("dueOn")+" "+fmt(k.due);
}
/* stage chip: a coloured dot + name, so only late / problem items are loud */
function stageChip(k){const s=ST(k.stage);if(!s){const x=stat(k);return `<span class="chip ${x}">${t(x)}</span>`}
  return `<span class="chip stg ${stat(k)==="overdue"?"overdue":""}"><i class="sdot sc-${s.color||"gray"}"></i>${esc(nm(s))}</span>`}
/* one dot per stage on the task card, the current one filled */
function stageDots(k){if(k.status==="done"||typeof taskFlowOf!=="function")return "";const f=taskFlowOf(k);if(f.length<2)return "";
  const i=f.findIndex(s=>s.id===k.stage);
  return `<span class="sdots" title="${esc(f.map(s=>nm(s)).join(" → "))}" aria-label="${esc(fill(t("stepOf")||"{a}/{b}",i+1,f.length))}">${f.map((s,j)=>`<i class="${j<i?"done":j===i?"cur sc-"+(s.color||"gray"):""}"></i>`).join("")}</span>`}
{const _tc=taskCard;taskCard=function(k,w){return _tc(k,w).replace("</h3>","</h3>"+stageDots(k))}}
const skel=(w,h)=>`<span class="skel" style="width:${w||"100%"};height:${h||12}px"></span>`;
