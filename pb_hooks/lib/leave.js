// Leave (days off). The working week is Monday to Saturday (6 days). A public holiday or an approved day off
// makes the weekly KPI and weekly hours smaller by one day in six (half a day: one in twelve).
// src/leave.js does the same sums in the browser: keep the two in step.
const KINDS = ["annual", "sick", "other"]
const BACK_SELF = 30, BACK_APPROVER = 365, AHEAD = 365, LONGEST = 60

const pcLib = () => require(`${__hooks}/lib/pc.js`)
const validDay = (d) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false; const x = new Date(d + "T00:00:00Z"); return !isNaN(x.getTime()) && x.toISOString().slice(0, 10) === d }

module.exports = {
  // { "YYYY-MM-DD": true } for the public holidays between two dates
  holidays(app, a, b) {
    const out = {}
    app.findRecordsByFilter("holidays", "date >= {:a} && date <= {:b}", "", 500, 0, { a: a, b: b }).forEach((h) => { out[h.getString("date")] = true })
    return out
  },
  // working days (Monday to Saturday, not a holiday) from a to b
  workDays(app, a, b) {
    const pc = pcLib(), hol = this.holidays(app, a, b), out = []
    for (let d = a; d <= b; d = pc.addDays(d, 1)) if (new Date(d + "T00:00:00Z").getUTCDay() !== 0 && !hol[d]) out.push(d)
    return out
  },
  approved(app, a, b, userId) {
    return app.findRecordsByFilter("leaves", "status = 'approved' && start <= {:b} && end >= {:a}" + (userId ? " && user = {:u}" : ""), "start", 5000, 0, { a: a, b: b, u: userId || "" })
  },
  // days not worked (holidays + approved leave) in the 6 working days from the Monday `week`
  offDays(app, userId, week) {
    const pc = pcLib(), sat = pc.addDays(week, 5)
    const hol = this.holidays(app, week, sat), list = this.approved(app, week, sat, userId)
    let off = 0
    for (let i = 0; i < 6; i++) {
      const d = pc.addDays(week, i)
      if (hol[d]) { off += 1; continue }
      let v = 0
      list.forEach((l) => { if (l.getString("start") <= d && l.getString("end") >= d) v = Math.max(v, l.getBool("half") ? 0.5 : 1) })
      off += v
    }
    return off
  },
  // how much of one day a person is off (0, 0.5 or 1), holidays not counted
  offOn(app, userId, day) {
    return this.approved(app, day, day, userId).reduce((v, l) => Math.max(v, l.getBool("half") ? 0.5 : 1), 0)
  },
  target(kpi, off) { return !off ? kpi : (kpi && off < 6 ? Math.max(1, Math.round(kpi * (6 - off) / 6)) : 0) },
  hours(cap, off) { return !off ? cap : Math.round(cap * Math.max(0, 6 - off) / 6 * 2) / 2 },
  week(app, user, week) {
    const off = this.offDays(app, user.id, week)
    return { off: off, kpi: this.target(user.getInt("kpi"), off), cap: this.hours(user.getFloat("cap") || 44, off) }
  },

  // everyone's days off between two dates, without the kind or the reason
  days(app, a, b) {
    const out = {}
    this.approved(app, a, b, "").forEach((l) => {
      const u = l.getString("user"); (out[u] = out[u] || []).push({ a: l.getString("start"), b: l.getString("end"), half: l.getBool("half") || undefined })
    })
    return out
  },

  // who decides: an admin for anyone else, a manager for staff, supervisors and assistant managers
  canDecide(actor, owner) {
    if (!actor || !owner || actor.id === owner.id) return false
    const r = actor.getString("role")
    return r === "admin" || (r === "manager" && ["staff", "supervisor", "assistant"].indexOf(owner.getString("role")) >= 0)
  },
  approvers(app, owner) {
    const role = ["staff", "supervisor", "assistant"].indexOf(owner.getString("role")) >= 0 ? "manager" : "admin"
    let list = app.findRecordsByFilter("users", "active = true && role = {:r} && id != {:u}", "", 100, 0, { r: role, u: owner.id })
    if (!list.length) list = app.findRecordsByFilter("users", "active = true && role = 'admin' && id != {:u}", "", 100, 0, { u: owner.id })
    return list
  },
  tell(app, userIds, kind, r, actor) {
    const pc = pcLib()
    userIds.forEach((id) => {
      if (!id || id === actor.id) return
      try { pc.notify(app, id, kind, { by: actor.id, leave: r.id, who: r.getString("user"), start: r.getString("start"), end: r.getString("end"), half: r.getBool("half"), comment: r.getString("comment") }) } catch (e) { console.log("leave notify: " + e) }
    })
  },

  act(app, actor, b) {
    const pc = pcLib(), lang = pc.lang(actor), today = pc.ict().date
    const bad = (key) => { throw new BadRequestError(pc.t(lang, key)) }
    const action = String(b.action || ""), stamp = () => { const n = pc.ict(); return n.date + "T" + String(n.hour).padStart(2, "0") + ":" + String(new Date().getUTCMinutes()).padStart(2, "0") }

    if (action === "request") {
      let owner
      try { owner = app.findRecordById("users", String(b.user || actor.id)) } catch (e) { bad("leaveNo") }
      const mine = owner.id === actor.id, boss = this.canDecide(actor, owner)
      if (!mine && !boss) throw new ForbiddenError(pc.t(lang, "leaveNo"))
      const start = String(b.start || ""), end = String(b.end || b.start || ""), half = !!b.half && b.half !== "false"
      const kind = KINDS.indexOf(String(b.kind)) >= 0 ? String(b.kind) : "other"
      if (!validDay(start) || !validDay(end) || end < start || (half && start !== end)) bad("leaveDates")
      // the admin has nobody above them: their own leave is approved at once
      const direct = boss || actor.getString("role") === "admin"
      if (start < pc.addDays(today, -(direct ? BACK_APPROVER : BACK_SELF)) || end > pc.addDays(today, AHEAD) || end > pc.addDays(start, LONGEST - 1)) bad("leaveRange")
      if (!this.workDays(app, start, end).length) bad("leaveNoWork")
      if (app.findRecordsByFilter("leaves", "user = {:u} && (status = 'pending' || status = 'approved') && start <= {:b} && end >= {:a}", "", 1, 0, { u: owner.id, a: start, b: end }).length) bad("leaveOverlap")
      const r = new Record(app.findCollectionByNameOrId("leaves"))
      r.set("user", owner.id); r.set("by", actor.id); r.set("start", start); r.set("end", end); r.set("half", half); r.set("kind", kind)
      r.set("note", String(b.note || "").trim().slice(0, 500))
      r.set("status", direct ? "approved" : "pending")
      if (direct) { r.set("decided_by", actor.id); r.set("decided_at", stamp()) }
      app.save(r)
      if (!direct) this.tell(app, this.approvers(app, owner).map((u) => u.id), "leavereq", r, actor)
      else this.tell(app, [owner.id], "leaveok", r, actor)
      return { id: r.id, status: r.getString("status") }
    }

    let r, owner
    try { r = app.findRecordById("leaves", String(b.id || "")); owner = app.findRecordById("users", r.getString("user")) } catch (e) { bad("leaveNo") }
    const boss = this.canDecide(actor, owner), st = r.getString("status")
    if (action === "approve" || action === "reject") {
      if (!boss) throw new ForbiddenError(pc.t(lang, "leaveNo"))
      if (st !== "pending") bad("leaveDone")
      const comment = String(b.comment || "").trim().slice(0, 500)
      if (action === "reject" && !comment) bad("leaveWhy")
      r.set("status", action === "approve" ? "approved" : "rejected"); r.set("comment", comment); r.set("decided_by", actor.id); r.set("decided_at", stamp())
      app.save(r)
      this.tell(app, [owner.id], action === "approve" ? "leaveok" : "leaveno", r, actor)
      return { id: r.id, status: r.getString("status") }
    }
    if (action === "cancel") {
      // the person: while it waits, or approved days that haven't started. An approver: any time.
      const own = owner.id === actor.id && (st === "pending" || (st === "approved" && (r.getString("start") > today || actor.getString("role") === "admin")))
      if (!own && !boss) throw new ForbiddenError(pc.t(lang, "leaveNo"))
      if (st !== "pending" && st !== "approved") bad("leaveDone")
      r.set("status", "cancelled"); app.save(r)
      if (owner.id !== actor.id) this.tell(app, [owner.id], "leaveoff", r, actor)
      else if (st === "approved") this.tell(app, this.approvers(app, owner).map((u) => u.id), "leaveoff", r, actor)
      return { id: r.id, status: "cancelled" }
    }
    bad("leaveNo")
  }
}
