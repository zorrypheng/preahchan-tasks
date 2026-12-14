/// <reference path="../pb_data/types.d.ts" />
// Revisions: a review stage (statuses.review) can send a task back to an earlier stage as a numbered round.
// revisions = one round (feedback, files, reason client | ours, where it went, over the client's limit, charge or free).
// tasks.rev = the task's round state {n, c (client rounds), open, from, to, reason, id}.
// work_logs.rev = the round a log belongs to; work_logs.nokpi = hours count but not KPI (rework for our own mistake).
// clients.rev_limit = rounds included for this client (0 = the default 3, 99 = unlimited).
// Rounds are created and decided only through /api/pc/revise (main.pb.js). Errors are logged.
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  const seen = "task.assignee = @request.auth.id || task.plan ~ @request.auth.id || task.helpers.id ?= @request.auth.id || task.creator = @request.auth.id || " + mgr +
    " || (@request.auth.role = \"supervisor\" && task.assignee.supervisors.id ?= @request.auth.id)"
  const add = (name, fields) => {
    try {
      const c = app.findCollectionByNameOrId(name)
      fields.forEach((f) => { if (!c.fields.getByName(f.name)) c.fields.add(f) })
      app.save(c)
    } catch (err) { console.log(name + " revision fields failed: " + err) }
  }
  add("statuses", [new BoolField({ name: "review" })])
  add("tasks", [new JSONField({ name: "rev", maxSize: 4000 })])
  add("work_logs", [new NumberField({ name: "rev", min: 0 }), new BoolField({ name: "nokpi" })])
  add("clients", [new NumberField({ name: "rev_limit", min: 0, max: 99 })])
  try { app.findCollectionByNameOrId("revisions") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_revisions001", "name": "revisions", "type": "base",
        "listRule": seen, "viewRule": seen, "createRule": null, "updateRule": null, "deleteRule": null,
        "fields": [
          { "name": "task", "type": "relation", "collectionId": "pc_tasks0000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "client", "type": "relation", "collectionId": "pc_clients00001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "n", "type": "number", "min": 1 },
          { "name": "cn", "type": "number", "min": 0 },
          { "name": "reason", "type": "select", "values": ["client", "ours"], "maxSelect": 1, "required": true },
          { "name": "note", "type": "text", "max": 4000 },
          { "name": "files", "type": "file", "maxSelect": 6, "maxSize": 26214400, "protected": true, "thumbs": ["300x0"] },
          { "name": "from_stage", "type": "text", "max": 20 },
          { "name": "to_stage", "type": "text", "max": 20 },
          { "name": "to_user", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "due", "type": "text", "max": 10 },
          { "name": "lim", "type": "number", "min": 0 },
          { "name": "over", "type": "bool" },
          { "name": "decision", "type": "select", "values": ["charge", "free"], "maxSelect": 1 },
          { "name": "price", "type": "number", "min": 0 },
          { "name": "decide_note", "type": "text", "max": 500 },
          { "name": "decided_by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "billed", "type": "bool" },
          { "name": "closed_at", "type": "text", "max": 20 },
          { "name": "at", "type": "text", "max": 20 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ],
        "indexes": ["CREATE INDEX idx_revisions_task ON revisions (task)", "CREATE INDEX idx_revisions_client ON revisions (client)"] }], false)
    } catch (err) { console.log("revisions failed: " + err) }
  }
  // stages already named like a review get the flag (the admin can change it in Settings)
  try {
    app.findRecordsByFilter("statuses", "done = false", "", 500, 0).forEach((s) => {
      if (/review|approv|feedback|ពិនិត្យ|អនុម័ត/i.test(s.getString("name") + " " + s.getString("name_km"))) { s.set("review", true); app.saveNoValidate(s) }
    })
  } catch (err) { console.log("review flag failed: " + err) }
}, (app) => {})
