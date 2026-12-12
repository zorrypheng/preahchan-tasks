/// <reference path="../pb_data/types.d.ts" />
// Handbook: only admin and manager edit chapters and see who has read (the assistant no longer can). Errors are logged.
migrate((app) => {
  const ed = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\")"
  try {
    const c = app.findCollectionByNameOrId("handbook")
    c.createRule = ed; c.updateRule = ed; c.deleteRule = ed
    app.save(c)
  } catch (err) { console.log("handbook rules failed: " + err) }
  try {
    const c = app.findCollectionByNameOrId("handbook_ack")
    c.listRule = "user = @request.auth.id || " + ed; c.viewRule = "user = @request.auth.id || " + ed
    app.save(c)
  } catch (err) { console.log("handbook_ack rules failed: " + err) }
}, (app) => {})
