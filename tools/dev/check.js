// Browser checks on the local test copy (tools/dev/dev.sh check). Run dev.sh start + seed first.
// 1 people who are not logged in see nothing  2 every screen opens without errors, per role
// 3 Finish takes a task through every stage   4 two people at once: typing kept, changes and deletes arrive
// 5 position limit   6 leave and the fairer KPI   7 creative standards   8 captions: who sees them, approval
// 9 Ready to post can't be left without the post link (server, Finish, move/drag, task window)
// 9b task types that get posted: platform, one matching link each, "Not posting"
// 10 monthly report client link: who can make or read it, what the client sees, update and stop
// 11 client rating after approving through a link
// 12 invoices: only admins and managers; payments add up; who hasn't paid
// 13 save today's work: hours count on the day worked, KPI once at Finish, percent is not KPI
// 14 a repeating task's next copy keeps its description and project; an app left open overnight reloads itself
// 15 due date extensions: reason needed, staff ask and a boss approves, history can't be edited, switch off
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const D=process.argv[2],B='http://127.0.0.1:'+(process.argv[3]||8099);
const PW=JSON.parse(fs.readFileSync(path.join(D,'users.json'),'utf8')).password;
let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};
async function login(br,u,vp){const p=await br.newPage({viewport:vp||{width:1280,height:900},timezoneId:'Asia/Phnom_Penh'});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.goto(B+'/');await p.fill('#li-user',u);await p.fill('#li-pw',PW);await p.click('.login .primary');
  await p.waitForFunction(()=>typeof S!=="undefined"&&S.me,null,{timeout:30000});await p.waitForTimeout(4000);return p}
(async()=>{const br=await chromium.launch();
 // 1
 for(const c of ['tasks','work_logs','attachments','comments','approvals','monthly_links']){const r=await (await fetch(B+`/api/collections/${c}/records?perPage=1`)).json();ok((r.totalItems||0)===0,`not logged in: ${c} hidden`)}
 // 2
 for(const u of ['adm1','mgr1','asst1','sup1','staffa']){const p=await login(br,u);const v=await p.evaluate(()=>NAV[me().role]);
   for(const x of v){await p.evaluate(x=>{S.view=x;render()},x);await p.waitForTimeout(150)}ok(!p.errs.length,`${u}: ${v.length} screens without errors ${p.errs.slice(0,2).join(' | ')}`);await p.close()}
 // 3
 {const p=await login(br,'staffa');const id=await p.evaluate(async()=>{const tt=ttypes.find(x=>(x.statuses||[]).length>=5);
    const r=await pb.collection("tasks").create({title:"Check finish "+Date.now(),assignee:S.me,creator:S.me,type:tt.id,stage:tt.statuses[0],status:"todo",due:TODAY,priority:"normal"});await loadAll();return r.id});
  let steps=0;for(let i=0;i<12;i++){await p.evaluate(id=>{S.dlg={type:"finish",id};render()},id);await p.waitForTimeout(250);
    const st=await p.evaluate(id=>{const k=tasks.find(x=>x.id===id);return k.status==="done"||!document.querySelector('[data-form="finish"]')},id);if(st)break;
    await p.evaluate(()=>{const h=document.getElementById('fin-h');if(h)h.value='1';const l=document.getElementById('fin-link');if(l)l.value='https://example.com/post';const s=document.getElementById('fin-to');if(s){const o=[...s.options].find(o=>o.value===S.me)||[...s.options].find(o=>o.value);if(o)s.value=o.value}
      document.querySelector('[data-form="finish"] .primary').click()});await p.waitForTimeout(1200);
    const err=await p.evaluate(()=>{const e=document.getElementById('fin-err');return e&&!e.hidden?e.textContent:''});if(err){ok(false,'finish error: '+err);break}steps++}
  ok(steps>=4,`Finish moved a task through ${steps} stages`);await p.close()}
 // 4
 {const A=await login(br,'asst1'),M=await login(br,'mgr1');const [t1,t2]=await M.evaluate(()=>tasks.filter(x=>x.title.startsWith("Sample")).slice(0,2).map(x=>x.id));
  await A.evaluate(id=>{S.dlg={type:"task",id};render()},t1);await A.waitForTimeout(300);
  const has=await A.evaluate(()=>{const e=document.querySelector('.dlg textarea, .dlg input[type=text]');if(!e)return false;e.focus();e.value='half typed';e.dispatchEvent(new Event('input',{bubbles:true}));return true});
  await M.evaluate(async id=>{await pb.collection("tasks").update(id,{desc:"x"+Date.now()})},t2);await A.waitForTimeout(3000);
  if(has)ok(await A.evaluate(()=>{const e=document.querySelector('.dlg textarea, .dlg input[type=text]');return !!e&&e.value==='half typed'}),'typing is kept while a colleague changes another task');
  await A.evaluate(()=>{S.dlg=null;render()});const nt='Renamed '+Date.now();
  await M.evaluate(async([id,nt])=>{await pb.collection("tasks").update(id,{title:nt});await pb.collection("comments").create({task:id,author:S.me,text:"check comment"})},[t2,nt]);
  await A.waitForTimeout(4000);ok(await A.evaluate(([id,nt])=>{const k=tasks.find(x=>x.id===id);return !!k&&k.title===nt&&k.comments.some(c=>c.text==="check comment")},[t2,nt]),'a colleague\'s change and comment arrive');
  const del=await M.evaluate(async()=>{const r=await pb.collection("tasks").create({title:"Check delete",assignee:S.me,creator:S.me,status:"todo",due:TODAY,priority:"normal"});return r.id});
  await A.waitForTimeout(3500);const seen=await A.evaluate(id=>tasks.some(x=>x.id===id),del);await M.evaluate(async id=>{await pb.collection("tasks").delete(id)},del);await A.waitForTimeout(3500);
  ok(seen&&!(await A.evaluate(id=>tasks.some(x=>x.id===id),del)),'a new task appears and a deleted one disappears');
  ok(!A.errs.length&&!M.errs.length,'no errors while two people work');}
 // 5 position limit: managers (and admins) move a task to any stage, assistant managers don't
 {const A=await login(br,'adm1');const d=await A.evaluate(async()=>{const tt=ttypes.find(x=>(x.statuses||[]).length>=5),f=tt.statuses;
    const po=await pb.collection("positions").create({name:"Check limit "+Date.now(),statuses:[f[0]],types:[tt.id]});
    const us=users.filter(u=>["mgr1","asst1"].includes(u.name)).map(u=>({id:u.id,positions:u.positions||[]}));
    for(const u of us)await pb.collection("users").update(u.id,{positions:[po.id]});
    const ids=[];for(const u of us){const r=await pb.collection("tasks").create({title:"Check limit "+Date.now(),assignee:u.id,creator:S.me,type:tt.id,stage:f[0],status:"todo",due:TODAY,priority:"normal"});ids.push(r.id)}
    return {po:po.id,us,ids,far:f[3]}});
  for(const [u,may] of [['mgr1',true],['asst1',false]]){const p=await login(br,u);
    const r=await p.evaluate(async({ids,far})=>{const k=tasks.find(x=>x.assignee===S.me&&ids.includes(x.id))||tasks.find(x=>x.to===S.me&&ids.includes(x.id));
      const ui=canMoveTo(k,far),col=myStages().some(s=>s.id===far);let srv=true;try{await pb.collection("tasks").update(k.id,{stage:far})}catch(e){srv=false}return {ui,col,srv}},d);
    ok(r.ui===may&&r.col===may&&r.srv===may,`${u}: ${may?'can':'cannot'} move past the position limit ${JSON.stringify(r)}`);await p.close()}
  await A.evaluate(async({po,us,ids})=>{for(const id of ids)await pb.collection("tasks").delete(id);for(const u of us)await pb.collection("users").update(u.id,{positions:u.positions});await pb.collection("positions").delete(po)},d);await A.close()}
 // 6 leave: asked, approved by a manager, the week's KPI and hours get smaller; others see the days, never why
 {const A=await login(br,'staffa'),M=await login(br,'mgr1'),O=await login(br,'staffb');
  for(const p of [A,M]){await p.evaluate(async()=>{for(const l of leaves.filter(l=>l.status==="pending"||l.status==="approved"))if(S.me!==l.user&&lvCanDecide(l.user))await pb.send("/api/pc/leave",{method:"POST",body:{action:"cancel",id:l.id}})})}
  const r=await A.evaluate(async()=>{await loadAll();let day=WK0;for(let i=0;i<6;i++){day=lvDay(WK0,i);if(!isHol(day))break}
    const before={kpi:kpiOf(me()),cap:capOf(me()),off:offDays(S.me)};
    const send=b=>pb.send("/api/pc/leave",{method:"POST",body:b}).then(x=>x,e=>({err:e.response.message}));
    const x=await send({action:"request",start:day,end:day,kind:"sick",note:"private reason"});const again=await send({action:"request",start:day,end:day,kind:"sick"});
    const self=await send({action:"approve",id:x.id});await loadAll();return {day,x,again,self,before,pendingKpi:kpiOf(me())}});
  ok(r.x.status==="pending"&&!!r.again.err&&!!r.self.err&&r.pendingKpi===r.before.kpi,'leave waits for approval; no overlap, no self-approval, no effect yet');
  await M.evaluate(async()=>{await loadAll();S.view="leave";render()});await M.click(`[data-act="lv-ok"][data-id="${r.x.id}"]`);await M.waitForTimeout(3000);
  const a=await A.evaluate(async()=>{await loadAll();return {kpi:kpiOf(me()),cap:capOf(me()),off:offDays(S.me),snap:buildReport(S.me,WK0),n:notifs.some(n=>n.kind==="leaveok")}});
  const want=a.off<6?Math.max(1,Math.round(10*(6-a.off)/6)):0;
  ok(a.off===r.before.off+1&&a.kpi===want&&a.cap<r.before.cap&&a.snap.kpi===a.kpi&&a.n,`approved leave: KPI ${r.before.kpi} -> ${a.kpi}, hours ${r.before.cap} -> ${a.cap}, person told`);
  const b=await O.evaluate(async id=>{await loadAll();const u=users.find(u=>u.name==="staffa");return {sees:(await pb.collection("leaves").getFullList()).length,days:offDays(u.id),raw:JSON.stringify(offMap)}},r.x.id);
  ok(b.sees===0&&b.days===a.off&&!b.raw.includes("private")&&!b.raw.includes("sick"),'a colleague sees the days off but not the type or note');
  const anon=await fetch(B+'/api/pc/leave/days?from=2000-01-01&to=2100-01-01');ok(anon.status===401,'not logged in: days off hidden');
  const srv=await A.evaluate(async()=>{const rep=await pb.collection("reports").create({user:S.me,week:WK0,status:"pending",snap:{}});return rep.snap});
  ok(srv.kpi===a.kpi&&srv.cap===a.cap&&srv.off===a.off,'the weekly report saved by the server uses the same numbers');
  await A.evaluate(()=>{S.view="leave";render()});await A.click('[data-act="lv-new"]');await A.fill('#lv-from','2099-01-01');await A.click('[data-form="leave"] .primary');await A.waitForTimeout(800);
  ok(await A.evaluate(()=>!document.getElementById('lv-err').hidden),'dates too far ahead are refused with a message');
  await M.evaluate(async id=>{await pb.send("/api/pc/leave",{method:"POST",body:{action:"cancel",id}})},r.x.id);
  ok(!A.errs.length&&!M.errs.length&&!O.errs.length,'no errors on the leave screens '+[...A.errs,...M.errs,...O.errs].slice(0,2).join(' | '));
  for(const p of [A,M,O])await p.close()}
 // 7 creative standards: a draft only editors see, then published with its own confirmations
 {const A=await login(br,'adm1'),U=await login(br,'staffa');
  const open=p=>p.evaluate(async()=>{await hbLoad();S.hbBook=null;S.dlg=null;S.view="handbook";render()});
  await A.evaluate(async()=>{await hbLoad();for(const c of hbCh("creative"))await pb.collection("handbook").update(c.id,{major_at:""});});
  await open(U);const draft=await U.evaluate(()=>({tab:!!document.querySelector('[data-act="hb-book"]'),n:hbUnreadBooks().includes("creative")}));
  ok(!draft.tab&&!draft.n,'creative standards draft: staff see no tab and are not asked');
  await open(A);await A.click('[data-act="hb-book"][data-v="creative"]');const chapters=await A.locator('.hbsec').count();
  await A.click('[data-act="hb-pub"]');await A.click('[data-act="hb-pub"]');await A.waitForTimeout(2500);
  ok(chapters===11&&await A.evaluate(()=>!!hbVer("creative")),`publish: ${chapters} creative chapters`);
  await open(U);await U.click('[data-act="hb-book"][data-v="creative"]');const co=await U.evaluate(()=>hbReadB(""));
  await U.click('[data-act="hb-agree"]');await U.waitForTimeout(2500);
  ok(await U.evaluate(co=>hbReadB("creative")&&hbReadB("")===co,co),'confirming creative standards leaves the company handbook as it was');
  ok(!A.errs.length&&!U.errs.length,'no errors on the handbook '+[...A.errs,...U.errs].slice(0,2).join(' | '));await A.close();await U.close()}
 // 8 captions and scripts: only people on the task, only a manager approves, a team edit needs approval again
 {const A=await login(br,'staffa'),M=await login(br,'mgr1'),O=await login(br,'staffb');
  const x=await A.evaluate(async()=>{const k=await pb.collection("tasks").create({title:"Check captions",assignee:S.me,creator:S.me,status:"todo",due:TODAY,priority:"normal"});
    const c=await pb.collection("copies").create({task:k.id,kind:"caption",en:"one",by:S.me,ok_at:"2000-01-01"});let self=false;try{await pb.send("/api/pc/copy",{method:"POST",body:{action:"ok",id:c.id}});self=true}catch(e){}return {task:k.id,id:c.id,born:c.ok_at,self}});
  await M.evaluate(async id=>{await pb.send("/api/pc/copy",{method:"POST",body:{action:"ok",id}})},x.id);
  const y=await A.evaluate(async id=>{const a=(await pb.collection("copies").getOne(id)).ok_at;const b=(await pb.collection("copies").update(id,{en:"two"})).ok_at;return {a,b}},x.id);
  ok(!x.born&&!x.self&&!!y.a&&!y.b,'caption approval: only a manager, and a team edit needs approval again');
  ok(await O.evaluate(async id=>(await pb.collection("copies").getFullList({filter:`task="${id}"`})).length===0,x.task),'captions are hidden from someone not on the task');
  const anon=await (await fetch(B+'/api/collections/copies/records')).json();ok((anon.totalItems||0)===0,'not logged in: captions hidden');
  await A.evaluate(async x=>{await loadAll();S.dlg={type:"task",id:x};render()},x.task);await A.waitForTimeout(1500);await A.click('[data-act="cp-open"]');await A.waitForTimeout(500);
  ok(await A.locator('.cpcard').count()===1&&!A.errs.length,'captions open from the task '+A.errs.slice(0,2).join(' | '));
  await M.evaluate(async id=>{await pb.collection("tasks").delete(id)},x.task);for(const p of [A,M,O])await p.close()}
 // 9 the post link: no way past Ready to post without it
 {const M=await login(br,'adm1'),P=await login(br,'staffa');
  const d=await M.evaluate(async()=>{const has=x=>{const f=flowOf(x.id),i=f.findIndex(s=>s.needsLink);return i>0&&i<f.length-2};
    let tt=ttypes.find(x=>!x.posts&&has(x));const like=ttypes.find(has);
    if(!tt&&like){const r=await pb.collection("task_types").create({name:"Check one link",statuses:like.statuses});await loadAll();tt=ttypes.find(x=>x.id===r.id)}
    if(!tt)return null;const f=flowOf(tt.id),g=f.findIndex(s=>s.needsLink);
    const a=users.find(u=>u.name==="staffa").id,mk=async()=>(await pb.collection("tasks").create({title:"Check link "+Date.now()+Math.random(),assignee:a,creator:S.me,type:tt.id,stage:f[g].id,status:"doing",due:TODAY,priority:"normal"})).id;
    const ids=[await mk(),await mk(),await mk()];await loadAll();return {ids,gate:f[g].id,before:f[g-1].id,next:f[g+1].id,done:f[f.length-1].id}});
  ok(!!d,'Ready to post is marked as needing the post link');
  if(d){const r=await M.evaluate(async d=>{const tryIt=async data=>{try{await pb.collection("tasks").update(d.ids[0],data);return true}catch(e){return false}};
      const out={next:await tryIt({stage:d.next}),done:await tryIt({stage:d.done}),status:await tryIt({status:"done"}),bad:await tryIt({stage:d.next,post_link:"not a link"})};
      try{await pb.send("/api/pc/finish",{method:"POST",body:{task:d.ids[0],hours:1,to:S.me}});out.finish=true}catch(e){out.finish=false}
      out.back=await tryIt({stage:d.before});out.skip=await tryIt({stage:d.done});out.again=await tryIt({stage:d.gate});out.ok=await tryIt({stage:d.next,post_link:"example.com/p/1"});
      out.saved=(await pb.collection("tasks").getOne(d.ids[0])).post_link;return out},d);
    ok(!r.next&&!r.done&&!r.status&&!r.bad&&!r.finish&&!r.skip,'server: a manager cannot move, finish or skip past it without a link '+JSON.stringify(r));
    ok(r.back&&r.again&&r.ok&&r.saved==="https://example.com/p/1",'moving back is free; with a link it moves on');
    // the screen: moving (the same call as board drag) asks for the link
    await M.evaluate(async d=>{await loadAll();moveTo(tasks.find(x=>x.id===d.ids[1]),d.done)},d);await M.waitForSelector('#lm-link');
    await M.click('[data-form="linkmove"] .primary');const blocked=await M.isVisible('#lm-err');
    await M.fill('#lm-link','https://example.com/p/2');await M.click('[data-form="linkmove"] .primary');await M.waitForTimeout(2500);
    ok(blocked&&await M.evaluate(d=>{const k=tasks.find(x=>x.id===d.ids[1]);return k.stage===d.done&&k.postLink==="https://example.com/p/2"},d),'moving on screen asks for the link, then moves');
    // Finish asks for it
    await P.evaluate(async d=>{await loadAll();S.dlg={type:"finish",id:d.ids[2]};render()},d);await P.waitForSelector('#fin-link');
    await P.evaluate(()=>{const h=document.getElementById('fin-h');if(h)h.value='1';const s=document.getElementById('fin-to');if(s){const o=[...s.options].find(o=>o.value);if(o)s.value=o.value}});
    await P.click('[data-form="finish"] .primary');await P.waitForTimeout(500);const stop=await P.isVisible('#fin-err');
    await P.fill('#fin-link','https://example.com/p/3');await P.click('[data-form="finish"] .primary');await P.waitForTimeout(2500);
    const k=await M.evaluate(async id=>await pb.collection("tasks").getOne(id),d.ids[2]);
    ok(stop&&k.stage===d.next&&k.post_link==="https://example.com/p/3",'Finish asks for the link, then saves it and moves on');
    // the task window shows it and saves a correction
    await M.evaluate(async d=>{await loadAll();S.dlg={type:"task",id:d.ids[2]};render()},d);await M.waitForSelector('#tk-link');
    await M.fill('#tk-link','https://example.com/p/4');await M.press('#tk-link','Tab');await M.waitForTimeout(2000);
    ok((await M.evaluate(async id=>(await pb.collection("tasks").getOne(id)).post_link,d.ids[2]))==="https://example.com/p/4",'the link can be corrected in the task window');
    await M.evaluate(()=>{S.dlg=null;render()});await M.evaluate(async d=>{for(const id of d.ids)await pb.collection("tasks").delete(id)},d)}
  ok(!M.errs.length&&!P.errs.length,'no errors with the post link '+[...M.errs,...P.errs].slice(0,2).join(' | '));await M.close();await P.close()}
 // 9b a task type that gets posted: a platform, one matching link each, "Not posting" for admins and managers
 {const M=await login(br,'adm1'),P=await login(br,'staffa');
  const d=await M.evaluate(async()=>{const gate=statuses.find(s=>s.needsLink),done=statuses.find(s=>s.done),first=sortedSt()[0];
    const ty=await pb.collection("task_types").create({name:"Check posted "+Date.now(),statuses:[first.id,gate.id,done.id],posts:true});
    const u=users.find(u=>u.name==="staffa").id,cl=clients.find(c=>c.name==="Test Cafe");
    const mk=async(title)=>(await pb.collection("tasks").create({title,assignee:u,creator:S.me,client:cl.id,type:ty.id,stage:gate.id,status:"todo",due:TODAY,priority:"normal"})).id;
    const ids=[await mk("Check ugc video"),await mk("Check ugc dropped")];await loadAll();return {ty:ty.id,ids,gate:gate.id,done:done.id}});
  await P.evaluate(async()=>{await loadAll()});
  const srv=await P.evaluate(async d=>{const id=d.ids[0],no=body=>pb.collection("tasks").update(id,body).then(()=>false,()=>true),fin=extra=>pb.send("/api/pc/finish",{method:"POST",body:Object.assign({task:id,hours:1},extra)}).then(()=>false,()=>true);
    return {bare:await fin({}),oneLink:await fin({link:"https://facebook.com/p/1"}),wrong:await fin({platforms:["tiktok"],links:{tiktok:"https://facebook.com/p/1"}}),
      half:await fin({platforms:["facebook","tiktok"],links:{facebook:"https://facebook.com/p/1"}}),spoof:await no({post_links:{facebook:"https://facebook.com.example.net/p"}}),
      move:await no({platforms:["facebook"],stage:d.done}),np:await no({no_post:"client posts it"})}},d);
  ok(Object.values(srv).every(Boolean),'posted type: no platform, a missing or wrong link, and staff "Not posting" are refused '+JSON.stringify(srv));
  await P.evaluate(d=>{S.dlg={type:"finish",id:d.ids[0]};render()},d);await P.waitForSelector('[data-lkpf="facebook"]');
  await P.check('[data-lkpf="facebook"]');await P.check('[data-lkpf="tiktok"]');await P.fill('#fin-link-facebook','facebook.com/p/9');await P.fill('#fin-link-tiktok','https://vt.tiktok.com/abc');
  await P.fill('#fin-h','1');await P.click('[data-form="finish"] .primary');await P.waitForTimeout(2500);
  const k=await M.evaluate(async id=>(await pb.collection("tasks").getOne(id)),d.ids[0]);
  ok(k.stage===d.done&&k.platforms.length===2&&k.post_links.tiktok==="https://vt.tiktok.com/abc"&&k.post_link==="https://facebook.com/p/9",'Finish saves one link per platform and moves on');
  await M.evaluate(async d=>{await loadAll();S.dlg={type:"task",id:d.ids[1]};render()},d);await M.click('[data-act="np-new"]');await M.fill('#np-why','Client posts it');await M.click('[data-act="np-save"]');await M.waitForTimeout(2500);
  const np=await M.evaluate(async d=>{await pb.collection("tasks").update(d.ids[1],{stage:d.done});return await pb.collection("tasks").getOne(d.ids[1])},d);
  ok(np.no_post==="Client posts it"&&np.stage===d.done,'"Not posting" lets a manager move the task on without a link');
  const doc=await M.evaluate(async()=>{await loadAll();const c=clients.find(c=>c.name==="Test Cafe");S.mr.month=mrMonths()[0];return JSON.stringify(mrIn("en",()=>mrDoc(c,mrMonths()[0])))});
  ok(doc.includes("View on Facebook")&&doc.includes("View on TikTok")&&!doc.includes("Client posts it"),'the report has a link per platform and no "Not posting" reason');
  const form=await M.evaluate(d=>{S.dlg={type:"new"};render();return !!document.getElementById("nt-type")},d);
  await M.fill('#nt-title','Check needs platform');await M.selectOption('#nt-type',d.ty);await M.click('[data-form="task"] .primary');await M.waitForTimeout(800);
  ok(form&&/Platform/i.test(await M.textContent('#nt-err')),'Add task asks for a platform on a posted type');
  await M.evaluate(async d=>{S.dlg=null;render();for(const id of d.ids)await pb.collection("tasks").delete(id);await pb.collection("task_types").delete(d.ty)},d);
  ok(!M.errs.length&&!P.errs.length,'no errors with posted types '+[...M.errs,...P.errs].slice(0,2).join(' | '));await M.close();await P.close()}
 // 10 monthly report client link
 {const M=await login(br,'mgr1'),P=await login(br,'staffa');
  const cid=await M.evaluate(async()=>{const c=clients.find(x=>x.name==="Test Cafe");S.view="client";S.cid=c.id;S.ctab="report";render();await mrLoad();render();
    const l=mrLink(c,mrMonth());if(l){await pb.send("/api/pc/mr/stop",{method:"POST",body:{id:l.id}});await mrLoad();render()}return c.id});
  await M.fill('#mr-note','Hello <b>client</b>');await M.click('[data-act="mr-link"]');await M.waitForSelector('[data-act="mr-copy"]');
  const l=await M.evaluate(cid=>{const x=mrLink(CL(cid),mrMonth());return {id:x.id,token:x.token,month:x.month}},cid);
  const C=await br.newPage({viewport:{width:390,height:844}});const cerr=[];C.on('pageerror',e=>cerr.push(e.message));
  await C.goto(B+'/r.html#'+l.token);await C.waitForSelector('.sheet');
  const seen=await C.evaluate(()=>({note:(document.querySelector('.note')||{}).textContent,bold:!!document.querySelector('.note b'),who:document.querySelector('.for').textContent,wide:document.documentElement.scrollWidth>innerWidth}));
  ok(seen.note==='Hello <b>client</b>'&&!seen.bold&&seen.who.includes('Test Cafe')&&!seen.wide,'the client opens the report without logging in, on a phone');
  const staff=await P.evaluate(async([cid,m,id])=>{const no=p=>p.then(()=>false,()=>true);return [await no(pb.send("/api/pc/mr",{method:"POST",body:{client:cid,month:m,data:{title:"x"}}})),await no(pb.send("/api/pc/mr/stop",{method:"POST",body:{id}})),(await pb.collection("monthly_links").getList(1,5)).items.length===0]},[cid,l.month,l.id]);
  ok(staff.every(Boolean),'staff cannot make, stop or read report links');
  await M.fill('#mr-note','Second message');await M.click('[data-act="mr-link"]');await M.waitForTimeout(1500);
  await C.reload();await C.waitForSelector('.sheet');
  ok(await C.evaluate(()=>document.querySelector('.note').textContent==='Second message'),'Update link changes what the same link shows');
  const views=await M.evaluate(async id=>(await pb.collection("monthly_links").getOne(id)).views,l.id);
  await C.goto(B+'/r.html?preview=1#'+l.token);await C.waitForSelector('.sheet');
  ok(views===2&&views===await M.evaluate(async id=>(await pb.collection("monthly_links").getOne(id)).views,l.id),'opens are counted, the team preview is not');
  // project name, project progress and the post link reach the client; only web addresses are kept
  const made=await M.evaluate(async cid=>{const pj=await pb.collection("projects").create({client:cid,name:"Check project",status:"active",created_by:S.me});
    const k=await pb.collection("tasks").create({title:"Check posted reel",assignee:S.me,creator:S.me,client:cid,project:pj.id,status:"done",done_at:mrMonth()+"-10",due:TODAY,priority:"normal",post_link:"https://example.com/reel"});
    await pb.collection("tasks").update(k.id,{status:"done"});await pb.collection("tasks").update(k.id,{done_at:mrMonth()+"-10"});
    await loadAll();render();return {pj:pj.id,k:k.id}},cid);
  await M.click('[data-act="mr-link"]');await M.waitForTimeout(1500);await C.reload();await C.waitForSelector('.sheet');
  const got=await C.evaluate(()=>{const a=document.querySelector('a.post');return {href:a&&a.getAttribute('href'),proj:(document.querySelector('td .proj')||{}).textContent,all:document.querySelector('.sheet').innerText,wide:document.documentElement.scrollWidth>innerWidth}});
  ok(got.href==='https://example.com/reel'&&got.proj==='Check project'&&got.all.includes('1 of 1 done')&&!got.wide,'the client sees the project, its progress and the post link');
  await M.evaluate(async([cid,m])=>pb.send("/api/pc/mr",{method:"POST",body:{client:cid,month:m,data:{title:"x",sections:[{title:"a",head:["","",""],rows:[["1","2","3"]],info:[["p","javascript:alert(1)"]]}]}}}),[cid,l.month]);
  await C.reload();await C.waitForSelector('.sheet');ok(!(await C.$('.sheet a')),'a link that is not a web address is dropped');
  await M.evaluate(async d=>{await pb.collection("tasks").delete(d.k);await pb.collection("projects").delete(d.pj)},made);
  M.on('dialog',d=>d.accept());await M.click('[data-act="mr-stop"]');await M.waitForSelector('[data-act="mr-link"].primary');
  await C.reload();await C.waitForSelector('.center');await C.waitForTimeout(800);
  ok(!(await C.$('.sheet'))&&!cerr.length&&!M.errs.length,'a stopped link shows nothing '+[...cerr,...M.errs].slice(0,2).join(' | '));
  await C.close();await M.close();await P.close()}
 // 11 client rating: only after approval, once, 1-5; the team sees it on the task and the client
 {const M=await login(br,'mgr1');
  const d=await M.evaluate(async()=>{const tt=ttypes.find(x=>flowOf(x.id).some(s=>s.review)),f=flowOf(tt.id),st=f.find(s=>s.review).id;
    const c=await pb.collection("clients").create({name:"Check rating "+Date.now(),status:"active",created_by:S.me});
    const k=await pb.collection("tasks").create({title:"Check rating",assignee:users.find(u=>u.name==="staffa").id,creator:S.me,client:c.id,type:tt.id,stage:st,status:"doing",due:TODAY,priority:"normal"});
    const a=await pb.send("/api/pc/ap",{method:"POST",body:{task:k.id,items:[],msg:"Please check"}});return {task:k.id,client:c.id,token:a.token}});
  const P=await br.newPage({viewport:{width:390,height:800}});const errs=[];P.on('pageerror',e=>errs.push(e.message));
  const rate=body=>fetch(B+`/api/pc/ap/${d.token}/rate`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(r=>r.status);
  ok(await rate({rating:5})===400,'no rating before the client approves');
  await P.goto(B+'/a.html#'+d.token);await P.click('[data-go="approve"]');ok(await P.locator('.stars').count()===0,'no stars before approval');
  await P.fill('#f-name','Test client');await P.click('#form button.ok');await P.waitForSelector('.stars');
  ok(await rate({rating:0})===400&&await rate({rating:6})===400&&await rate({rating:2.5})===400,'only 1 to 5 stars');
  await P.click('[data-star="3"]');await P.fill('#r-note','could be <b>faster</b>');await P.click('[data-lang="km"]');
  ok(await P.inputValue('#r-note')==='could be <b>faster</b>','the comment is kept when the language changes');
  await P.click('[data-rate="send"]');await P.waitForSelector('.rated');await P.reload();await P.waitForSelector('.rated');
  ok(await P.locator('.stars').count()===0&&await rate({rating:5})===400,'one rating per link');
  await M.waitForTimeout(1500);
  const r=await M.evaluate(async d=>{await loadAll();S.dlg={type:"task",id:d.task};render();const box=(document.querySelector('.rtbox')||{}).textContent||"";
    S.dlg=null;S.view="client";S.cid=d.client;S.ctab="overview";render();const card=(document.querySelector('.rtcard')||{}).textContent||"",inj=!!document.querySelector('.rtcard p b b, .rtrow p b');
    S.view="clients";S.cst="all";S.cq="Check rating";render();return {box,card,inj,list:document.querySelector('#app').textContent.includes("3.0"),n:notifs.some(n=>n.kind==="ap"&&n.p&&n.p.ev==="rate")}},d);
  ok(r.box.includes("★★★☆☆")&&r.card.includes("3.0")&&r.card.includes("faster")&&!r.inj&&r.list,'the team sees the stars on the task, the client and the client list');
  ok(r.n,'a 3-star rating tells the manager');
  ok(!errs.length&&!M.errs.length,'no errors with client ratings '+[...errs,...M.errs].slice(0,2).join(' | '));
  await M.evaluate(async d=>{await pb.collection("tasks").delete(d.task);await pb.collection("clients").delete(d.client)},d);await P.close();await M.close()}
 // 12 invoices
 {const M=await login(br,'mgr1'),P=await login(br,'asst1'),A=await login(br,'adm1');
  await M.evaluate(async()=>{S.view="money";render()});await M.click('[data-act="iv-new"]');
  const cid=await M.evaluate(()=>clients[0].id),num='CHECK-'+Date.now();
  await M.selectOption('#iv-client',cid);await M.fill('#iv-title','Check invoice');await M.fill('#iv-amount','100.10');await M.fill('#iv-number',num);
  await M.fill('#iv-day','2020-01-01');await M.click('[data-form="inv"] .primary');await M.waitForSelector('#iv-pAmount');
  const made=await M.evaluate(n=>{const v=invoices.find(x=>x.number===n);return v&&{id:v.id,due:v.due,late:ivDaysLate(v)>0,debt:ivDebtors().some(d=>d.client===v.client&&d.late>=10010)}},num);
  ok(made&&made.due==="2020-01-15"&&made.late&&made.debt,'a new invoice past its date shows as overdue under "Who hasn\'t paid"');
  await M.fill('#iv-pAmount','40.05');await M.click('[data-form="invpay"] .primary');await M.waitForTimeout(1500);
  const part=await M.evaluate(id=>ivLeftC(invoices.find(x=>x.id===id)),made.id);ok(part===6005,'a part payment leaves the rest owed ('+part+')');
  const r=await M.evaluate(async id=>{const go=async b=>{try{await pb.send("/api/pc/invoice",{method:"POST",body:Object.assign({id},b)});return true}catch(e){return false}};
    const v=invoices.find(x=>x.id===id),same={action:"save",client:v.client,day:v.day,due:v.due,number:v.number};
    let direct=true;try{await pb.collection("invoices").update(id,{amount:1})}catch(e){direct=false}
    return {over:await go({action:"pay",amount:60.06}),future:await go({action:"pay",amount:1,day:"2999-01-01"}),below:await go(Object.assign({amount:40},same)),void:await go({action:"void"}),del:await go({action:"delete"}),direct,
      dup:await (async()=>{try{await pb.send("/api/pc/invoice",{method:"POST",body:Object.assign({},same,{amount:5})});return true}catch(e){return false}})(),
      rest:await go({action:"pay",amount:60.05})}},made.id);
  ok(!r.over&&!r.future&&!r.below&&!r.void&&!r.del&&!r.direct&&!r.dup&&r.rest,'no overpaying, no future payments, no direct edits, managers cannot delete '+JSON.stringify(r));
  ok(await M.evaluate(async id=>{await loadAll();return ivState(invoices.find(x=>x.id===id))==="paid"},made.id),'paid in full');
  const no=await P.evaluate(async id=>{let w=true;try{await pb.send("/api/pc/invoice",{method:"POST",body:{action:"pay",id,amount:1}})}catch(e){w=false}
    return {n:(await pb.collection("invoices").getFullList().catch(()=>[])).length,w,menu:NAV[me().role].includes("money"),kept:invoices.length}},made.id);
  ok(!no.n&&!no.w&&!no.menu&&!no.kept,'an assistant manager sees and changes no money '+JSON.stringify(no));
  const anon=await (await fetch(B+'/api/collections/invoices/records')).json();ok((anon.totalItems||0)===0,'not logged in: invoices hidden');
  await A.evaluate(async id=>{await pb.send("/api/pc/invoice",{method:"POST",body:{action:"delete",id}})},made.id);
  await M.evaluate(c=>{S.view="client";S.cid=c;S.ctab="money";S.dlg=null;render()},cid);await M.waitForTimeout(500);
  ok(!M.errs.length&&!P.errs.length&&!A.errs.length,'no errors with invoices '+[...M.errs,...P.errs,...A.errs].slice(0,2).join(' | '));for(const p of [M,P,A])await p.close()}
 // 13 save today's work
 {const A=await login(br,'staffa'),O=await login(br,'staffb',{width:390,height:844});
  const d=await A.evaluate(async()=>{const tt=ttypes.find(x=>(x.statuses||[]).length>=5),stage=tt.statuses[2];
    const mk=async n=>(await pb.collection("tasks").create({title:n+" "+Date.now(),assignee:S.me,creator:S.me,type:tt.id,stage,status:"todo",due:TODAY,priority:"normal"})).id;
    const ids=[await mk("Check daily A"),await mk("Check daily B")];await loadAll();
    return {ids,stage,before:{n:doneWeek(S.me).length,h:hoursWeek(S.me)},old:iso(addDays(new Date(TODAY+"T00:00:00"),-2))}});
  const [a,b]=d.ids;
  // task window: save two days ago, then check the task stays and KPI doesn't move
  await A.evaluate(id=>{S.view="tasks";S.dlg={type:"task",id};render()},a);await A.click(`[data-act="dl-open"][data-id="${a}"]`);
  await A.fill('#dl-day',d.old);await A.dispatchEvent('#dl-day','change');await A.fill('#dl-h','5');await A.click('.dlg [data-act="dl-pct"][data-v="50"]');await A.fill('#dl-note','rough cut');
  await A.click('[data-form="daylog"] .primary');await A.waitForTimeout(2500);
  const one=await A.evaluate(([id,old])=>{const k=tasks.find(x=>x.id===id),l=wlogs.filter(x=>x.task===id);return {stage:k.stage,n:l.length,day:l[0]&&l[0].day===old,h:l[0]&&l[0].hours,pct:l[0]&&l[0].pct,kpi:doneWeek(S.me).length,bar:!!document.querySelector('.dlprog')}},[a,d.old]);
  ok(one.stage===d.stage&&one.n===1&&one.day&&one.h===5&&one.pct===50&&one.kpi===d.before.n&&one.bar,'a daily save counts on that day, the task stays, no KPI yet '+JSON.stringify(one));
  // My day: two tasks, one button; saving again the same day replaces
  await A.evaluate(()=>{S.dlg=null;S.view="myday";render()});await A.fill('#dlh-'+a,'1');await A.fill('#dlh-'+b,'3');await A.click(`[data-dl="${b}"] [data-act="dl-pct"][data-v="25"]`);
  await A.click('[data-form="daylogs"] .primary');await A.waitForTimeout(2500);await A.fill('#dlh-'+a,'1.5');await A.click('[data-form="daylogs"] .primary');await A.waitForTimeout(2500);
  const two=await A.evaluate(([a,b])=>({a:wlogs.filter(x=>x.task===a).map(x=>x.hours).sort(),b:wlogs.filter(x=>x.task===b).map(x=>[x.hours,x.pct])}),[a,b]);
  ok(JSON.stringify(two)===JSON.stringify({a:[1.5,5],b:[[3,25]]}),'My day saves several tasks; saving again the same day replaces '+JSON.stringify(two));
  const no=await O.evaluate(async id=>{try{await pb.send("/api/pc/daylog",{method:"POST",body:{task:id,hours:1}});return false}catch(e){return true}},a);
  ok(no,'someone not on the stage cannot save hours on it');
  // Finish: 0 more hours is fine after saves; counts once for KPI
  await A.evaluate(id=>{S.dlg={type:"finish",id};render()},a);await A.waitForTimeout(300);
  const form=await A.evaluate(()=>({h:document.getElementById('fin-h').value,note:document.querySelector('.dlg .note-hint').textContent}));
  ok(form.h===""&&form.note.includes("6.5"),'Finish shows what is already saved and asks only for the rest '+JSON.stringify(form));
  await A.evaluate(()=>{const s=document.getElementById('fin-to');if(s)s.value=[...s.options].find(o=>o.value).value;document.querySelector('[data-form="finish"] .primary').click()});await A.waitForTimeout(2500);
  const fin=await A.evaluate(async([a,d])=>{const k=tasks.find(x=>x.id===a),r=buildReport(S.me,WK0),mine=r.items.filter(x=>x.title===k.title);
    const board=await pb.send("/api/pc/board",{query:{from:d.old,to:TODAY}});const srv=(await pb.collection("reports").create({user:S.me,week:WK0,status:"pending",snap:{}})).snap;
    return {moved:k.stage!==d.stage,kpi:doneWeek(S.me).length-d.before.n,h:Math.round((hoursWeek(S.me)-d.before.h)*100)/100,rep:mine.filter(x=>!x.nokpi).length,
      srvRep:srv.items.filter(x=>x.title===k.title&&!x.nokpi).length,cont:board[S.me].filter(x=>x.c).length>0,old:d.old>=WK0}},[a,d]);
  ok(fin.moved&&fin.kpi===1&&fin.rep===1&&fin.srvRep===1&&fin.cont&&fin.h===(fin.old?9.5:4.5),'Finish with 0 more hours: KPI +1 only, hours split by day '+JSON.stringify(fin));
  const req=await A.evaluate(async()=>{const r=await pb.collection("tasks").create({title:"Check no save "+Date.now(),assignee:S.me,creator:S.me,type:ttypes.find(x=>(x.statuses||[]).length>=5).id,stage:ttypes.find(x=>(x.statuses||[]).length>=5).statuses[2],status:"todo",due:TODAY,priority:"normal"});
    try{await pb.send("/api/pc/finish",{method:"POST",body:{task:r.id,hours:0,to:S.me}});return "allowed"}catch(e){return "refused"}finally{await loadAll()}});
  ok(req==="refused",'without any saved hours, Finish still asks for hours');
  await A.evaluate(()=>{S.dlg=null;S.view="myday";render()});await A.waitForTimeout(400);await A.screenshot({path:D+'/myday.png',fullPage:true});
  await O.evaluate(()=>{S.view="myday";render()});ok(!A.errs.length&&!O.errs.length,'no errors saving work '+[...A.errs,...O.errs].slice(0,2).join(' | '));await A.close();await O.close()}
 // 14 repeating copy keeps the details; a new day reloads the screen, but not over typing
 {const A=await login(br,'adm1');
  const r=await A.evaluate(async()=>{const pj=await pb.collection("projects").create({client:clients[0].id,created_by:S.me,name:"Check repeat "+Date.now(),status:"active",lead:S.me,milestones:[{id:"m1",name:"Phase"}]});
    const title="Check repeat "+Date.now(),body="<h3>List</h3><ul><li>one</li></ul>";
    const k=await pb.collection("tasks").create({title,body,desc:"List one",assignee:S.me,creator:S.me,project:pj.id,milestone:"m1",platforms:["tiktok"],status:"todo",due:TODAY,priority:"normal",repeat:true,repeat_rule:"weekly",post_link:"https://example.com/x"});
    await pb.collection("tasks").update(k.id,{status:"done",done_at:TODAY});
    const next=(await pb.collection("tasks").getFullList({filter:pb.filter("title={:t} && id!={:id}",{t:title,id:k.id})}))[0];
    await pb.collection("tasks").delete(next.id);await pb.collection("tasks").delete(k.id);await pb.collection("projects").delete(pj.id);
    return {body:next.body===body,project:next.project===pj.id,ms:next.milestone==="m1",pf:String(next.platforms)==="tiktok"}});
  ok(r.body&&r.project&&r.ms&&r.pf,'the next copy of a repeating task keeps description, project, milestone, platforms '+JSON.stringify(r));
  await A.evaluate(()=>{S.dlg=null;S.view="myday";render();window.__old=1});
  await A.evaluate(()=>{const i=document.createElement('input');i.id='nd-probe';document.getElementById('app').appendChild(i);i.value='typed'});
  const next=new Date(Date.now()+86400000);await A.clock.setFixedTime(next);await A.evaluate(()=>newDay());await A.waitForTimeout(1500);
  ok(await A.evaluate(()=>window.__old===1),'a new day does not reload over something typed');
  await A.evaluate(()=>{document.getElementById('nd-probe').remove();newDay()}).catch(()=>{});await A.waitForFunction(()=>!window.__old&&typeof S!=="undefined"&&S.me,null,{timeout:30000});
  ok(await A.evaluate(()=>TODAY===iso(new Date())),'left open overnight, the app reloads with the right day');
  ok(!A.errs.length,'no errors after the new day '+A.errs.slice(0,2).join(' | '));await A.close()}
 // 15 due date extensions
 {const A=await login(br,'staffa'),S1=await login(br,'sup1'),O=await login(br,'staffb',{width:390,height:844}),AD=await login(br,'adm1');
  const day=n=>A.evaluate(n=>iso(addDays(new Date(TODAY+"T00:00:00"),n)),n);
  const [d3,d6,d9,d1]=[await day(3),await day(6),await day(9),await day(1)];
  const id=await A.evaluate(async d=>(await pb.collection("tasks").create({title:"Check due "+Date.now(),assignee:S.me,creator:S.me,status:"todo",due:d,priority:"normal",due_log:[{from:"2000-01-01",to:"2000-02-01"}]})).id,d3);
  const post=(p,b)=>p.evaluate(async b=>{try{await pb.send("/api/pc/due",{method:"POST",body:b});return ""}catch(e){return e.response.message||"error"}},b);
  const get=()=>A.evaluate(async id=>{const r=await pb.collection("tasks").getOne(id);return {due:r.due.slice(0,10),log:r.due_log||[],req:r.due_req}},id);
  ok(!(await get()).log.length,'a new task starts without date history');
  const direct=await A.evaluate(async([id,d])=>{const out=[];for(const b of [{due:d},{due:""},{due_log:[]},{due_req:{id:"x"}}]){try{await pb.collection("tasks").update(id,b);out.push("saved")}catch(e){out.push("refused")}}return out},[id,d6]);
  const g0=await get();ok(g0.due===d3&&direct[0]==="refused"&&direct[1]==="refused","a later or empty date can't be saved directly "+direct);
  ok(!!(await post(A,{action:"set",task:id,due:d6})),'a later date without a reason is refused');
  // ask in the task window
  await A.evaluate(async id=>{await loadAll();S.view="tasks";S.dlg={type:"task",id};render()},id);await A.click(`[data-act="du-open"][data-id="${id}"]`);
  await A.fill('#du-date',d6);await A.selectOption('#du-reason','files');await A.fill('#du-note','waiting for logo');
  const warn=await A.textContent('#du-hint'),go=await A.textContent('#du-go');await A.screenshot({path:D+'/due-ask.png'});
  await A.click('#du-go');await A.waitForTimeout(2500);
  const g1=await get();ok(/3/.test(warn)&&go.includes('approval')&&g1.due===d3&&g1.req&&g1.req.to===d6,'staff see a warning and ask; the date does not move yet '+warn);
  ok(!!(await post(A,{action:"approve",task:id,req:g1.req.id})),'the person asking cannot approve it');
  ok(!!(await post(O,{action:"set",task:id,due:d9,reason:"work",note:"x"}))&&!!(await post(O,{action:"approve",task:id,req:g1.req.id})),'a colleague can neither ask nor approve');
  ok(!!(await post(S1,{action:"approve",task:id,req:"wrong"})),'an old request id is refused');
  await S1.evaluate(async id=>{await loadAll();S.view="tasks";S.dlg={type:"task",id};render()},id);await S1.waitForTimeout(400);await S1.screenshot({path:D+'/due-approve.png'});
  const note=await S1.evaluate(()=>notifs.some(n=>n.kind==="duereq"&&nText(n).includes("📅")));
  await S1.click(`[data-act="du-ok"][data-id="${id}"]`);await S1.waitForTimeout(2500);
  const g2=await get();ok(g2.due===d6&&!g2.req&&g2.log.length===1&&g2.log[0].reason==="files"&&g2.log[0].ok,'the supervisor is told and approves; the date moves and is kept in history');
  await post(A,{action:"set",task:id,due:d9,reason:"work",note:"more scenes"});const r2=(await get()).req;await post(S1,{action:"reject",task:id,req:r2.id});
  const g3=await get();ok(g3.due===d6&&!g3.req&&g3.log.length===2&&g3.log[1].no,'rejected: the date stays, the request is in history');
  await A.evaluate(async([id,d])=>{await pb.collection("tasks").update(id,{due:d})},[id,d1]);const g4=await get();
  ok(g4.due===d1&&g4.log.length===3,'an earlier date needs no reason and is recorded');
  const lbl=await A.evaluate(async id=>{await loadAll();const k=tasks.find(x=>x.id===id);return duExts(k).length},id);ok(lbl===1,'only real later moves count as extensions');
  // switch approval off
  ok(await A.evaluate(async()=>{try{await pb.send("/api/pc/due/settings",{method:"POST",body:{approval:false}});return false}catch(e){return true}}),'only an admin can switch approval off');
  await AD.evaluate(()=>{S.view="settings";S.setTab="due";render()});await AD.click('#du-appr');await AD.waitForTimeout(1500);
  await post(A,{action:"set",task:id,due:d9,reason:"client",note:"late reply"});const g5=await get();ok(g5.due===d9&&!g5.req,'approval off: staff change the date directly, with a reason');
  await AD.evaluate(()=>{S.view="settings";S.setTab="due";render()});await AD.click('#du-appr');await AD.waitForTimeout(1500);
  // calendar drag to a later day opens the reason window
  await AD.evaluate(async id=>{await loadAll();S.view="time";S.tsTab="due";render()},id);await AD.waitForTimeout(400);await AD.screenshot({path:D+'/due-report.png',fullPage:true});
  ok((await AD.textContent('#app')).includes('Check due'),'the Date changes list shows the task');
  const drag=await A.evaluate(([id,d])=>{const k=tasks.find(x=>x.id===id);S.view="calendar";render();const c=document.createElement("div");c.className="ev";c.dataset.drag=id;document.body.appendChild(c);const t2=document.createElement("div");t2.dataset.day=iso(addDays(new Date(d+"T00:00:00"),2));document.body.appendChild(t2);
    const dt=new DataTransfer();c.dispatchEvent(new DragEvent("dragstart",{bubbles:true,dataTransfer:dt}));t2.dispatchEvent(new DragEvent("drop",{bubbles:true,dataTransfer:dt}));c.remove();t2.remove();return S.dlg&&S.dlg.type},[id,d9]);
  ok(drag==="duedate",'dragging later on the Calendar asks for a reason');
  await A.evaluate(()=>{S.dlg=null;S.lang="km";render()});
  await O.evaluate(async()=>{await loadAll();S.view="tasks";render()});
  await AD.evaluate(async id=>{await pb.collection("tasks").delete(id)},id);
  const errs=[...A.errs,...S1.errs,...O.errs,...AD.errs];ok(!errs.length,'no errors with due date changes '+errs.slice(0,2).join(' | '));for(const p of [A,S1,O,AD])await p.close()}
 await br.close();console.log(bad?`${bad} check(s) failed`:'All checks passed');process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
