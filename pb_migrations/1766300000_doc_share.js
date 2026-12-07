/// <reference path="../pb_data/types.d.ts" />
// Sharing a task's description: a link (share_token), team access, public access, expiry,
// and doc_versions (the last 20 versions of each description, with who saved them). Errors are logged.
migrate((app) => {
  try {
    const c = app.findCollectionByNameOrId("tasks")
    if (!c.fields.getByName("share_token")) c.fields.add(new TextField({ name: "share_token", max: 64 }))
    if (!c.fields.getByName("share_team")) c.fields.add(new SelectField({ name: "share_team", values: ["view", "edit"], maxSelect: 1 }))
    if (!c.fields.getByName("share_public")) c.fields.add(new SelectField({ name: "share_public", values: ["view", "edit"], maxSelect: 1 }))
    if (!c.fields.getByName("share_exp")) c.fields.add(new TextField({ name: "share_exp", max: 10 }))
    app.save(c)
  } catch (err) { console.log("doc share fields failed: " + err) }
  try { app.findCollectionByNameOrId("doc_versions") } catch (e) {
    try {
      const seen = "task.assignee = @request.auth.id || task.helpers.id ?= @request.auth.id || task.creator = @request.auth.id || (@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\") || (@request.auth.role = \"supervisor\" && task.assignee.supervisors.id ?= @request.auth.id)"
      app.importCollections([{ "id": "pc_docversion01", "name": "doc_versions", "type": "base",
        "listRule": seen, "viewRule": seen, "createRule": null, "updateRule": null, "deleteRule": null,
        "fields": [
          { "name": "task", "type": "relation", "collectionId": "pc_tasks0000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "body", "type": "text", "max": 100000 },
          { "name": "by_user", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "by_name", "type": "text", "max": 80 },
          { "name": "via", "type": "text", "max": 10 },
          { "name": "at", "type": "text", "max": 16 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ],
        "indexes": ["CREATE INDEX idx_docver_task ON doc_versions (task)"] }], false)
    } catch (err) { console.log("doc_versions failed: " + err) }
  }
}, (app) => {})
