// Invoices and payments (admins and managers only). Every change goes through act(), inside one transaction,
// so two people recording a payment at the same time can't pay an invoice twice over.
const METHODS = ["bank", "cash", "other"]
const MAX = 10000000
const TEXT = {
  en: { no: "Only admins and managers can do this.", gone: "That invoice no longer exists.", client: "Choose the client.", amount: "Enter an amount above 0.",
    dates: "Check the dates. The due date can't be before the invoice date.", number: "Another invoice already has that number.", below: "The amount can't be less than what has already been paid.",
    over: "That is more than what is still owed.", payDay: "Check the payment date. It can't be in the future.", voided: "This invoice is cancelled.", hasPay: "Remove its payments first.", admin: "Only an admin can delete an invoice." },
  km: { no: "មានតែអ្នកគ្រប់គ្រងប្រព័ន្ធ និងអ្នកគ្រប់គ្រងទេ ដែលអាចធ្វើការនេះ។", gone: "វិក្កយបត្រនេះលែងមានហើយ។", client: "សូមជ្រើសរើសអតិថិជន។", amount: "សូមបញ្ចូលចំនួនទឹកប្រាក់លើសពី 0។",
    dates: "សូមពិនិត្យកាលបរិច្ឆេទ។ ថ្ងៃកំណត់បង់មិនអាចមុនថ្ងៃចេញវិក្កយបត្រទេ។", number: "មានវិក្កយបត្រផ្សេងប្រើលេខនេះហើយ។", below: "ចំនួនទឹកប្រាក់មិនអាចតិចជាងអ្វីដែលបានបង់រួចទេ។",
    over: "ចំនួននេះលើសពីអ្វីដែលនៅជំពាក់។", payDay: "សូមពិនិត្យថ្ងៃបង់ប្រាក់។ មិនអាចជាថ្ងៃអនាគតទេ។", voided: "វិក្កយបត្រនេះត្រូវបានលុបចោល។", hasPay: "សូមដកការបង់ប្រាក់របស់វាចេញសិន។", admin: "មានតែអ្នកគ្រប់គ្រងប្រព័ន្ធទេ ដែលអាចលុបវិក្កយបត្រ។" }
}
const validDay = (d) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false; const x = new Date(d + "T00:00:00Z"); return !isNaN(x.getTime()) && x.toISOString().slice(0, 10) === d }
const cents = (v) => Math.round((Number(v) || 0) * 100)
const paymentsOf = (r) => { try { const a = JSON.parse(r.getString("payments") || "[]"); return Array.isArray(a) ? a : [] } catch (e) { return [] } }
const paidCents = (list) => list.reduce((a, p) => a + cents(p.amount), 0)

// INV-2026-001, INV-2026-002, … by the year of the invoice
function nextNumber(app, day) {
  const head = "INV-" + day.slice(0, 4) + "-"
  let top = 0
  app.findRecordsByFilter("invoices", "number ~ {:h}", "", 0, 0, { h: head + "%" }).forEach((r) => {
    const n = parseInt(r.getString("number").slice(head.length), 10)
    if (n > top) top = n
  })
  return head + String(top + 1).padStart(3, "0")
}

module.exports = {
  act(app, actor, b) {
    const pc = require(`${__hooks}/lib/pc.js`), lang = pc.lang(actor), today = pc.ict().date
    const say = (k) => TEXT[lang][k] || TEXT.en[k]
    const bad = (k) => { throw new BadRequestError(say(k)) }
    const role = actor.getString("role")
    if (role !== "admin" && role !== "manager") throw new ForbiddenError(say("no"))
    const action = String(b.action || "")
    let out = null

    app.runInTransaction((tx) => {
      let r = null
      if (b.id) { try { r = tx.findRecordById("invoices", String(b.id)) } catch (e) { bad("gone") } }

      if (action === "save") {
        const client = String(b.client || "")
        try { tx.findRecordById("clients", client) } catch (e) { bad("client") }
        const amount = cents(b.amount) / 100
        if (!(amount > 0) || amount > MAX) bad("amount")
        const day = String(b.day || ""), due = String(b.due || "")
        if (!validDay(day) || !validDay(due) || due < day) bad("dates")
        if (r && cents(amount) < paidCents(paymentsOf(r))) bad("below")
        const number = String(b.number || "").trim().slice(0, 30) || (r ? r.getString("number") : nextNumber(tx, day))
        if (tx.findRecordsByFilter("invoices", "number = {:n} && id != {:id}", "", 1, 0, { n: number, id: r ? r.id : "" }).length) bad("number")
        if (!r) {
          r = new Record(tx.findCollectionByNameOrId("invoices"))
          r.set("by", actor.id); r.set("payments", [])
        }
        r.set("client", client); r.set("number", number); r.set("day", day); r.set("due", due); r.set("amount", amount)
        r.set("title", String(b.title || "").trim().slice(0, 200)); r.set("note", String(b.note || "").trim().slice(0, 1000))
        tx.save(r)
      } else {
        if (!r) bad("gone")
        const list = paymentsOf(r)
        if (action === "pay") {
          if (r.getBool("void")) bad("voided")
          const amount = cents(b.amount)
          if (!(amount > 0)) bad("amount")
          if (amount > cents(r.getFloat("amount")) - paidCents(list)) bad("over")
          const day = String(b.day || today)
          if (!validDay(day) || day > today) bad("payDay")
          list.push({ id: $security.randomString(10), amount: amount / 100, day: day, method: METHODS.indexOf(String(b.method)) >= 0 ? String(b.method) : "other",
            note: String(b.note || "").trim().slice(0, 200), by: actor.id })
          list.sort((x, y) => x.day.localeCompare(y.day))
          r.set("payments", list); tx.save(r)
        } else if (action === "unpay") {
          r.set("payments", list.filter((p) => p.id !== String(b.payment || ""))); tx.save(r)
        } else if (action === "void" || action === "unvoid") {
          if (action === "void" && list.length) bad("hasPay")
          r.set("void", action === "void"); tx.save(r)
        } else if (action === "delete") {
          if (role !== "admin") throw new ForbiddenError(say("admin"))
          out = { id: r.id, deleted: true }
          tx.delete(r)
          return
        } else bad("gone")
      }
      out = { id: r.id, number: r.getString("number") }
    })
    return out
  }
}
