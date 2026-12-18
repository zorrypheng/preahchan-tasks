/// <reference path="../pb_data/types.d.ts" />
// Equipment requests: supervisors and assistant managers can add an item or ask for more of one,
// and an admin or manager approves it.
// equipment.pending = a new item waiting for approval (it can't be packed or checked out yet);
// equipment.req_qty = the new total someone asked for (0 = no request); req_by / req_note = who and why.
// Only admins and managers delete items (a requester can delete their own item while it waits).
// Approve / reject go through POST /api/pc/gear (main.pb.js, pb_hooks/lib/gear.js). Errors are logged.
migrate((app) => {
  const am = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\")"
  try {
    const c = app.findCollectionByNameOrId("equipment")
    if (!c.fields.getByName("pending")) c.fields.add(new BoolField({ name: "pending" }))
    if (!c.fields.getByName("req_qty")) c.fields.add(new NumberField({ name: "req_qty", min: 0, max: 999, onlyInt: true }))
    if (!c.fields.getByName("req_by")) c.fields.add(new RelationField({ name: "req_by", collectionId: "_pb_users_auth_", maxSelect: 1, cascadeDelete: false }))
    if (!c.fields.getByName("req_note")) c.fields.add(new TextField({ name: "req_note", max: 300 }))
    c.createRule = "(" + am + " || @request.auth.role = \"assistant\" || @request.auth.role = \"supervisor\")"
    c.updateRule = "(" + am + " || @request.auth.role = \"assistant\" || (@request.auth.role = \"supervisor\" && pending = true && req_by = @request.auth.id))"
    c.deleteRule = "(" + am + " || (pending = true && req_by = @request.auth.id))"
    app.save(c)
  } catch (err) { console.log("equipment requests failed: " + err) }
  // the item history also shows when an item was added or its number changed by an approval
  try {
    const g = app.findCollectionByNameOrId("gear_log"), f = g.fields.getByName("action")
    const v = f.values.slice(); ["added", "more"].forEach((x) => { if (v.indexOf(x) < 0) v.push(x) })
    f.values = v; app.save(g)
  } catch (err) { console.log("gear_log actions failed: " + err) }
}, (app) => {})
