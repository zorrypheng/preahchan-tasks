/// <reference path="../pb_data/types.d.ts" />
// Captions and scripts of a task, in Khmer and English (copies). Anyone who can open the task writes them;
// approval (ok_by, ok_at) changes only through POST /api/pc/copy, and an edit by someone who is not a manager
// clears it (main.pb.js).
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  const seen = "task.assignee = @request.auth.id || task.plan ~ @request.auth.id || task.helpers.id ?= @request.auth.id || task.creator = @request.auth.id || " + mgr +
    " || (@request.auth.role = \"supervisor\" && task.assignee.supervisors.id ?= @request.auth.id)"
  const me = "@request.auth.id != \"\" && (" + seen + ")"
  try { app.findCollectionByNameOrId("copies") } catch (e) {
    app.importCollections([{ "id": "pc_copies000001", "name": "copies", "type": "base",
      "listRule": me, "viewRule": me, "createRule": me + " && by = @request.auth.id",
      "updateRule": me + " && (@request.body.task:isset = false || @request.body.task = task) && (@request.body.by:isset = false || @request.body.by = by)", "deleteRule": me,
      "fields": [
        { "name": "task", "type": "relation", "collectionId": "pc_tasks0000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
        { "name": "kind", "type": "select", "values": ["caption", "script"], "maxSelect": 1, "required": true },
        { "name": "label", "type": "text", "max": 80 },
        { "name": "platform", "type": "select", "values": ["facebook", "instagram", "tiktok", "telegram"], "maxSelect": 1 },
        { "name": "km", "type": "text", "max": 20000 },
        { "name": "en", "type": "text", "max": 20000 },
        { "name": "tags", "type": "text", "max": 1000 },
        { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
        { "name": "edited_by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
        { "name": "ok_by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
        { "name": "ok_at", "type": "text", "max": 16 },
        { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
        { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
      ],
      "indexes": ["CREATE INDEX idx_copies_task ON copies (task, created)"] }], false)
  }
}, (app) => {})
