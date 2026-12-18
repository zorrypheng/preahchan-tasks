// Equipment for shoots: packing list, check-out, check-in, the equipment status and the reminders.
// tasks.gear = { stageId: { items: [{ eq, name, qty, back, bad, note }], extras: [{ name, qty, back, note }],
//   state: "plan" | "out" | "back", by, at, out_by, out_at, in_by, in_at, miss, dmg, r1, r2 } }
// Only this file writes tasks.gear; the tasks update hook refuses changes to it from the app.
const pc = require(`${__hooks}/lib/pc.js`)
const int = (v, lo, hi) => { v = Math.floor(Number(v) || 0); return v < lo ? lo : v > hi ? hi : v }
const str = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().substring(0, n)

module.exports = {
  gearOf(task) { const g = pc.jsonOf(task, "gear"); return g && typeof g === "object" && !Array.isArray(g) ? g : {} },
  findEq(app, id) { try { return app.findRecordById("equipment", String(id || "")) } catch (e) { return null } },
  mgrs(app, except) {
    return app.findRecordsByFilter("users", "active = true && (role = 'manager' || role = 'assistant' || role = 'admin')", "", 100, 0)
      .map((u) => u.id).filter((id) => id !== except)
  },
  // who approves equipment requests
  approvers(app, except) {
    return app.findRecordsByFilter("users", "active = true && (role = 'manager' || role = 'admin')", "", 100, 0)
      .map((u) => u.id).filter((id) => id !== except)
  },
  canApprove(user) { const r = user ? user.getString("role") : ""; return r === "admin" || r === "manager" },
  canAsk(user) { const r = user ? user.getString("role") : ""; return r === "assistant" || r === "supervisor" },
  // tell the approvers about a new item or a request for more
  askNotice(app, eq, by) {
    const d = { by: by, eq: eq.id, name: eq.getString("name").substring(0, 80), qty: eq.getBool("pending") ? eq.getInt("qty") : eq.getInt("req_qty"),
      from: eq.getBool("pending") ? 0 : eq.getInt("qty"), more: !eq.getBool("pending"), note: eq.getString("req_note").substring(0, 200) }
    this.approvers(app, by).forEach((id) => { try { pc.notify(app, id, "gearreq", d) } catch (e) {} })
  },
  // supervisor / assistant manager: ask for a new total of an approved item
  ask(app, user, body) {
    const lang = pc.lang(user)
    if (!this.canAsk(user) && !this.canApprove(user)) throw new ForbiddenError(pc.t(lang, "notAllowed"))
    const eq = this.findEq(app, body.eq); if (!eq) throw new NotFoundError("Not found.")
    if (eq.getBool("pending")) throw new BadRequestError(pc.t(lang, "gearReqWait"))
    const qty = int(body.qty, 1, 999)
    if (qty === eq.getInt("qty")) throw new BadRequestError(pc.t(lang, "gearReqSame"))
    if (this.canApprove(user)) { const from = eq.getInt("qty"); eq.set("qty", qty); eq.set("req_qty", 0); app.save(eq); this.log(app, eq.id, null, user.id, "more", qty, from + " → " + qty); return { qty: qty } }
    eq.set("req_qty", qty); eq.set("req_by", user.id); eq.set("req_note", str(body.note, 300))
    app.saveNoValidate(eq)
    this.askNotice(app, eq, user.id)
    return { req_qty: qty }
  },
  // admin / manager: approve or reject a new item or a request for more
  decide(app, user, body, ok) {
    const lang = pc.lang(user)
    if (!this.canApprove(user)) throw new ForbiddenError(pc.t(lang, "notAllowed"))
    const eq = this.findEq(app, body.eq); if (!eq) throw new NotFoundError("Not found.")
    const isNew = eq.getBool("pending"), want = eq.getInt("req_qty"), by = eq.getString("req_by"), name = eq.getString("name")
    if (!isNew && !want) throw new BadRequestError(pc.t(lang, "gearReqNone"))
    const note = str(body.note, 200)
    let qty = isNew ? eq.getInt("qty") : want
    if (ok) {
      if (body.qty != null && body.qty !== "") qty = int(body.qty, 1, 999)
      const from = eq.getInt("qty")
      eq.set("pending", false); eq.set("qty", qty)
      eq.set("req_qty", 0); eq.set("req_note", "")
      app.saveNoValidate(eq)
      this.log(app, eq.id, null, user.id, isNew ? "added" : "more", qty, isNew ? note : (from + " → " + qty + (note ? " · " + note : "")))
    } else if (isNew) {
      app.delete(eq)
    } else {
      eq.set("req_qty", 0); eq.set("req_note", ""); app.saveNoValidate(eq)
    }
    if (by && by !== user.id) { try { pc.notify(app, by, ok ? "gearok" : "gearno", { by: user.id, eq: ok || !isNew ? eq.id : "", name: name.substring(0, 80), qty: qty, more: !isNew, note: note }) } catch (e) {} }
    return { ok: !!ok, qty: qty }
  },
  log(app, eq, task, user, action, qty, note) {
    try {
      const r = new Record(app.findCollectionByNameOrId("gear_log"))
      r.set("equipment", eq); if (task) { r.set("task", task.id); r.set("title", task.getString("title").substring(0, 200)) }
      if (user) r.set("user", user); r.set("action", action); r.set("qty", qty); r.set("note", str(note, 300)); r.set("at", pc.ict().stamp)
      app.save(r)
    } catch (e) { console.log("gear log: " + e) }
  },
  // the task, the stage and the person's right to work on its equipment
  open(app, user, body) {
    const lang = pc.lang(user)
    let task
    try { task = app.findRecordById("tasks", String(body.task || "")) } catch (e) { throw new NotFoundError("Task not found.") }
    if (!pc.taskFull(app, user, task)) throw new ForbiddenError(pc.t(lang, "notYours"))
    const sid = String(body.stage || "")
    let st = null
    try { st = app.findRecordById("statuses", sid) } catch (e) {}
    if (!st || !st.getBool("scheduled")) throw new BadRequestError("This stage has no schedule.")
    return { task: task, sid: sid, lang: lang }
  },
  // the items asked for: known equipment, 1 to the number the team owns; extras: name and number
  cleanItems(app, list, lang) {
    const out = []
    ;(Array.isArray(list) ? list : []).slice(0, 80).forEach((x) => {
      const eq = this.findEq(app, x && x.eq)
      if (!eq) throw new BadRequestError(pc.t(lang, "gearBadItem"))
      if (eq.getBool("pending")) throw new BadRequestError(pc.t(lang, "gearPendingItem"))
      if (out.some((y) => y.eq === eq.id)) return
      out.push({ eq: eq.id, name: eq.getString("name"), qty: int(x.qty, 1, eq.getInt("qty")) })
    })
    return out
  },
  cleanExtras(list) {
    return (Array.isArray(list) ? list : []).slice(0, 40).map((x) => ({ name: str(x && x.name, 80), qty: int(x && x.qty, 1, 99) })).filter((x) => x.name)
  },
  // save the packing list (before leaving); a list that came back starts again as a new plan
  save(app, user, body) {
    const o = this.open(app, user, body), g = this.gearOf(o.task), cur = g[o.sid] || {}
    if (cur.state === "out") throw new BadRequestError(pc.t(o.lang, "gearIsOut"))
    const items = this.cleanItems(app, body.items, o.lang), extras = this.cleanExtras(body.extras)
    if (!items.length && !extras.length) delete g[o.sid]
    else g[o.sid] = { items: items, extras: extras, state: "plan", by: user.id, at: pc.ict().stamp }
    o.task.set("gear", g); app.save(o.task)
    return g[o.sid] || null
  },
  // check out: the ticked items leave with the team
  checkout(app, user, body) {
    const o = this.open(app, user, body), g = this.gearOf(o.task), cur = g[o.sid] || {}
    if (cur.state === "out") throw new BadRequestError(pc.t(o.lang, "gearIsOut"))
    const items = this.cleanItems(app, body.items, o.lang), extras = this.cleanExtras(body.extras)
    if (!items.length && !extras.length) throw new BadRequestError(pc.t(o.lang, "gearNone"))
    const now = pc.ict().stamp
    g[o.sid] = { items: items, extras: extras, state: "out", by: cur.by || user.id, at: cur.at || now, out_by: user.id, out_at: now }
    o.task.set("gear", g); app.save(o.task)
    items.forEach((x) => this.log(app, x.eq, o.task, user.id, "out", x.qty, ""))
    return g[o.sid]
  },
  // check in: how many came back of each, how many are damaged. Missing ones are marked lost, damaged ones go to repair.
  checkin(app, user, body) {
    const o = this.open(app, user, body), g = this.gearOf(o.task), cur = g[o.sid]
    if (!cur || cur.state !== "out") throw new BadRequestError(pc.t(o.lang, "gearNotOut"))
    if (cur.out_by !== user.id && !pc.isMgrRole(user)) throw new ForbiddenError(pc.t(o.lang, "gearWhoIn"))
    const lines = Array.isArray(body.items) ? body.items : [], ex = Array.isArray(body.extras) ? body.extras : []
    let miss = 0, dmg = 0
    const bad = []
    cur.items.forEach((x) => {
      const l = lines.find((y) => y && y.eq === x.eq) || {}
      x.back = int(l.back == null ? x.qty : l.back, 0, x.qty); x.bad = int(l.bad, 0, x.back); x.note = str(l.note, 300)
      const m = x.qty - x.back
      const eq = this.findEq(app, x.eq)
      if (eq && (m || x.bad)) {
        if (m) eq.set("lost", eq.getInt("lost") + m)
        if (x.bad) eq.set("repair", eq.getInt("repair") + x.bad)
        try { app.save(eq) } catch (e) { console.log("gear count: " + e) }
      }
      if (x.back - x.bad > 0) this.log(app, x.eq, o.task, user.id, "in", x.back - x.bad, x.note)
      if (x.bad) this.log(app, x.eq, o.task, user.id, "damaged", x.bad, x.note)
      if (m) this.log(app, x.eq, o.task, user.id, "missing", m, x.note)
      miss += m; dmg += x.bad
      if (m) bad.push(x.name + " ×" + m + " ❌")
      if (x.bad) bad.push(x.name + " ×" + x.bad + " ⚠️")
    })
    cur.extras.forEach((x, i) => {
      const l = ex.find((y) => y && Number(y.i) === i) || {}
      x.back = int(l.back == null ? x.qty : l.back, 0, x.qty); x.note = str(l.note, 300)
      if (x.back < x.qty) { miss += x.qty - x.back; bad.push(x.name + " ×" + (x.qty - x.back) + " ❌") }
    })
    cur.state = "back"; cur.in_by = user.id; cur.in_at = pc.ict().stamp; cur.miss = miss; cur.dmg = dmg
    g[o.sid] = cur
    o.task.set("gear", g); app.save(o.task)
    if (bad.length) this.mgrs(app, user.id).forEach((id) => { try { pc.notify(app, id, "gearmiss", { by: user.id, task: o.task.id, items: bad.join(", ").substring(0, 600), n: miss, d: dmg }) } catch (e) {} })
    return cur
  },
  // managers: an item is fixed or found again, or more go to repair or are lost
  item(app, user, body) {
    if (!pc.isMgrRole(user)) throw new ForbiddenError(pc.t(pc.lang(user), "notAllowed"))
    const eq = this.findEq(app, body.eq); if (!eq) throw new NotFoundError("Not found.")
    const a = String(body.do || ""), n = int(body.n, 1, 999)
    if (a === "fixed") eq.set("repair", Math.max(0, eq.getInt("repair") - n))
    else if (a === "found") eq.set("lost", Math.max(0, eq.getInt("lost") - n))
    else if (a === "repair") eq.set("repair", Math.min(eq.getInt("qty"), eq.getInt("repair") + n))
    else if (a === "lost") eq.set("lost", Math.min(eq.getInt("qty"), eq.getInt("lost") + n))
    else throw new BadRequestError("Unknown action.")
    app.save(eq)
    this.log(app, eq.id, null, user.id, a, n, body.note)
    return { repair: eq.getInt("repair"), lost: eq.getInt("lost") }
  },
  // tasks that have equipment on them
  gearTasks(app) { return app.findRecordsByFilter("tasks", "gear ~ 'state'", "", 3000, 0) },
  // who has what now, and the bookings ahead, for every item (staff cannot see every task, so this is worked out here)
  status(app) {
    const today = pc.ict().date, out = [], book = []
    this.gearTasks(app).forEach((k) => {
      const g = this.gearOf(k), sc = pc.schedOf(k)
      Object.keys(g).forEach((sid) => {
        const x = g[sid]; if (!x || !Array.isArray(x.items)) return
        const s = sc[sid] || {}
        const base = { task: k.id, title: k.getString("title"), stage: sid, at: String(s.at || ""), end: String(s.end || "") }
        if (x.state === "out") out.push(Object.assign({}, base, { by: x.out_by, since: x.out_at, items: x.items.map((y) => ({ eq: y.eq, qty: y.qty })), extras: (x.extras || []).map((y) => ({ name: y.name, qty: y.qty })) }))
        else if (x.state === "plan" && k.getString("status") !== "done" && base.at && base.at.slice(0, 10) >= today && pc.stageAhead(app, k, sid))
          book.push(Object.assign({}, base, { items: x.items.map((y) => ({ eq: y.eq, qty: y.qty })) }))
      })
    })
    return { out: out, book: book }
  },
  // what a shoot takes, as one line: "Camera ×2, Tripod, …"
  text(task, sid) {
    const x = this.gearOf(task)[sid]
    if (!x || x.state === "back") return ""
    return (x.items || []).concat(x.extras || []).map((y) => y.name + (y.qty > 1 ? " ×" + y.qty : "")).join(", ")
  },
  // every hour: 2 hours after the shoot ends, remind the person who took the equipment;
  // from 08:00 the day after, tell the managers what is still out
  remind(app) {
    const now = pc.ict(), nowMs = Date.parse(now.stamp + ":00Z")
    this.gearTasks(app).forEach((k) => {
      const g = this.gearOf(k), sc = pc.schedOf(k)
      let changed = false
      Object.keys(g).forEach((sid) => {
        const x = g[sid]; if (!x || x.state !== "out") return
        const s = sc[sid] || {}
        const at = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(String(s.at || "")) ? String(s.at).slice(0, 16) : String(x.out_at || "").slice(0, 16)
        if (!at) return
        const day = at.slice(0, 10)
        let endMs = Date.parse(day + "T" + (/^\d{2}:\d{2}$/.test(String(s.end || "")) ? s.end : at.slice(11, 16)) + ":00Z")
        if (!s.end) endMs += 2 * 3600000
        else if (endMs < Date.parse(at + ":00Z")) endMs += 24 * 3600000
        if (!x.r1 && nowMs >= endMs + 2 * 3600000) {
          try { pc.notify(app, x.out_by, "gearback", { task: k.id, stage: sid }) } catch (e) {}
          x.r1 = true; changed = true
        }
        if (!x.r2 && day < now.date && now.hour >= 8) {
          this.mgrs(app, "").forEach((id) => { try { pc.notify(app, id, "gearlate", { task: k.id, stage: sid, by: x.out_by }) } catch (e) {} })
          x.r2 = true; changed = true
        }
      })
      if (changed) { k.set("gear", g); try { app.save(k) } catch (e) { console.log("gear remind save: " + e) } }
    })
  }
}
