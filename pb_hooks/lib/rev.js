/// <reference path="../../pb_data/types.d.ts" />
// Revision rounds: a review stage sends the task back to an earlier stage as round N.
// Only the routes in main.pb.js call this; the revisions collection is server-written.
const pc = require(`${__hooks}/lib/pc.js`)

const DEFAULT_LIMIT = 3, UNLIMITED = 99

module.exports = {
  isMgr(user) { const r = user ? user.getString("role") : ""; return r === "admin" || r === "manager" },
  // rounds included for a client: 0 = default 3, 99 = unlimited (returned as 0 = no limit)
  limitOf(app, clientId) {
    let v = 0
    try { if (clientId) v = app.findRecordById("clients", clientId).getInt("rev_limit") } catch (e) {}
    if (v >= UNLIMITED) return 0
    return v > 0 ? v : DEFAULT_LIMIT
  },
  // the price of one extra round from the proposal library ("Extra round of revisions"), else 0
  extraPrice(app) {
    try {
      const r = app.findRecordsByFilter("prop_lib", "kind = 'extra' && off = false && title ~ 'revision'", "sort", 1, 0)
      if (r.length) return r[0].getFloat("price")
    } catch (e) {}
    return 0
  },
  managers(app) { return app.findRecordsByFilter("users", "active = true && (role = 'admin' || role = 'manager')", "", 50, 0).map((u) => u.id) },

  // Send the task back. opts: { note, reason, to_stage, to_user, due, decision, price, dnote, files: [File] }
  revise(app, actor, task, opts) {
    const lang = pc.lang(actor), role = actor.getString("role")
    const flow = pc.taskFlow(app, task)
    const cur = flow.find((s) => s.id === task.getString("stage"))
    if (!cur || cur.getBool("done") || task.getString("status") === "done") throw new BadRequestError(pc.t(lang, "lastStep"))
    if (!cur.getBool("review")) throw new BadRequestError(pc.t(lang, "revNotReview"))
    const worker = task.getString("assignee"), helpers = task.getStringSlice("helpers")
    let allowed = worker === actor.id || helpers.indexOf(actor.id) >= 0 || role === "admin" || role === "manager" || role === "assistant"
    if (!allowed && role === "supervisor") { try { allowed = app.findRecordById("users", worker).getStringSlice("supervisors").indexOf(actor.id) >= 0 } catch (e) {} }
    if (!allowed) throw new ForbiddenError(pc.t(lang, "notYours"))
    const note = String(opts.note || "").trim().substring(0, 4000)
    if (!note) throw new BadRequestError(pc.t(lang, "revNote"))
    const reason = opts.reason === "ours" ? "ours" : "client"
    const ci = flow.findIndex((s) => s.id === cur.id), ti = flow.findIndex((s) => s.id === String(opts.to_stage || ""))
    if (ti < 0 || ti >= ci) throw new BadRequestError(pc.t(lang, "revStage"))
    const to = flow[ti]
    let toUser = String(opts.to_user || "")
    if (!toUser) toUser = pc.planPeople(pc.planOf(task)[to.id])[0] || ""
    try { if (!app.findRecordById("users", toUser).getBool("active")) throw new Error("inactive") } catch (e) { throw new BadRequestError(pc.t(lang, "nextNeeded")) }
    const due = /^\d{4}-\d{2}-\d{2}$/.test(String(opts.due || "")) ? String(opts.due) : task.getString("due")

    // the round number counts every round; the limit only counts the client's
    const before = app.findRecordsByFilter("revisions", "task = {:t}", "", 500, 0, { t: task.id })
    const n = before.length + 1
    const cn = before.filter((r) => r.getString("reason") === "client").length + (reason === "client" ? 1 : 0)
    const client = task.getString("client")
    const lim = this.limitOf(app, client)
    const over = reason === "client" && lim > 0 && cn > lim
    const now = pc.ict()

    // an earlier round still open is closed by this one
    const prev = pc.jsonOf(task, "rev")
    if (prev && prev.open && prev.id) { try { const p = app.findRecordById("revisions", prev.id); if (!p.getString("closed_at")) { p.set("closed_at", now.stamp); app.saveNoValidate(p) } } catch (e) {} }

    const r = new Record(app.findCollectionByNameOrId("revisions"))
    r.set("task", task.id); if (client) r.set("client", client)
    r.set("n", n); r.set("cn", cn); r.set("reason", reason); r.set("note", note)
    r.set("from_stage", cur.id); r.set("to_stage", to.id); r.set("to_user", toUser); r.set("by", actor.id)
    r.set("due", due); r.set("lim", lim); r.set("over", over); r.set("at", now.stamp)
    if (over && this.isMgr(actor) && (opts.decision === "charge" || opts.decision === "free")) this.applyDecision(app, actor, r, opts)
    const files = (opts.files || []).slice(0, 6)
    if (files.length) r.set("files", files)
    app.save(r)

    // the task jumps back; the plan keeps the person for that stage
    const plan = pc.planOf(task)
    plan[to.id] = to.getBool("team") ? pc.planPeople([toUser].concat(pc.planPeople(plan[to.id]))) : toUser
    task.set("plan", plan)
    task.set("stage", to.id); task.set("assignee", toUser); task.set("helpers", to.getBool("team") ? pc.planPeople(plan[to.id]).filter((u) => u !== toUser) : [])
    task.set("timer", null)
    // a later date set with the round goes into the task's date history
    const old = task.getString("due").substring(0, 10)
    if (due && old && due > old) { require(`${__hooks}/lib/due.js`).addLog(task, { from: old, to: due, reason: reason === "ours" ? "rework" : "rev", note: "R" + n + ": " + note.substring(0, 200), by: actor.id }); task.set("due_req", null) }
    if (due) task.set("due", due)
    if (task.getString("status") === "done") task.set("status", "todo")
    task.set("rev", { n: n, c: cn, open: true, from: cur.id, to: to.id, reason: reason, id: r.id, over: over })
    // the tasks hook would send "your turn": this round sends its own message instead
    $app.store().set("revquiet:" + task.id, Date.now())
    try { app.save(task) } finally { $app.store().remove("revquiet:" + task.id) }

    try { pc.notify(app, toUser, "rev", { by: actor.id, task: task.id, n: n, note: note.substring(0, 300), rev: r.id }) } catch (e) {}
    if (over && !r.getString("decision")) {
      let cname = ""; try { cname = app.findRecordById("clients", client).getString("name") } catch (e) {}
      this.managers(app).forEach((u) => { if (u !== actor.id) { try { pc.notify(app, u, "revover", { by: actor.id, task: task.id, n: n, lim: lim, client: cname, rev: r.id }) } catch (e) {} } })
    }
    return { id: r.id, n: n, cn: cn, lim: lim, over: over, stage: to.id, to: toUser }
  },

  applyDecision(app, actor, r, opts) {
    const d = opts.decision === "charge" ? "charge" : "free"
    let price = parseFloat(opts.price)
    if (!(price >= 0)) price = d === "charge" ? this.extraPrice(app) : 0
    r.set("decision", d); r.set("price", d === "charge" ? Math.round(price * 100) / 100 : 0)
    r.set("decide_note", String(opts.dnote || "").substring(0, 500)); r.set("decided_by", actor.id)
    if (d === "free") r.set("billed", false)
  },

  // Manager: charge or free for a round over the limit; or mark a charged round as billed
  decide(app, actor, id, opts) {
    if (!this.isMgr(actor)) throw new ForbiddenError("Only an admin or manager can decide this.")
    let r
    try { r = app.findRecordById("revisions", String(id || "")) } catch (e) { throw new NotFoundError("Round not found.") }
    if (opts.decision === "charge" || opts.decision === "free") {
      if (opts.decision === "free" && !String(opts.dnote || "").trim()) throw new BadRequestError(pc.t(pc.lang(actor), "revWhyFree"))
      this.applyDecision(app, actor, r, opts)
    } else if (opts.decision === "") {
      r.set("decision", ""); r.set("price", 0); r.set("decide_note", ""); r.set("decided_by", ""); r.set("billed", false)
    }
    if (opts.billed !== undefined && opts.billed !== null) r.set("billed", !!opts.billed && r.getString("decision") === "charge")
    app.saveNoValidate(r)
    return { id: r.id, decision: r.getString("decision"), price: r.getFloat("price"), billed: r.getBool("billed") }
  },
}
