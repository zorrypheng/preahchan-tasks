/// <reference path="../pb_data/types.d.ts" />
// Preahchan Tasks: server rules that the browser can't be trusted with,
// in-app notifications, the Telegram bot, and scheduled jobs.

// ---------- Activity log (all collections; pc.audit keeps only the ones listed in pc.AUDITED) ----------
// Request hooks remember who is acting; model hooks write the log, so changes made by the server
// (finishing a stage, cascades, clean-ups) are logged too.
onRecordCreateRequest((e) => { const pc = require(`${__hooks}/lib/pc.js`); pc.setActor(e.auth && e.auth.collection().name === "users" ? e.auth.id : ""); try { e.next() } finally { pc.setActor("") } })
onRecordUpdateRequest((e) => { const pc = require(`${__hooks}/lib/pc.js`); pc.setActor(e.auth && e.auth.collection().name === "users" ? e.auth.id : ""); try { e.next() } finally { pc.setActor("") } })
onRecordDeleteRequest((e) => { const pc = require(`${__hooks}/lib/pc.js`); pc.setActor(e.auth && e.auth.collection().name === "users" ? e.auth.id : ""); try { e.next() } finally { pc.setActor("") } })
onRecordCreate((e) => {
  e.next()
  try { require(`${__hooks}/lib/pc.js`).audit(e.app, "create", e.record, null) } catch (err) { console.log("audit create: " + err) }
})
onRecordUpdate((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  let before = null
  try { if (pc.AUDITED.indexOf(e.record.collection().name) >= 0) before = pc.snap(e.record.original()) } catch (err) {}
  e.next()
  if (before) { try { pc.audit(e.app, "update", e.record, before) } catch (err) { console.log("audit update: " + err) } }
})
onRecordDelete((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  let before = null
  try { if (pc.AUDITED.indexOf(e.record.collection().name) >= 0) before = pc.snap(e.record) } catch (err) {}
  e.next()
  if (before) { try { pc.audit(e.app, "delete", e.record, before) } catch (err) { console.log("audit delete: " + err) } }
})
// Restore a deleted item or undo a change (admins and managers, within 30 days)
routerAdd("POST", "/api/pc/audit/restore", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const role = e.auth.getString("role")
  if (role !== "admin" && role !== "manager") throw new ForbiddenError("Only admins and managers can restore.")
  const body = e.requestInfo().body || {}
  let entry
  try { entry = e.app.findRecordById("audit_log", String(body.id || "")) } catch (err) { throw new NotFoundError("Log entry not found.") }
  try { return e.json(200, pc.restore(e.app, entry, e.auth.id)) } finally { pc.setActor("") }
}, $apis.requireAuth("users"))
// Keep the log for 30 days
cronAdd("pc_audit_cleanup", "0 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (pc.ict().hour === 4) pc.auditCleanup($app)
})

// ---------- Startup: connect the Telegram webhook ----------
onBootstrap((e) => {
  e.next()
  try { require(`${__hooks}/lib/pc.js`).setupWebhook(e.app) } catch (err) { console.log("Telegram setup failed: " + err) }
})

// ---------- Tasks ----------
// Workflow: block moves a position isn't allowed to make (requests from the app, extension or API)
onRecordUpdateRequest((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  pc.checkMove(e.app, e.record, e.auth)
  if (e.auth && e.auth.collection().name === "users") pc.checkLink(e.app, e.record, e.auth)
  const o0 = e.record.original()
  if (["share_token", "share_team", "share_public", "share_exp", "share_nofiles", "share_nolinks"].some((f) => String(e.record.get(f)) !== String(o0.get(f)))) {
    if (e.auth && e.auth.collection().name === "users") throw new ForbiddenError("Use the Share button to change sharing.")
  }
  // storyboard approval changes only through POST /api/pc/sb (managers)
  if (["sb_ok_by", "sb_ok_at"].some((f) => String(e.record.get(f)) !== String(o0.get(f))) && e.auth && e.auth.collection().name === "users") throw new ForbiddenError("Only a manager can approve the storyboard.")
  // the equipment list of a shoot changes only through POST /api/pc/gear
  if (String(e.record.get("gear")) !== String(o0.get("gear")) && e.auth && e.auth.collection().name === "users") throw new ForbiddenError("Use the Equipment buttons to change the equipment list.")
  // revision rounds change only through POST /api/pc/revise
  if (String(e.record.get("rev")) !== String(o0.get("rev")) && e.auth && e.auth.collection().name === "users") e.record.set("rev", pc.jsonOf(o0, "rev"))
  // due dates: a later date only with a reason (POST /api/pc/due); earlier dates are written into the history
  if (e.auth && e.auth.collection().name === "users") require(`${__hooks}/lib/due.js`).checkUpdate(e.app, e.record, e.auth)
  // asking to delete a task, or answering such a request
  const after = pc.delRequestCheck(e.app, e.record, e.auth)
  e.next()
  if (after) { try { after() } catch (err) { console.log("delete request notice: " + err) } }
}, "tasks")
// A new task starts without date history, whoever makes it
onRecordCreateRequest((e) => {
  if (e.auth && e.auth.collection().name === "users") { e.record.set("due_log", null); e.record.set("due_req", null) }
  e.next()
}, "tasks")
// ---------- Due date changes ----------
routerAdd("GET", "/api/pc/due/settings", (e) => {
  const due = require(`${__hooks}/lib/due.js`)
  return e.json(200, { approval: due.approvalOn(e.app) })
}, $apis.requireAuth("users"))
routerAdd("POST", "/api/pc/due/settings", (e) => {
  const due = require(`${__hooks}/lib/due.js`)
  const b = e.requestInfo().body || {}
  return e.json(200, due.setApproval(e.app, e.app.findRecordById("users", e.auth.id), b.approval === true))
}, $apis.requireAuth("users"))
// body: action set | approve | reject | cancel, task, due, reason, note, req
routerAdd("POST", "/api/pc/due", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const due = require(`${__hooks}/lib/due.js`)
  const b = e.requestInfo().body || {}
  const actor = e.app.findRecordById("users", e.auth.id)
  let task
  try { task = e.app.findRecordById("tasks", String(b.task || "")) } catch (err) { throw new NotFoundError("Task not found.") }
  pc.setActor(actor.id)
  try {
    if (b.action === "approve" || b.action === "reject") return e.json(200, due.decide(e.app, actor, task, b.req, b.action === "approve"))
    if (b.action === "cancel") return e.json(200, due.cancel(e.app, actor, task))
    return e.json(200, due.set(e.app, actor, task, { due: b.due, reason: b.reason, note: b.note }))
  } finally { pc.setActor("") }
}, $apis.requireAuth("users"))

// "Not posting" is an admin's or manager's call, also on a new task; links per platform must match it
onRecordCreateRequest((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (e.auth && e.auth.collection().name === "users") {
    if (["admin", "manager"].indexOf(e.auth.getString("role")) < 0) e.record.set("no_post", "")
    if (pc.jsonOf(e.record, "post_links")) e.record.set("post_links", pc.cleanLinks(pc.jsonOf(e.record, "post_links"), pc.lang(e.auth)))
  }
  e.next()
}, "tasks")
// Keep the simple done/not-done status in step with the workflow status, on every save
onRecordCreate((e) => {
  try { require(`${__hooks}/lib/pc.js`).syncStage(e.app, e.record, true) } catch (err) { console.log("stage sync (create): " + err) }
  e.next()
}, "tasks")
onRecordUpdate((e) => {
  try { require(`${__hooks}/lib/pc.js`).syncStage(e.app, e.record, false) } catch (err) { console.log("stage sync (update): " + err) }
  // a finished task has nothing left to ask for
  if (e.record.getString("status") === "done" && e.record.original().getString("status") !== "done") e.record.set("due_req", null)
  // a task that moves on or is finished is no longer on hold
  const o = e.record.original()
  if (e.record.getString("stage") !== o.getString("stage") || e.record.getString("status") === "done") { e.record.set("hold_note", ""); e.record.set("hold_at", "") }
  e.next()
}, "tasks")

onRecordAfterCreateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const r = e.record, a = r.getString("assignee"), c = r.getString("creator")
    if (a && a !== c) pc.notify(e.app, a, "assigned", { by: c, task: r.id })
    if (r.getString("status") === "done") pc.legacyLog(e.app, r, r.getString("stage"))
    if (r.getString("sched")) { try { pc.shootChanged(e.app, r, {}) } catch (err) { console.log("shoot notice: " + err) } }
  } catch (err) { console.log("task create hook: " + err) }
  // automations: "when a task is created"
  try { require(`${__hooks}/lib/auto.js`).run(e.app, "created", e.record, {}) } catch (err) { console.log("automations (created): " + err) }
}, "tasks")

onRecordAfterUpdateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const r = e.record, o = r.original()
    // the description changed: keep a version (a save through a shared link records its own version)
    if (r.getString("body") !== o.getString("body") && !$app.store().get("docsave:" + r.id)) {
      try { pc.addVersion(e.app, r, o.getString("body"), { user: pc.actor(), via: "app" }) } catch (err) { console.log("doc version: " + err) }
    }
    // a shoot in the coming week was added, moved or removed: tell the team group
    if (r.getString("sched") !== o.getString("sched")) { try { pc.shootChanged(e.app, r, pc.schedOf(o)) } catch (err) { console.log("shoot change notice: " + err) } }
    // an older app or the extension marked the task done with hours but no stage log: keep the hours as one log
    if (r.getString("status") === "done" && o.getString("status") !== "done") {
      try { pc.legacyLog(e.app, r, o.getString("stage")) } catch (err) { console.log("legacy log: " + err) }
    }
    // the task moved to the next stage and its person: "your turn"; otherwise a plain reassignment
    if (r.getString("assignee") !== o.getString("assignee")) {
      if ($app.store().has("revquiet:" + r.id)) {
        // a revision round sends its own message (POST /api/pc/revise)
      } else if (r.getString("stage") !== o.getString("stage") && o.getString("assignee")) {
        pc.notify(e.app, r.getString("assignee"), "turn", { by: o.getString("assignee"), task: r.id, prev: o.getString("stage") })
      } else if (r.getString("assignee") !== r.getString("creator")) {
        pc.notify(e.app, r.getString("assignee"), "assigned", { by: r.getString("creator"), task: r.id })
      }
    }
    // a weekly task was finished: create next week's copy
    if (r.getBool("repeat") && r.getString("status") === "done" && o.getString("status") !== "done") {
      const next = new Record(r.collection())
      next.set("title", r.getString("title"))
      next.set("desc", r.getString("desc"))
      // the formatted description, project and the other settings of the task go to the copy too
      next.set("body", r.getString("body"))
      next.set("project", r.getString("project"))
      next.set("milestone", r.getString("milestone"))
      next.set("helpers", r.getStringSlice("helpers"))
      next.set("platforms", r.getStringSlice("platforms"))
      next.set("sb_target", r.getInt("sb_target"))
      next.set("sb_ratio", r.getString("sb_ratio"))
      next.set("assignee", r.getString("assignee"))
      next.set("creator", r.getString("creator"))
      next.set("client", r.getString("client"))
      next.set("priority", r.getString("priority"))
      next.set("status", "todo")
      next.set("est", r.getFloat("est"))
      next.set("repeat", true)
      next.set("type", r.getString("type"))
      next.set("plan", r.get("plan"))
      next.set("est_plan", r.get("est_plan"))
      // the copy starts again with the person planned for the first stage
      try { const f = pc.taskFlow(e.app, r); const p0 = f.length ? pc.planPeople(pc.planOf(r)[f[0].id]) : []; if (p0.length) { next.set("assignee", p0[0]); next.set("helpers", p0.slice(1)) } } catch (err) {}
      next.set("repeat_rule", r.getString("repeat_rule"))
      next.set("flow", r.get("flow"))
      next.set("due", pc.nextRepeat(r.getString("due") || pc.ict().date, r.getString("repeat_rule")))
      e.app.save(next)
      // the task no longer repeats itself; its copy carries the repeat on
      r.set("repeat", false)
      e.app.saveNoValidate(r)
    }
  } catch (err) { console.log("task update hook: " + err) }
  // automations: "when a stage is finished" (the task moved forward past it) and "when a task is done"
  try {
    const auto = require(`${__hooks}/lib/auto.js`), r = e.record, o = r.original()
    const past = auto.movedPast(e.app, r, o)
    if (past) auto.run(e.app, "stage", r, { stage: past, finisher: o.getString("assignee") })
    if (r.getString("status") === "done" && o.getString("status") !== "done") auto.run(e.app, "done", r, {})
  } catch (err) { console.log("automations (update): " + err) }
}, "tasks")

// A task deleted by a person (not the 6-month clean-up) takes its cost record with it
onRecordDeleteRequest((e) => {
  const id = e.record.id, asker = e.record.getString("del_by"), title = e.record.getString("title")
  e.next()
  const pc = require(`${__hooks}/lib/pc.js`)
  try { pc.removeTaskWork(e.app, id) } catch (err) { console.log("task work delete: " + err) }
  // the person who asked for the deletion hears that it was done
  try {
    if (asker && e.auth && e.auth.collection().name === "users" && e.auth.id !== asker) pc.notify(e.app, asker, "delok", { by: e.auth.id, title: title })
  } catch (err) { console.log("delete request notice: " + err) }
}, "tasks")

// ---------- Work logs (one per finished stage) ----------
onRecordAfterCreateSuccess((e) => {
  e.next()
  try { require(`${__hooks}/lib/pc.js`).syncLogCost(e.app, e.record) } catch (err) { console.log("log cost: " + err) }
}, "work_logs")
onRecordAfterUpdateSuccess((e) => {
  e.next()
  const pc = require(`${__hooks}/lib/pc.js`)
  try { pc.syncLogCost(e.app, e.record) } catch (err) { console.log("log cost: " + err) }
  pc.syncTaskSpent(e.app, e.record.getString("task_id"))
}, "work_logs")
onRecordAfterDeleteSuccess((e) => {
  e.next()
  const pc = require(`${__hooks}/lib/pc.js`)
  try { pc.removeLogCost(e.app, e.record.id) } catch (err) { console.log("log cost delete: " + err) }
  pc.syncTaskSpent(e.app, e.record.getString("task_id"))
}, "work_logs")
// Staff can correct their own log on the day they made it; managers any time. The work day can be moved within the allowed range.
onRecordUpdateRequest((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const user = e.auth && e.auth.collection().name === "users" ? e.auth : null
  const role = user ? user.getString("role") : "admin"
  const o = e.record.original(), made = String(o.getString("at") || o.getString("day")).slice(0, 10)
  if (role !== "admin" && role !== "manager" && made !== pc.ict().date) throw new ForbiddenError("You can only change a log on the day it was made. Ask a manager.")
  if (e.record.getString("day") !== o.getString("day")) {
    const d = e.record.getString("day"), today = pc.ict().date
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d > today || d < pc.addDays(today, -pc.backDays(user))) throw new BadRequestError("Pick a day from the last " + pc.backDays(user) + " days, not in the future.")
  }
  // the round and the KPI flag are set by the server
  if (role !== "admin") { e.record.set("rev", o.getInt("rev")); e.record.set("nokpi", o.getBool("nokpi")); e.record.set("part", o.getBool("part")); e.record.set("cont", o.getBool("cont")) }
  const h = e.record.getFloat("hours")
  if (h < 0 || h > 24) throw new BadRequestError("Hours must be between 0 and 24.")
  e.next()
}, "work_logs")

// ---------- Client approval links ----------
// The team makes a link on a review stage (body: task, items = attachment ids, msg)
routerAdd("POST", "/api/pc/ap", (e) => {
  const ap = require(`${__hooks}/lib/ap.js`)
  const b = e.requestInfo().body || {}
  const user = e.app.findRecordById("users", e.auth.id)
  let task
  try { task = e.app.findRecordById("tasks", String(b.task || "")) } catch (err) { throw new NotFoundError("Task not found.") }
  return e.json(200, ap.create(e.app, user, task, b))
}, $apis.requireAuth("users"))
// stop a link
routerAdd("POST", "/api/pc/ap/close", (e) => {
  const ap = require(`${__hooks}/lib/ap.js`)
  const b = e.requestInfo().body || {}
  return e.json(200, ap.close(e.app, e.app.findRecordById("users", e.auth.id), b.id))
}, $apis.requireAuth("users"))
// the client's page (no login): what to look at and whether it is still waiting
routerAdd("GET", "/api/pc/ap/{token}", (e) => {
  const ap = require(`${__hooks}/lib/ap.js`)
  const r = ap.find(e.app, e.request.pathValue("token"))
  if (!r) return e.json(404, { message: "This link isn't active." })
  const team = e.auth && e.auth.collection().name === "users"
  if (!team && r.getString("status") === "open") { try { ap.viewed(e.app, r) } catch (err) { console.log("approval view: " + err) } }
  e.response.header().set("Cache-Control", "no-store")
  return e.json(200, ap.publicData(e.app, r))
})
routerAdd("GET", "/api/pc/ap/{token}/f/{id}", (e) => {
  const ap = require(`${__hooks}/lib/ap.js`)
  const r = ap.find(e.app, e.request.pathValue("token"))
  if (!r) throw new NotFoundError("Not found.")
  return ap.file(e, r, e.request.pathValue("id"))
})
// the client answers (multipart: action approve | changes, name, comment, files)
routerAdd("POST", "/api/pc/ap/{token}/answer", (e) => {
  const ap = require(`${__hooks}/lib/ap.js`)
  const token = e.request.pathValue("token"), r = ap.find(e.app, token)
  if (!r) throw new NotFoundError("This link isn't active.")
  const store = $app.store(), key = "apans:" + token, now = Date.now()
  if (now - (store.get(key) || 0) < 5000) throw new BadRequestError("Please wait a moment and try again.")
  store.set(key, now)
  let files = []
  try { files = e.findUploadedFiles("files") || [] } catch (err) {}
  return e.json(200, ap.answer(e.app, r, e.requestInfo().body || {}, files))
})

// ---------- Monthly report client links ----------
// Admin or manager makes or updates the link (body: client, month, lang, data = the report as built by the app)
routerAdd("POST", "/api/pc/mr", (e) => {
  const mr = require(`${__hooks}/lib/mr.js`)
  return e.json(200, mr.share(e.app, e.app.findRecordById("users", e.auth.id), e.requestInfo().body || {}))
}, $apis.requireAuth("users"))
routerAdd("POST", "/api/pc/mr/stop", (e) => {
  const mr = require(`${__hooks}/lib/mr.js`)
  return e.json(200, mr.stop(e.app, e.app.findRecordById("users", e.auth.id), (e.requestInfo().body || {}).id))
}, $apis.requireAuth("users"))
// the client's page (no login); ?preview=1 is the team looking, so it isn't counted
routerAdd("GET", "/api/pc/mr/{token}", (e) => {
  const mr = require(`${__hooks}/lib/mr.js`), pc = require(`${__hooks}/lib/pc.js`)
  const r = mr.find(e.app, e.request.pathValue("token"))
  if (!r) return e.json(404, { message: "This link isn't active." })
  if (e.request.url.query().get("preview") !== "1") { try { mr.viewed(e.app, r) } catch (err) { console.log("report view: " + err) } }
  e.response.header().set("Cache-Control", "no-store")
  return e.json(200, { lang: r.getString("lang"), report: pc.jsonOf(r, "data") })
})

// the client's satisfaction rating after approving (body: rating 1-5, note)
routerAdd("POST", "/api/pc/ap/{token}/rate", (e) => {
  const ap = require(`${__hooks}/lib/ap.js`)
  const r = ap.find(e.app, e.request.pathValue("token"))
  if (!r) throw new NotFoundError("This link isn't active.")
  return e.json(200, ap.rate(e.app, r, e.requestInfo().body || {}))
})

// ---------- Revision rounds ----------
// A review stage sends the task back (multipart: task, note, reason, to_stage, to_user, due, decision, price, dnote, files)
routerAdd("POST", "/api/pc/revise", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const rev = require(`${__hooks}/lib/rev.js`)
  const b = e.requestInfo().body || {}
  const actor = e.app.findRecordById("users", e.auth.id)
  let task
  try { task = e.app.findRecordById("tasks", String(b.task || "")) } catch (err) { throw new NotFoundError("Task not found.") }
  let files = []
  try { files = e.findUploadedFiles("files") || [] } catch (err) {}
  pc.setActor(actor.id)
  try {
    return e.json(200, rev.revise(e.app, actor, task, { note: b.note, reason: b.reason, to_stage: b.to_stage, to_user: b.to_user, due: b.due, decision: b.decision, price: b.price, dnote: b.dnote, files: files }))
  } finally { pc.setActor("") }
}, $apis.requireAuth("users"))
// Admin or manager: charge or free for a round over the limit, or mark it billed
routerAdd("POST", "/api/pc/revise/decide", (e) => {
  const rev = require(`${__hooks}/lib/rev.js`)
  const b = e.requestInfo().body || {}
  const actor = e.app.findRecordById("users", e.auth.id)
  return e.json(200, rev.decide(e.app, actor, b.id, { decision: b.decision, price: b.price, dnote: b.dnote, billed: b.billed }))
}, $apis.requireAuth("users"))

// Finish the current stage: log the work and pass the task to the next person
routerAdd("POST", "/api/pc/finish", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const body = e.requestInfo().body || {}
  const actor = e.app.findRecordById("users", e.auth.id)
  let task
  try { task = e.app.findRecordById("tasks", String(body.task || "")) } catch (err) { throw new NotFoundError("Task not found.") }
  pc.setActor(actor.id)
  try { return e.json(200, pc.finishStage(e.app, actor, task, { hours: body.hours, note: body.note, to: body.to, toList: body.toList, people: body.people, day: body.day, link: body.link, platforms: body.platforms, links: body.links })) } finally { pc.setActor("") }
}, $apis.requireAuth("users"))

// Save today's work: hours for a stage that isn't finished yet
routerAdd("POST", "/api/pc/daylog", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const body = e.requestInfo().body || {}
  const actor = e.app.findRecordById("users", e.auth.id)
  let task
  try { task = e.app.findRecordById("tasks", String(body.task || "")) } catch (err) { throw new NotFoundError("Task not found.") }
  pc.setActor(actor.id)
  try { return e.json(200, pc.dayLog(e.app, actor, task, body)) } finally { pc.setActor("") }
}, $apis.requireAuth("users"))

// Invoices and payments (admins and managers only; pb_hooks/lib/inv.js checks the role)
routerAdd("POST", "/api/pc/invoice", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const inv = require(`${__hooks}/lib/inv.js`)
  const actor = e.app.findRecordById("users", e.auth.id)
  pc.setActor(actor.id)
  try { return e.json(200, inv.act(e.app, actor, e.requestInfo().body || {})) } finally { pc.setActor("") }
}, $apis.requireAuth("users"))

// Leave: ask, approve, reject, cancel. Everyone may see which days a person is off, never why.
routerAdd("POST", "/api/pc/leave", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const leave = require(`${__hooks}/lib/leave.js`)
  const actor = e.app.findRecordById("users", e.auth.id)
  pc.setActor(actor.id)
  try { return e.json(200, leave.act(e.app, actor, e.requestInfo().body || {})) } finally { pc.setActor("") }
}, $apis.requireAuth("users"))
routerAdd("GET", "/api/pc/leave/days", (e) => {
  const leave = require(`${__hooks}/lib/leave.js`)
  const q = e.request.url.query(), ok = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d)
  const from = String(q.get("from") || ""), to = String(q.get("to") || "")
  if (!ok(from) || !ok(to)) throw new BadRequestError("from and to must be dates (YYYY-MM-DD).")
  return e.json(200, leave.days(e.app, from, to))
}, $apis.requireAuth("users"))

// Leaderboard and KPI numbers: finished stages and hours per person
routerAdd("GET", "/api/pc/board", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const q = e.request.url.query(), ok = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d)
  const from = String(q.get("from") || ""), to = String(q.get("to") || "")
  if (!ok(from) || !ok(to)) throw new BadRequestError("from and to must be dates (YYYY-MM-DD).")
  return e.json(200, pc.boardStats(e.app, from, to))
}, $apis.requireAuth("users"))

// ---------- Comments ----------
onRecordAfterCreateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const c = e.record, author = c.getString("author")
    const k = e.app.findRecordById("tasks", c.getString("task"))
    const to = [k.getString("assignee"), k.getString("creator")].filter((v, i, a) => v && v !== author && a.indexOf(v) === i)
    to.forEach((u) => pc.notify(e.app, u, "comment", { by: author, task: k.id, text: c.getString("text").substring(0, 300) }))
  } catch (err) { console.log("comment hook: " + err) }
}, "comments")

// ---------- Company files: tell everyone ----------
onRecordAfterCreateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const d = e.record
    if (d.getString("area") !== "company") return
    const owner = d.getString("owner")
    pc.activeUsers(e.app).forEach((u) => { if (u.id !== owner) pc.notify(e.app, u.id, "file", { by: owner, name: d.getString("name") }) })
  } catch (err) { console.log("document hook: " + err) }
}, "documents")

// ---------- Notes: tell people when a note is newly shared with them ----------
onRecordAfterCreateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const share = e.record.getString("share"), owner = e.record.getString("owner")
    let ids = []
    if (share === "team") ids = pc.activeUsers(e.app).map((u) => u.id).filter((id) => id !== owner)
    else if (share === "people") ids = e.record.getStringSlice("people").filter((id) => id !== owner)
    ids.forEach((id) => pc.notify(e.app, id, "note", { by: owner, note: e.record.id }))
  } catch (err) { console.log("note create hook: " + err) }
}, "notes")
onRecordAfterUpdateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const list = (rec) => {
      const share = rec.getString("share"), owner = rec.getString("owner")
      if (share === "team") return pc.activeUsers(e.app).map((u) => u.id).filter((id) => id !== owner)
      if (share === "people") return rec.getStringSlice("people").filter((id) => id !== owner)
      return []
    }
    const before = list(e.record.original())
    list(e.record).filter((id) => before.indexOf(id) < 0).forEach((id) => pc.notify(e.app, id, "note", { by: e.record.getString("owner"), note: e.record.id }))
  } catch (err) { console.log("note update hook: " + err) }
}, "notes")

// ---------- Weekly reports ----------
// The numbers are always computed here, never trusted from the browser
onRecordCreateRequest((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const r = e.record
  r.set("status", "pending")
  r.set("decided_by", "")
  r.set("decided_at", "")
  r.set("comment", "")
  try { r.set("snap", pc.buildSnap(e.app, r.getString("user"), r.getString("week"))) } catch (err) { console.log("report snapshot: " + err) }
  e.next()
}, "reports")

onRecordAfterCreateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const r = e.record, uid = r.getString("user")
    const owner = e.app.findRecordById("users", uid)
    const approverRole = ["staff", "supervisor", "assistant"].indexOf(owner.getString("role")) >= 0 ? "manager" : "admin"
    e.app.findRecordsByFilter("users", "active = true && role = {:r} && id != {:u}", "", 100, 0, { r: approverRole, u: uid })
      .forEach((m) => pc.notify(e.app, m.id, "rep", { by: uid, rep: r.id }))
  } catch (err) { console.log("report create hook: " + err) }
}, "reports")

// Approving or sending back: record who did it and when, on the server
onRecordUpdateRequest((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const r = e.record, o = r.original()
  if (r.getString("status") !== o.getString("status")) {
    // only app accounts can be recorded as the approver (not the PocketBase superuser)
    if (e.auth && e.auth.collection().name === "users") r.set("decided_by", e.auth.id)
    r.set("decided_at", pc.ict().stamp)
    if (r.getString("status") === "returned" && !r.getString("comment").trim()) throw new BadRequestError("A comment is required to send a report back.")
  }
  e.next()
}, "reports")

onRecordAfterUpdateSuccess((e) => {
  e.next()
  try {
    const pc = require(`${__hooks}/lib/pc.js`)
    const r = e.record, o = r.original(), st = r.getString("status")
    if (st === o.getString("status")) return
    if (st === "approved") pc.notify(e.app, r.getString("user"), "repok", { by: r.getString("decided_by"), rep: r.id })
    if (st === "returned") pc.notify(e.app, r.getString("user"), "repback", { by: r.getString("decided_by"), rep: r.id })
  } catch (err) { console.log("report update hook: " + err) }
}, "reports")

// ---------- Link previews ----------
// A new link attachment gets its preview image and title
onRecordAfterCreateSuccess((e) => {
  e.next()
  try { require(`${__hooks}/lib/pc.js`).storePreview(e.app, e.record) } catch (err) { console.log("link preview: " + err) }
}, "attachments")
// Preview a link before it is saved (used by the Add task form)
routerAdd("GET", "/api/pc/preview", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const url = String(e.request.url.query().get("url") || "")
  if (!pc.safeURL(url)) return e.json(200, { title: "", image: "", site: "" })
  return e.json(200, pc.linkPreview(url))
}, $apis.requireAuth("users"))

// ---------- Every new notification also goes to Telegram ----------
onRecordAfterCreateSuccess((e) => {
  e.next()
  try { require(`${__hooks}/lib/pc.js`).forward(e.app, e.record) } catch (err) { console.log("telegram forward: " + err) }
}, "notifications")

// ---------- Telegram linking and webhook ----------
routerAdd("POST", "/api/pc/tg/link", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (!pc.token()) throw new BadRequestError("The Telegram bot is not set up on the server yet. Ask your admin to add TELEGRAM_BOT_TOKEN.")
  const me = pc.tg("getMe", {})
  const bot = me && me.result && me.result.username
  if (!bot) throw new BadRequestError("The Telegram bot token is not working. Ask your admin to check it.")
  const code = $security.randomStringWithAlphabet(8, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
  const u = e.app.findRecordById("users", e.auth.id)
  u.set("tg_code", code)
  e.app.save(u)
  return e.json(200, { bot: bot, code: code, url: "https://t.me/" + bot + "?start=" + code })
}, $apis.requireAuth("users"))

routerAdd("POST", "/api/pc/tg/unlink", (e) => {
  const u = e.app.findRecordById("users", e.auth.id)
  u.set("tg_chat", "")
  u.set("tg_on", false)
  u.set("tg_code", "")
  e.app.save(u)
  return e.json(200, { ok: true })
}, $apis.requireAuth("users"))

routerAdd("POST", "/api/pc/tg/hook/{secret}", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const secret = pc.hookSecret()
  if (!secret || e.request.pathValue("secret") !== secret) return e.json(403, { ok: false })
  try { pc.handleUpdate(e.app, e.requestInfo().body) } catch (err) { console.log("telegram update failed: " + err) } finally { pc.setActor("") }
  return e.json(200, { ok: true })
})

// Quick health check for setup: GET /api/pc/status
routerAdd("GET", "/api/pc/status", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  return e.json(200, { app: "preahchan-tasks", version: "1.0.0", telegram: !!pc.token(), time: pc.ict().stamp })
})

// ---------- Scheduled jobs (times are Cambodia time, checked inside) ----------
cronAdd("pc_morning", "0 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const now = pc.ict()
  // no summary on Sundays or public holidays; posting-day reminders go out every day
  if (now.hour === 8 && now.dow !== 0 && !pc.isHoliday($app, now.date)) pc.morning($app)
  if (now.hour === 8) { try { pc.postReminders($app) } catch (err) { console.log("post reminders: " + err) } }
  if (now.hour === 8) { try { pc.meetingReminders($app) } catch (err) { console.log("meeting reminders: " + err) } }
})

// Every night at 03:00 Cambodia time: remove finished tasks unchanged for 6 months
cronAdd("pc_cleanup", "0 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (pc.ict().hour === 3) pc.cleanupDone($app)
})

// 18:00 Cambodia time: shoot reminders for tomorrow every day, and on Sundays the week's schedule in the team group
// Weekly report reminder, Monday and Tuesday at 09:00 Cambodia time
cronAdd("pc_repdue", "0 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const now = pc.ict()
  if (now.hour !== 9 || (now.dow !== 1 && now.dow !== 2)) return
  try { pc.reportDue($app) } catch (err) { console.log("report reminders: " + err) }
})

cronAdd("pc_shoots", "0 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const now = pc.ict()
  if (now.hour !== 18) return
  try { pc.shootReminders($app) } catch (err) { console.log("shoot reminders: " + err) }
  if (now.dow === 0) { try { pc.shootWeek($app) } catch (err) { console.log("shoot week: " + err) } }
})

// Telegram group (admins): make a connect code, see the status, disconnect, change the language, send the schedule now
routerAdd("POST", "/api/pc/tg/group/{action}", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (e.auth.getString("role") !== "admin") throw new ForbiddenError("Only admins can set up the Telegram group.")
  const action = e.request.pathValue("action"), body = e.requestInfo().body || {}
  const g = pc.group(e.app)
  if (action === "status") return e.json(200, { connected: !!g, title: g ? g.title : "", lang: g ? g.lang : "en", telegram: !!pc.token() })
  if (action === "code") {
    if (!pc.token()) throw new BadRequestError("The Telegram bot is not set up on the server.")
    const me = pc.tg("getMe", {}), bot = me && me.result && me.result.username
    const code = $security.randomStringWithAlphabet(6, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789")
    pc.setSetting(e.app, "tg_group_code", { code: code, until: Date.now() + 3600000, lang: body.lang === "km" ? "km" : "en" })
    return e.json(200, { code: code, bot: bot || "" })
  }
  if (action === "off") { pc.setSetting(e.app, "tg_group", {}); return e.json(200, { ok: true }) }
  if (action === "lang") { if (g) { g.lang = body.lang === "km" ? "km" : "en"; pc.setSetting(e.app, "tg_group", g) } return e.json(200, { ok: true }) }
  if (action === "test") return e.json(200, { sent: pc.shootWeek(e.app) })
  throw new NotFoundError("Unknown action.")
}, $apis.requireAuth("users"))

// 17:30 Cambodia time, Monday to Saturday: "how many hours did you log today?"
cronAdd("pc_nudge", "30 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const now = pc.ict()
  if (now.hour === 17 && now.dow !== 0 && !pc.isHoliday($app, now.date)) pc.nudge($app)
})

cronAdd("pc_note_reminders", "* * * * *", () => {
  require(`${__hooks}/lib/pc.js`).noteReminders($app)
})

// ---------- Shared descriptions ----------
// Open a shared description. Works with or without login.
routerAdd("GET", "/api/pc/doc/{token}", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const task = pc.docTask(e.app, e.request.pathValue("token"))
  const user = e.auth && e.auth.collection().name === "users" ? e.auth : null
  const mode = task ? pc.docMode(e.app, user, task) : ""
  if (!task || !mode) return e.json(404, { message: "This link isn't shared." })
  let client = ""
  try { if (task.getString("client")) client = e.app.findRecordById("clients", task.getString("client")).getString("name") } catch (err) {}
  return e.json(200, { title: task.getString("title"), client: client, body: pc.cleanHTML(task.getString("body")), mode: mode, full: pc.taskFull(e.app, user, task), id: pc.taskFull(e.app, user, task) ? task.id : "", updated: String(task.getString("updated")), atts: pc.docAtts(e.app, task) })
})

// A shared attachment's file (or a link's stored preview image), streamed only when the link and the task allow it
routerAdd("GET", "/api/pc/doc/{token}/att/{id}", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const task = pc.docTask(e.app, e.request.pathValue("token"))
  const user = e.auth && e.auth.collection().name === "users" ? e.auth : null
  if (!task || !pc.docMode(e.app, user, task)) throw new NotFoundError("This link isn't shared.")
  let a
  try { a = e.app.findRecordById("attachments", e.request.pathValue("id")) } catch (err) { throw new NotFoundError("Not found.") }
  if (a.getString("task") !== task.id) throw new NotFoundError("Not found.")
  const kind = a.getString("kind"), q = e.request.url.query()
  if (kind === "link" ? task.getBool("share_nolinks") : task.getBool("share_nofiles")) throw new NotFoundError("Not found.")
  const field = kind === "link" ? "preview_image" : "file", fname = a.getString(field)
  if (!fname) throw new NotFoundError("Not found.")
  const fsys = e.app.newFilesystem()
  let rd = null
  try {
    rd = fsys.getFile(a.baseFilesPath() + "/" + fname)
    const nice = String(a.getString("name") || fname).replace(/["\r\n\\]/g, "").substring(0, 150)
    e.response.header().set("Content-Disposition", (q.get("dl") ? "attachment" : "inline") + "; filename=\"" + nice.replace(/[^\x20-\x7e]/g, "_") + "\"; filename*=UTF-8''" + encodeURIComponent(nice))
    e.response.header().set("Cache-Control", "private, max-age=3600")
    e.response.header().set("X-Content-Type-Options", "nosniff")
    let ct = rd.contentType() || "application/octet-stream"
    if (!/^(image\/(png|jpe?g|webp|gif|avif)|video\/)/i.test(ct)) { ct = "application/octet-stream"; e.response.header().set("Content-Disposition", "attachment; filename=\"" + nice.replace(/[^\x20-\x7e]/g, "_") + "\"") }
    return e.stream(200, ct, rd)
  } finally { try { if (rd) rd.close() } catch (err) {} try { fsys.close() } catch (err) {} }
})

// Save a shared description (edit links). Guests give a name.
routerAdd("POST", "/api/pc/doc/{token}", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const token = e.request.pathValue("token"), task = pc.docTask(e.app, token)
  const user = e.auth && e.auth.collection().name === "users" ? e.auth : null
  if (!task || pc.docMode(e.app, user, task) !== "edit") throw new ForbiddenError("This link can't be edited.")
  const body = e.requestInfo().body || {}
  const name = user ? user.getString("name") || user.getString("username") : String(body.name || "").trim().substring(0, 60)
  if (!name) throw new BadRequestError("Please type your name.")
  const html = pc.cleanHTML(body.body)
  if (html.length > 100000) throw new BadRequestError("The description is too long.")
  const st = $app.store(), key = "docrate:" + token, now = Date.now()
  if (now - (st.get(key) || 0) < 2000) throw new BadRequestError("Saving too fast. Wait a moment and try again.")
  st.set(key, now)
  const before = task.getString("body")
  if (html === pc.cleanHTML(before)) return e.json(200, { ok: true, same: true })
  task.set("body", html)
  task.set("desc", html.replace(/<(br|\/p|\/div|\/li|\/h3|\/h4|\/tr)>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\n{3,}/g, "\n\n").trim().substring(0, 2000))
  st.set("docsave:" + task.id, 1)
  pc.setActor(user ? user.id : "")
  try { e.app.save(task) } finally { st.remove("docsave:" + task.id); pc.setActor("") }
  try { pc.addVersion(e.app, task, before, { user: user ? user.id : "", name: name, via: user ? "team" : "link" }) } catch (err) { console.log("doc version: " + err) }
  // tell the task's people (not the editor), at most once per 30 minutes per editor
  try {
    if (!pc.taskFull(e.app, user, task)) {
      const nk = "docnote:" + task.id + ":" + name.toLowerCase()
      if (now - (st.get(nk) || 0) > 30 * 60000) {
        st.set(nk, now)
        const ids = [task.getString("assignee"), task.getString("creator")].concat(task.getStringSlice("helpers")).filter((x, i, a) => x && a.indexOf(x) === i && (!user || x !== user.id))
        ids.forEach((id) => { try { pc.notify(e.app, id, "docedit", { task: task.id, name: name }) } catch (err) {} })
      }
    }
  } catch (err) { console.log("doc edit notice: " + err) }
  return e.json(200, { ok: true })
})

// Change sharing (creator, managers, assistant managers, admin)
routerAdd("POST", "/api/pc/doc-share", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const b = e.requestInfo().body || {}
  let task
  try { task = e.app.findRecordById("tasks", String(b.task || "")) } catch (err) { throw new NotFoundError("Task not found.") }
  const user = e.app.findRecordById("users", e.auth.id)
  if (!pc.canShareDoc(user, task)) throw new ForbiddenError("Only the task's creator or a manager can change sharing.")
  const okMode = (v) => (v === "view" || v === "edit") ? v : ""
  const team = okMode(b.team), pub = okMode(b.public)
  let exp = String(b.exp || "")
  if (exp && !/^\d{4}-\d{2}-\d{2}$/.test(exp)) exp = ""
  task.set("share_team", team); task.set("share_public", pub); task.set("share_exp", exp)
  if (b.files != null) task.set("share_nofiles", !b.files)
  if (b.links != null) task.set("share_nolinks", !b.links)
  if (!task.getString("share_token") || b.newLink) task.set("share_token", pc.newToken())
  pc.setActor(user.id)
  try { e.app.save(task) } finally { pc.setActor("") }
  return e.json(200, { token: task.getString("share_token"), team: team, public: pub, exp: exp, files: !task.getBool("share_nofiles"), links: !task.getBool("share_nolinks") })
}, $apis.requireAuth("users"))

// ---------- Equipment for shoots ----------
// action: save (packing list), out (check out), in (check in), item (managers; do: fixed / found / repair / lost)
routerAdd("POST", "/api/pc/gear", (e) => {
  const gear = require(`${__hooks}/lib/gear.js`), pc = require(`${__hooks}/lib/pc.js`)
  const body = e.requestInfo().body || {}
  const user = e.app.findRecordById("users", e.auth.id)
  pc.setActor(user.id)
  try {
    const a = String(body.action || "")
    if (a === "save") return e.json(200, { gear: gear.save(e.app, user, body) })
    if (a === "out") return e.json(200, { gear: gear.checkout(e.app, user, body) })
    if (a === "in") return e.json(200, { gear: gear.checkin(e.app, user, body) })
    if (a === "item") return e.json(200, gear.item(e.app, user, body))
    if (a === "ask") return e.json(200, gear.ask(e.app, user, body))
    if (a === "approve") return e.json(200, gear.decide(e.app, user, body, true))
    if (a === "reject") return e.json(200, gear.decide(e.app, user, body, false))
    throw new BadRequestError("Unknown action.")
  } finally { pc.setActor("") }
}, $apis.requireAuth("users"))
// Equipment list: admins and managers add and change items straight away. A supervisor or assistant manager
// adds an item that waits for approval (pending), and a change of the number owned becomes a request (req_qty).
onRecordCreateRequest((e) => {
  const gear = require(`${__hooks}/lib/gear.js`)
  const user = e.auth && e.auth.collection().name === "users" ? e.auth : null
  const r = e.record
  r.set("req_qty", 0)
  if (user && !gear.canApprove(user)) { r.set("pending", true); r.set("req_by", user.id); r.set("repair", 0); r.set("lost", 0) }
  else { r.set("pending", false); r.set("req_by", ""); r.set("req_note", "") }
  e.next()
  if (user && !gear.canApprove(user)) { try { gear.askNotice(e.app, r, user.id) } catch (err) { console.log("gear request notice: " + err) } }
  else if (user) { try { gear.log(e.app, r.id, null, user.id, "added", r.getInt("qty"), "") } catch (err) {} }
}, "equipment")
onRecordUpdateRequest((e) => {
  const gear = require(`${__hooks}/lib/gear.js`)
  const user = e.auth && e.auth.collection().name === "users" ? e.auth : null
  if (!user || gear.canApprove(user)) {
    // approving goes through POST /api/pc/gear; a manager's own edit keeps the open request as it is
    const o = e.record.original(); ["pending", "req_qty", "req_by", "req_note"].forEach((f) => e.record.set(f, o.get(f)))
    return e.next()
  }
  const r = e.record, o = r.original()
  ;["pending", "req_qty", "req_by", "req_note", "repair", "lost"].forEach((f) => r.set(f, o.get(f)))
  let asked = 0
  // a waiting item can still be changed by the person who asked; an approved item's number becomes a request
  if (!o.getBool("pending") && r.getInt("qty") !== o.getInt("qty")) { asked = r.getInt("qty"); r.set("qty", o.getInt("qty")); r.set("req_qty", asked); r.set("req_by", user.id); r.set("req_note", "") }
  e.next()
  if (asked) { try { gear.askNotice(e.app, r, user.id) } catch (err) { console.log("gear request notice: " + err) } }
}, "equipment")
// who has what now, and the shoots it is booked for
routerAdd("GET", "/api/pc/gear/status", (e) => {
  return e.json(200, require(`${__hooks}/lib/gear.js`).status(e.app))
}, $apis.requireAuth("users"))
// every hour: check-in reminders (2 hours after the shoot) and, from 08:00 the next day, a note to managers
cronAdd("pc_gear", "0 * * * *", () => {
  try { require(`${__hooks}/lib/gear.js`).remind($app) } catch (err) { console.log("gear reminders: " + err) }
})

// ---------- Shot list and storyboard ----------
// action: ask (ask managers to approve), ok (managers approve), undo (managers take the approval back)
routerAdd("POST", "/api/pc/sb", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const body = e.requestInfo().body || {}
  const user = e.app.findRecordById("users", e.auth.id), lang = pc.lang(user)
  let task
  try { task = e.app.findRecordById("tasks", String(body.task || "")) } catch (err) { throw new NotFoundError("Task not found.") }
  if (!pc.taskFull(e.app, user, task)) throw new ForbiddenError(pc.t(lang, "notYours"))
  const a = String(body.action || "")
  if (a === "ask") {
    e.app.findRecordsByFilter("users", "active = true && (role = 'manager' || role = 'assistant' || role = 'admin')", "", 100, 0)
      .forEach((u) => { if (u.id !== user.id) { try { pc.notify(e.app, u.id, "sbask", { by: user.id, task: task.id }) } catch (err) {} } })
    return e.json(200, { asked: true })
  }
  if (!pc.isMgrRole(user)) throw new ForbiddenError(pc.t(lang, "notAllowed"))
  pc.setActor(user.id)
  try {
    if (a === "ok") {
      task.set("sb_ok_by", user.id); task.set("sb_ok_at", pc.ict().stamp); e.app.save(task)
      const plan = pc.planOf(task), who = pc.planPeople([task.getString("assignee")].concat(task.getStringSlice("helpers")))
      pc.schedStages(e.app).forEach((s) => pc.planPeople(plan[s.id]).forEach((u) => { if (who.indexOf(u) < 0) who.push(u) }))
      who.forEach((u) => { if (u !== user.id) { try { pc.notify(e.app, u, "sbok", { by: user.id, task: task.id }) } catch (err) {} } })
    } else if (a === "undo") { task.set("sb_ok_by", ""); task.set("sb_ok_at", ""); e.app.save(task) }
    else throw new BadRequestError("Unknown action.")
  } finally { pc.setActor("") }
  return e.json(200, { by: task.getString("sb_ok_by"), at: task.getString("sb_ok_at") })
}, $apis.requireAuth("users"))
// a shot added, changed or removed by someone who is not a manager after approval: the storyboard needs approval again
onRecordCreateRequest((e) => { e.next(); require(`${__hooks}/lib/pc.js`).shotChanged(e, true) }, "shots")
onRecordDeleteRequest((e) => { e.next(); require(`${__hooks}/lib/pc.js`).shotChanged(e, true) }, "shots")
onRecordUpdateRequest((e) => {
  const o = e.record.original()
  const content = ["scene", "size", "move", "action", "audio", "dur", "image", "must"].some((f) => String(e.record.get(f)) !== String(o.get(f)))
  e.next(); require(`${__hooks}/lib/pc.js`).shotChanged(e, content)
}, "shots")

// ---------- Captions and scripts ----------
// action: ask (ask managers to approve a task's texts), ok (managers approve one text), undo (managers take it back)
routerAdd("POST", "/api/pc/copy", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const body = e.requestInfo().body || {}
  const user = e.app.findRecordById("users", e.auth.id), lang = pc.lang(user)
  const a = String(body.action || "")
  let item = null, task
  try {
    if (a !== "ask") item = e.app.findRecordById("copies", String(body.id || ""))
    task = e.app.findRecordById("tasks", item ? item.getString("task") : String(body.task || ""))
  } catch (err) { throw new NotFoundError("Not found.") }
  if (!pc.taskFull(e.app, user, task)) throw new ForbiddenError(pc.t(lang, "notYours"))
  if (a === "ask") {
    e.app.findRecordsByFilter("users", "active = true && (role = 'manager' || role = 'assistant' || role = 'admin')", "", 100, 0)
      .forEach((u) => { if (u.id !== user.id) { try { pc.notify(e.app, u.id, "cpask", { by: user.id, task: task.id }) } catch (err) {} } })
    return e.json(200, { asked: true })
  }
  if (!pc.isMgrRole(user)) throw new ForbiddenError(pc.t(lang, "notAllowed"))
  if (a === "ok") {
    item.set("ok_by", user.id); item.set("ok_at", pc.ict().stamp); e.app.save(item)
    const who = []
    ;[task.getString("assignee"), item.getString("by"), item.getString("edited_by")].forEach((u) => { if (u && u !== user.id && who.indexOf(u) < 0) who.push(u) })
    who.forEach((u) => { try { pc.notify(e.app, u, "cpok", { by: user.id, task: task.id }) } catch (err) {} })
  } else if (a === "undo") { item.set("ok_by", ""); item.set("ok_at", ""); e.app.save(item) }
  else throw new BadRequestError("Unknown action.")
  return e.json(200, { by: item.getString("ok_by"), at: item.getString("ok_at") })
}, $apis.requireAuth("users"))
onRecordCreateRequest((e) => {
  if (e.auth && e.auth.collection().name === "users") { e.record.set("ok_by", ""); e.record.set("ok_at", ""); e.record.set("edited_by", e.auth.id) }
  e.next()
}, "copies")
onRecordUpdateRequest((e) => {
  if (e.auth && e.auth.collection().name === "users") {
    const o = e.record.original()
    const changed = (f) => String(e.record.get(f)) !== String(o.get(f))
    if (["ok_by", "ok_at"].some(changed)) throw new ForbiddenError("Only a manager can approve.")
    if (["kind", "platform", "km", "en", "tags"].some(changed)) {
      e.record.set("edited_by", e.auth.id)
      if (!require(`${__hooks}/lib/pc.js`).isMgrRole(e.auth)) { e.record.set("ok_by", ""); e.record.set("ok_at", "") }
    }
  }
  e.next()
}, "copies")

// Handbook changed in a way everyone must read again: notify every active user (except the editor)
routerAdd("POST", "/api/pc/handbook/notify", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (["admin", "manager"].indexOf(e.auth.getString("role")) < 0) throw new ForbiddenError("Only admins and managers can edit the handbook.")
  const body = e.requestInfo().body || {}
  const title = String(body.title || "").slice(0, 120)
  let n = 0
  pc.activeUsers(e.app).forEach((u) => { if (u.id === e.auth.id) return; try { pc.notify(e.app, u.id, "hbook", { by: e.auth.id, title: title }); n++ } catch (err) {} })
  return e.json(200, { sent: n })
}, $apis.requireAuth("users"))

// ---------- Backups ----------
// Admins download a spreadsheet of the data in the app; the app remembers when, and reminds them weekly.
routerAdd("POST", "/api/pc/backup/done", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (e.auth.getString("role") !== "admin") throw new ForbiddenError("Only admins can download backups.")
  pc.setSetting(e.app, "backup_last", { at: pc.ict().stamp, by: e.auth.id })
  return e.json(200, pc.getSetting(e.app, "backup_last"))
}, $apis.requireAuth("users"))
routerAdd("GET", "/api/pc/backup/status", (e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (e.auth.getString("role") !== "admin") throw new ForbiddenError("Only admins can download backups.")
  let cron = ""
  try { cron = e.app.settings().backups.cron } catch (err) {}
  return e.json(200, { last: pc.getSetting(e.app, "backup_last"), auto: cron })
}, $apis.requireAuth("users"))
// Monday 09:00 Cambodia time: admins who have not downloaded a backup for 6 days get a reminder
cronAdd("pc_backupdue", "0 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const now = pc.ict()
  if (now.hour !== 9 || now.dow !== 1) return
  const last = pc.getSetting($app, "backup_last")
  if (last && last.at && last.at.slice(0, 10) >= pc.addDays(now.date, -6)) return
  $app.findRecordsByFilter("users", "active = true && role = 'admin'", "", 20, 0).forEach((u) => { try { pc.notify($app, u.id, "backupdue", { last: last ? last.at : "" }) } catch (err) {} })
})

// ---------- Creative hub ----------
// Only admin/manager approve tutorials (ok), mark team picks (pick) and required-for positions (req_pos).
// Inspiration cards are visible to everyone at once; a tutorial from anyone else waits for approval.
onRecordCreateRequest((e) => {
  const ed = e.auth && ["admin", "manager"].indexOf(e.auth.getString("role")) >= 0
  if (!ed) { e.record.set("pick", false); e.record.set("req_pos", []); e.record.set("ok", e.record.getString("kind") === "inspo") }
  e.next()
}, "refs")
onRecordUpdateRequest((e) => {
  const ed = e.auth && ["admin", "manager"].indexOf(e.auth.getString("role")) >= 0
  if (!ed) {
    const o = e.record.original()
    e.record.set("pick", o.getBool("pick")); e.record.set("req_pos", o.get("req_pos"))
    const k = e.record.getString("kind")
    e.record.set("ok", k === "inspo" ? true : (o.getString("kind") === "learn" ? o.getBool("ok") : false))
  }
  e.next()
}, "refs")
// Fetch a preview picture (and title) for a saved link from a few known public sites, and store it on the card.
// Only these hosts are fetched, so the server never opens addresses inside the office network.
routerAdd("POST", "/api/pc/refthumb", (e) => {
  const body = e.requestInfo().body || {}
  let r
  try { r = e.app.findRecordById("refs", String(body.id || "")) } catch (x) { throw new NotFoundError("Not found.") }
  const ed = ["admin", "manager"].indexOf(e.auth.getString("role")) >= 0
  if (r.getString("by") !== e.auth.id && !ed) throw new ForbiddenError("Not yours.")
  const url = r.getString("url")
  const m = /^https:\/\/([^\/?#:]+)/i.exec(url)
  if (!m) return e.json(200, { ok: false })
  const host = m[1].toLowerCase().replace(/^www\./, "").replace(/^m\./, "")
  const allowed = ["youtube.com", "youtu.be", "vimeo.com", "tiktok.com", "vt.tiktok.com", "behance.net", "dribbble.com", "pinterest.com", "pin.it", "canva.com", "facebook.com", "instagram.com"]
  if (!allowed.some((h) => host === h || host.endsWith("." + h))) return e.json(200, { ok: false })
  const get = (u) => { const res = $http.send({ url: u, method: "GET", timeout: 12, headers: { "User-Agent": "Mozilla/5.0 (compatible; PreahchanTasks/1.0)", "Accept-Language": "en" } }); return res.statusCode === 200 ? toString(res.body) : "" }
  const unent = (s) => String(s || "").replace(/&amp;/g, "&").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  let img = "", title = ""
  try {
    const yt = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/.exec(url)
    if (yt) {
      img = "https://i.ytimg.com/vi/" + yt[1] + "/hqdefault.jpg"
      try { title = JSON.parse(get("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(url)) || "{}").title || "" } catch (x) {}
    } else if (host === "vimeo.com" || host.endsWith(".vimeo.com")) {
      const j = JSON.parse(get("https://vimeo.com/api/oembed.json?url=" + encodeURIComponent(url)) || "{}"); img = j.thumbnail_url || ""; title = j.title || ""
    } else if (host === "tiktok.com" || host.endsWith(".tiktok.com")) {
      const j = JSON.parse(get("https://www.tiktok.com/oembed?url=" + encodeURIComponent(url)) || "{}"); img = j.thumbnail_url || ""; title = j.title || ""
    } else {
      const html = get(url).slice(0, 400000)
      const mi = /<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i.exec(html) || /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i.exec(html)
      const mt = /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i.exec(html) || /<title[^>]*>([^<]{1,200})<\/title>/i.exec(html)
      img = mi ? unent(mi[1]) : ""; title = mt ? unent(mt[1]) : ""
    }
  } catch (x) { console.log("refthumb fetch failed: " + x) }
  let changed = false
  if (title && !r.getString("title")) { r.set("title", String(title).slice(0, 200)); changed = true }
  if (img && /^https:\/\//i.test(img) && !/^https:\/\/(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/i.test(img) && !r.getString("file")) {
    try { const f = $filesystem.fileFromURL(img, 15); r.set("file", f); changed = true } catch (x) { console.log("refthumb image failed: " + x) }
  }
  if (changed) e.app.save(r)
  return e.json(200, { ok: changed })
}, $apis.requireAuth("users"))

// ---------- Proposals ----------
// Admin and manager build proposals in the app; the client opens /p.html#TOKEN without login.
// A draft opens only for a logged-in admin/manager (preview). App users opening a link are not counted as views.
onRecordCreateRequest((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const r = e.record, year = pc.ict().date.slice(0, 4)
  let n = 0
  try { const last = e.app.findRecordsByFilter("proposals", "number ~ {:p}", "-number", 1, 0, { p: "P-" + year + "-" }); if (last.length) n = parseInt(last[0].getString("number").split("-")[2], 10) || 0 } catch (err) {}
  r.set("number", "P-" + year + "-" + String(n + 1).padStart(3, "0"))
  if (!/^[A-Za-z0-9]{24,64}$/.test(r.getString("token"))) r.set("token", $security.randomString(32))
  r.set("by", e.auth.id)
  if (!r.getString("status")) r.set("status", "draft")
  ;["views", "viewed_at", "last_view", "accepted_at", "accept", "sent_at"].forEach((f) => r.set(f, f === "views" ? 0 : (f === "accept" ? null : "")))
  r.set("log", [{ ev: "created", at: pc.ict().stamp, by: e.auth.id }])
  e.next()
}, "proposals")
onRecordUpdateRequest((e) => {
  const pc = require(`${__hooks}/lib/pc.js`)
  const r = e.record, o = r.original()
  // what the client did is kept as it happened
  ;["number", "by", "views", "viewed_at", "last_view", "accepted_at", "accept", "sig"].forEach((f) => r.set(f, o.get(f)))
  if (!/^[A-Za-z0-9]{24,64}$/.test(r.getString("token"))) r.set("token", o.getString("token"))
  const st = r.getString("status")
  if (st !== o.getString("status")) {
    const l = require(`${__hooks}/lib/prop.js`).json(o, "log", [])
    l.push({ ev: "status", to: st, at: pc.ict().stamp, by: e.auth.id })
    if (st === "sent" && !o.getString("sent_at")) r.set("sent_at", pc.ict().stamp)
    r.set("log", l.slice(-100))
  } else r.set("log", o.get("log"))
  e.next()
}, "proposals")

routerAdd("GET", "/api/pc/prop/{token}", (e) => {
  const P = require(`${__hooks}/lib/prop.js`)
  const r = P.find(e.app, e.request.pathValue("token"))
  const ed = P.isEd(e.auth)
  if (!r || (r.getString("status") === "draft" && !ed)) return e.json(404, { message: "This proposal link isn't active." })
  if (!P.isUser(e.auth) && r.getString("status") !== "draft") { try { P.viewed(e.app, r) } catch (err) { console.log("proposal view: " + err) } }
  e.response.header().set("Cache-Control", "no-store")
  return e.json(200, P.publicData(e.app, r, r.getString("status") === "draft"))
})
routerAdd("GET", "/api/pc/prop/{token}/img", (e) => {
  const P = require(`${__hooks}/lib/prop.js`)
  const r = P.find(e.app, e.request.pathValue("token"))
  // drafts too: an <img> can't send the login, and the 32-letter link is the secret either way
  if (!r) throw new NotFoundError("Not found.")
  return P.image(e, r, e.request.url.query().get("f"))
})
// The client accepts: name, position, chosen package or services, drawn signature (multipart "sig", PNG)
routerAdd("POST", "/api/pc/prop/{token}/accept", (e) => {
  const P = require(`${__hooks}/lib/prop.js`), pc = require(`${__hooks}/lib/pc.js`)
  const token = e.request.pathValue("token"), r = P.find(e.app, token)
  if (!r) throw new NotFoundError("This proposal link isn't active.")
  const st = r.getString("status")
  if (st === "accepted") throw new BadRequestError("This proposal is already accepted.")
  if ((st !== "sent" && st !== "viewed") || P.expired(r)) throw new BadRequestError("This proposal can't be accepted any more. Please contact us for an updated one.")
  const store = $app.store(), key = "propacc:" + token, now = Date.now()
  if (now - (store.get(key) || 0) < 5000) throw new BadRequestError("Please wait a moment and try again.")
  store.set(key, now)
  const b = e.requestInfo().body || {}
  const name = String(b.name || "").trim().slice(0, 100), role = String(b.role || "").trim().slice(0, 100), note = String(b.note || "").trim().slice(0, 2000)
  if (!name) throw new BadRequestError("Please type your name.")
  if (String(b.agree) !== "true" && b.agree !== true) throw new BadRequestError("Please tick that you agree.")
  let pick = {}
  try { pick = JSON.parse(String(b.pick || "{}")) || {} } catch (err) {}
  const data = P.json(r, "data", {}), secs = (data.sections || []).filter((s) => s && s.on !== false)
  const pk = secs.find((s) => s.k === "packages"), sv = secs.find((s) => s.k === "services")
  let pkg = ""
  if (pk && (pk.items || []).length) {
    const it = (pk.items || [])[parseInt(pick.pkg, 10)]
    if (!it) throw new BadRequestError("Please choose a package.")
    pkg = String(it.title || "").slice(0, 200)
  }
  const items = r.getString("type") === "menu" && sv ? (Array.isArray(pick.items) ? pick.items : []).map((i) => (sv.items || [])[parseInt(i, 10)]).filter(Boolean).map((x) => String(x.title || "").slice(0, 200)).slice(0, 50) : []
  if (r.getString("type") === "menu" && sv && (sv.items || []).length && !items.length) throw new BadRequestError("Please tick at least one service.")
  const files = e.findUploadedFiles("sig") || []
  if (!files.length) throw new BadRequestError("Please sign in the box.")
  if (files[0].size > 1048576) throw new BadRequestError("The signature is too large.")
  files[0].name = "signature.png"
  r.set("sig", files[0])
  r.set("accept", { name: name, role: role, note: note, pkg: pkg, items: items, ip: e.realIP() })
  r.set("accepted_at", pc.ict().stamp)
  r.set("status", "accepted")
  P.addLog(r, "accept", { name: name, pkg: pkg })
  e.app.save(r)
  P.tell(e.app, r, "accept", { name: name, pkg: pkg || items.join(", ") }, true)
  return e.json(200, P.publicData(e.app, r, false))
})
// The client asks a question or for changes
routerAdd("POST", "/api/pc/prop/{token}/ask", (e) => {
  const P = require(`${__hooks}/lib/prop.js`)
  const token = e.request.pathValue("token"), r = P.find(e.app, token)
  if (!r || r.getString("status") === "draft") throw new NotFoundError("This proposal link isn't active.")
  const store = $app.store(), key = "propask:" + token, now = Date.now()
  if (now - (store.get(key) || 0) < 30000) throw new BadRequestError("Message already sent. Please wait a moment before sending another.")
  const b = e.requestInfo().body || {}
  const name = String(b.name || "").trim().slice(0, 100), msg = String(b.msg || "").trim().slice(0, 2000)
  if (!name || !msg) throw new BadRequestError("Please type your name and message.")
  store.set(key, now)
  P.addLog(r, "ask", { name: name, msg: msg })
  e.app.saveNoValidate(r)
  P.tell(e.app, r, "ask", { name: name, msg: msg.slice(0, 500) })
  return e.json(200, { ok: true })
})
cronAdd("pc_props", "0 * * * *", () => {
  const pc = require(`${__hooks}/lib/pc.js`)
  if (pc.ict().hour !== 9) return
  try { require(`${__hooks}/lib/prop.js`).daily($app) } catch (err) { console.log("proposals daily: " + err) }
})
